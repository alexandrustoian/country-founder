// Worker Cloudflare pentru clasamentul online al jocului de pe GitHub Pages.
//
// Jocul (GitHub Pages) nu poate scrie singur în GitHub, pentru că ar trebui să
// conțină o cheie secretă. Worker-ul ține cheia (secretul GITHUB_TOKEN), verifică
// scorurile și le salvează în fișierul clasament.json din repository-ul de date
// country-founder-clasament, separat de codul jocului (cheia are acces doar acolo).
//
// Rute (aceleași ca la serverul Node.js din server/):
//   POST /api/games         { region, mode }                   -> { id, region, mode, codes }
//   POST /api/games/finish  { gameId }                         -> { ok } (doar pentru statistici)
//   POST /api/scores        { gameId, name, score, answers }   -> { id, rank, total, top }
//   GET  /api/leaderboard?region=europe&mode=capitals&limit=10 -> { top, total, mode }
//   (mode: „countries” = ghicești după numele țării, implicit; „capitals” = după capitală;
//    „trivia” = după o întrebare de cultură generală)
//
// Setări în Cloudflare (Settings -> Variables and Secrets):
//   GITHUB_TOKEN     (secret, obligatoriu) cheie GitHub cu drept Contents: Read and write
//                    DOAR pe repository-ul de date (country-founder-clasament)
//   GITHUB_REPO      (opțional) implicit "alexandrustoian/country-founder-clasament"
//   GITHUB_BRANCH    (opțional) implicit "main"
//   LEADERBOARD_PATH (opțional) implicit "clasament.json"
//   STATS_PATH       (opțional) implicit "statistici.json" (jocuri începute / terminate / salvate)
//   ALLOWED_ORIGINS  (opțional) site-urile care pot folosi Worker-ul, separate prin virgulă;
//                    implicit "https://alexandrustoian.github.io"
//   SESSION_SECRET   (secret, opțional, recomandat) cheie separată pentru semnarea sesiunilor de joc;
//                    dacă lipsește, e derivată din GITHUB_TOKEN
import { BOARDS, boardKey, questionsFor, DEFAULT_MODE } from '../../src/config.js';
import { poolOf, isRegion, isMode, validateSubmission } from '../../src/validation.js';

const DEFAULTS = {
  GITHUB_REPO: 'alexandrustoian/country-founder-clasament',
  GITHUB_BRANCH: 'main',
  LEADERBOARD_PATH: 'clasament.json',
  STATS_PATH: 'statistici.json',
  ALLOWED_ORIGINS: 'https://pauzadejoc.ro,https://www.pauzadejoc.ro,https://alexandrustoian.github.io',
};
const SESSION_TTL_MS = 2 * 60 * 60 * 1000; // o sesiune de joc expiră după 2 ore
// În fișier păstrăm cele mai bune 200 de scoruri pe continent: API-ul GitHub citește
// conținutul fișierelor doar până la 1 MB. Numărul total de jocuri e în statistici.json.
const MAX_PER_REGION = 200;
const TOP_DEFAULT = 10;
const TOP_MAX = 50;

const setting = (env, key) => (env && env[key]) || DEFAULTS[key];

// ---------------------------------------------------------------------------
// Utilitare
// ---------------------------------------------------------------------------
const enc = new TextEncoder();
const dec = new TextDecoder();

function b64urlEncode(bytes) {
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function b64urlDecode(str) {
  const bin = atob(str.replace(/-/g, '+').replace(/_/g, '/'));
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
}
function base64ToUtf8(b64) {
  const bin = atob(b64.replace(/\s/g, ''));
  return dec.decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
}
// btoa pe șiruri lungi: în bucăți, ca să nu depășim limita de argumente
function bytesToBase64(bytes) {
  let bin = '';
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(bin);
}

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

// ---------------------------------------------------------------------------
// Sesiuni de joc semnate (fără bază de date): serverul alege țările și semnează
// lista, ca jocul să nu poată trimite alte țări decât cele primite.
// ---------------------------------------------------------------------------
async function sessionKey(env) {
  const raw = enc.encode(`country-founder-session:${env.SESSION_SECRET || env.GITHUB_TOKEN}`);
  return crypto.subtle.importKey('raw', raw, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);
}

async function signSession(env, payload) {
  const body = enc.encode(JSON.stringify(payload));
  const sig = new Uint8Array(await crypto.subtle.sign('HMAC', await sessionKey(env), body));
  return `${b64urlEncode(body)}.${b64urlEncode(sig)}`;
}

async function verifySession(env, token, now = Date.now()) {
  if (typeof token !== 'string' || token.length > 4000 || !token.includes('.')) return null;
  try {
    const [b, s] = token.split('.');
    const body = b64urlDecode(b);
    const ok = await crypto.subtle.verify('HMAC', await sessionKey(env), b64urlDecode(s), body);
    if (!ok) return null;
    const p = JSON.parse(dec.decode(body));
    if (!isRegion(p.r) || !Array.isArray(p.c) || !Number.isFinite(p.t)) return null;
    if (p.m !== undefined && !isMode(p.m)) return null;
    if (now - p.t > SESSION_TTL_MS || p.t > now + 60_000) return null;
    return { id: p.id, region: p.r, mode: p.m ?? DEFAULT_MODE, codes: p.c, startedAt: p.t };
  } catch {
    return null;
  }
}

function shuffledCodes(pool, count) {
  const codes = pool.map((c) => c.code);
  const rnd = new Uint32Array(codes.length);
  crypto.getRandomValues(rnd);
  for (let i = codes.length - 1; i > 0; i--) {
    const j = rnd[i] % (i + 1);
    [codes[i], codes[j]] = [codes[j], codes[i]];
  }
  return codes.slice(0, count);
}

// ---------------------------------------------------------------------------
// Fișierul de clasament pe GitHub (API-ul „contents”)
// ---------------------------------------------------------------------------
// Câte cereri mai avem la GitHub în ora curentă (din răspunsurile GitHub). Când rămân
// puține, oprim statisticile, ca scorurile să se poată salva în continuare.
let githubRemaining = Infinity;
const STATS_MIN_REMAINING = 1500;
const STATS_MAX_PER_MINUTE = 60; // statistici scrise de o instanță a Worker-ului
let statsWrites = [];

async function githubRequest(env, method, query = '', body, file = setting(env, 'LEADERBOARD_PATH')) {
  const repo = setting(env, 'GITHUB_REPO');
  if (!/^[\w.-]+\/[\w.-]+$/.test(repo)) throw new Error('GITHUB_REPO invalid');
  const path = file.split('/').map(encodeURIComponent).join('/');
  const res = await fetch(`https://api.github.com/repos/${repo}/contents/${path}${query}`, {
    method,
    headers: {
      Authorization: `Bearer ${env.GITHUB_TOKEN}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'User-Agent': 'country-founder-leaderboard',
      ...(body ? { 'Content-Type': 'application/json' } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const left = Number.parseInt(res.headers?.get?.('x-ratelimit-remaining'), 10);
  if (Number.isFinite(left)) githubRemaining = left;
  return res;
}

// Statisticile sunt „cât se poate”: le sărim dacă GitHub e aproape de limită sau dacă
// cineva trimite foarte multe cereri (protejează limita de cereri pentru scoruri)
function statsAllowed() {
  if (githubRemaining < STATS_MIN_REMAINING) return false;
  const now = Date.now();
  statsWrites = statsWrites.filter((t) => now - t < 60_000);
  if (statsWrites.length >= STATS_MAX_PER_MINUTE) return false;
  statsWrites.push(now);
  return true;
}

const byScore = (a, b) => b.score - a.score || String(a.date).localeCompare(String(b.date));

function normalize(data) {
  const board = {};
  for (const r of Object.keys(BOARDS)) {
    const rows = Array.isArray(data?.[r]) ? data[r] : [];
    board[r] = rows.filter((x) => x && typeof x.name === 'string' && Number.isFinite(x.score)).sort(byScore);
  }
  return board;
}

async function readBoard(env) {
  const branch = encodeURIComponent(setting(env, 'GITHUB_BRANCH'));
  const res = await githubRequest(env, 'GET', `?ref=${branch}`);
  if (res.status === 404) return { board: normalize({}), sha: null };
  if (!res.ok) throw new HttpError(502, 'Clasamentul nu poate fi citit acum.');
  const file = await res.json();
  let data = {};
  try {
    data = JSON.parse(base64ToUtf8(file.content || ''));
  } catch {
    throw new HttpError(502, 'Fișierul de clasament nu este un JSON valid.');
  }
  return { board: normalize(data), sha: file.sha };
}

async function writeBoard(env, board, sha, message) {
  const content = bytesToBase64(enc.encode(`${JSON.stringify(board, null, 2)}\n`));
  const res = await githubRequest(env, 'PUT', '', {
    message,
    content,
    branch: setting(env, 'GITHUB_BRANCH'),
    ...(sha ? { sha } : {}),
  });
  if (res.status === 409 || res.status === 422) return false; // altcineva a scris între timp
  if (!res.ok) throw new HttpError(502, 'Scorul nu a putut fi salvat acum. Încearcă din nou.');
  return true;
}

const publicRow = ({ id, name, score, correct, total, date }) => ({ id, name, score, correct, total, date });

// ---------------------------------------------------------------------------
// Statistici (statistici.json, pe aceeași ramură): câte jocuri au fost începute,
// terminate și salvate, în total și pe continente. Doar numere, fără date personale.
// ---------------------------------------------------------------------------
const STAT_FIELDS = ['începute', 'terminate', 'salvate'];
const RECENT_FINISHED = 500; // ultimele jocuri terminate, ca un joc să nu fie numărat de două ori

function normalizeStats(data) {
  const zero = () => Object.fromEntries(STAT_FIELDS.map((f) => [f, 0]));
  const fix = (o) => Object.fromEntries(STAT_FIELDS.map((f) => [f, Number.isInteger(o?.[f]) ? o[f] : 0]));
  const byRegion = {};
  for (const r of Object.values(BOARDS)) byRegion[r.label] = fix(data?.['pe continente']?.[r.label] ?? zero());
  const recent = data?.['_intern (nu modifica)']?.terminate;
  return {
    actualizat: data?.actualizat ?? null,
    total: fix(data?.total ?? zero()),
    'pe continente': byRegion,
    '_intern (nu modifica)': { terminate: Array.isArray(recent) ? recent.slice(-RECENT_FINISHED) : [] },
  };
}

async function readStats(env) {
  const branch = encodeURIComponent(setting(env, 'GITHUB_BRANCH'));
  const res = await githubRequest(env, 'GET', `?ref=${branch}`, undefined, setting(env, 'STATS_PATH'));
  if (res.status === 404) return { stats: normalizeStats({}), sha: undefined };
  if (!res.ok) throw new Error(`statistici: citire eșuată (${res.status})`);
  const f = await res.json();
  let data = {};
  try {
    data = JSON.parse(base64ToUtf8(f.content || ''));
  } catch {
    data = {};
  }
  return { stats: normalizeStats(data), sha: f.sha };
}

// Câte jocuri cu scor salvat are un clasament (din statistici; dacă lipsesc, din clasament)
async function savedCount(env, key, fallback) {
  try {
    const { stats } = await readStats(env);
    return Math.max(stats['pe continente'][BOARDS[key].label].salvate, fallback);
  } catch {
    return fallback;
  }
}

async function bumpStats(env, key, field, gameId) {
  if (!statsAllowed()) return;
  const file = setting(env, 'STATS_PATH');
  for (let attempt = 0; attempt < 6; attempt++) {
    const { stats, sha } = await readStats(env);
    if (gameId) {
      const seen = stats['_intern (nu modifica)'].terminate;
      if (seen.includes(gameId)) return;
      seen.push(gameId);
      if (seen.length > RECENT_FINISHED) seen.splice(0, seen.length - RECENT_FINISHED);
    }
    const label = BOARDS[key].label;
    stats.total[field]++;
    stats['pe continente'][label][field]++;
    stats.actualizat = new Date().toISOString();
    const put = await githubRequest(
      env,
      'PUT',
      '',
      {
        message: `Statistici: joc ${field.replace(/e$/, '')} – ${label}`,
        content: bytesToBase64(enc.encode(`${JSON.stringify(stats, null, 2)}\n`)),
        branch: setting(env, 'GITHUB_BRANCH'),
        ...(sha ? { sha } : {}),
      },
      file,
    );
    if (put.ok) return;
    if (put.status !== 409 && put.status !== 422) throw new Error(`statistici: scriere eșuată (${put.status})`);
    await new Promise((r) => setTimeout(r, 200 + Math.random() * 500));
  }
}

// Statisticile se scriu în fundal: nu întârzie jocul și nu-l opresc dacă eșuează
function inBackground(ctx, promise) {
  const safe = promise.catch((err) => console.error(err));
  if (ctx?.waitUntil) ctx.waitUntil(safe);
  else return safe;
}

// ---------------------------------------------------------------------------
// Limite simple pe adresă IP (în memoria Worker-ului)
// ---------------------------------------------------------------------------
const hits = new Map();
function rateLimited(ip, bucket, max) {
  const key = `${bucket}:${ip}`;
  const now = Date.now();
  const list = (hits.get(key) || []).filter((t) => now - t < 60_000);
  if (list.length >= max) return true;
  list.push(now);
  hits.set(key, list);
  if (hits.size > 10_000) hits.clear();
  return false;
}

// ---------------------------------------------------------------------------
// Rute
// ---------------------------------------------------------------------------
async function createGame(env, body, ctx) {
  if (!isRegion(body?.region)) throw new HttpError(400, 'Continent necunoscut.');
  const mode = body.mode ?? DEFAULT_MODE;
  if (!isMode(mode)) throw new HttpError(400, 'Mod de joc necunoscut.');
  const pool = poolOf(body.region, mode);
  const codes = shuffledCodes(pool, questionsFor(body.region, pool.length));
  const payload = { id: crypto.randomUUID(), r: body.region, c: codes, t: Date.now() };
  if (mode !== DEFAULT_MODE) payload.m = mode;
  const id = await signSession(env, payload);
  await inBackground(ctx, bumpStats(env, boardKey(mode, body.region), 'începute'));
  return { status: 201, body: { id, region: body.region, mode, codes } };
}

// Jocul anunță că s-a terminat (chiar dacă scorul nu e salvat): doar pentru statistici
async function finishGame(env, body, ctx) {
  const game = await verifySession(env, body?.gameId);
  if (!game) throw new HttpError(410, 'Sesiune necunoscută sau expirată.');
  await inBackground(ctx, bumpStats(env, boardKey(game.mode, game.region), 'terminate', game.id));
  return { status: 202, body: { ok: true } };
}

async function submitScore(env, body, url, ctx) {
  const game = await verifySession(env, body?.gameId);
  const result = validateSubmission(body, game);
  if (!result.ok) throw new HttpError(result.status, result.error);
  const { region: _region, board: key, ...entry } = result.entry;
  const limit = limitOf(url);

  // Citim fișierul, adăugăm scorul și scriem; dacă altcineva a salvat între timp, reîncercăm
  for (let attempt = 0; attempt < 5; attempt++) {
    const { board, sha } = await readBoard(env);
    if (Object.values(board).some((rows) => rows.some((r) => r.id === game.id))) {
      throw new HttpError(410, 'Scorul acestui joc a fost deja salvat.');
    }
    const row = { ...entry, date: new Date().toISOString(), id: game.id };
    const rows = [...board[key], row].sort(byScore);
    const rank = rows.indexOf(row) + 1;
    board[key] = rows.slice(0, MAX_PER_REGION);
    const label = `${BOARDS[key].label}: ${entry.name} – ${entry.score} puncte`;
    if (await writeBoard(env, board, sha, `Clasament: ${label}`)) {
      // numărul de jocuri salvate, cu tot cu acesta (statisticile se actualizează în fundal)
      const saved = (await savedCount(env, key, board[key].length - 1)) + 1;
      await clearBoardCache(key);
      await inBackground(ctx, bumpStats(env, key, 'salvate'));
      return {
        status: 201,
        body: { id: row.id, rank, total: Math.max(saved, board[key].length), top: board[key].slice(0, limit).map(publicRow) },
      };
    }
    await new Promise((r) => setTimeout(r, 150 + Math.random() * 350));
  }
  throw new HttpError(503, 'Prea multe scoruri salvate în același timp. Încearcă din nou.');
}

// Clasamentul citit e ținut 20 de secunde în cache-ul Cloudflare: multe vizualizări
// nu consumă cereri GitHub. După salvarea unui scor, cache-ul continentului se golește.
const BOARD_CACHE_SECONDS = 20;
const boardCacheKey = (key, limit) => `https://cache.country-founder/leaderboard?region=${encodeURIComponent(key)}&limit=${limit}`;
const edgeCache = () => (typeof caches !== 'undefined' && caches.default) || null;

async function leaderboard(env, url) {
  const region = url.searchParams.get('region') ?? 'world';
  const mode = url.searchParams.get('mode') ?? DEFAULT_MODE;
  if (!isRegion(region)) throw new HttpError(400, 'Continent necunoscut.');
  if (!isMode(mode)) throw new HttpError(400, 'Mod de joc necunoscut.');
  const board = boardKey(mode, region);
  const limit = limitOf(url);
  const cache = edgeCache();
  const cacheKey = boardCacheKey(board, limit);
  const hit = cache && (await cache.match(cacheKey));
  if (hit) return { status: 200, body: await hit.json() };
  const { board: all } = await readBoard(env);
  const total = await savedCount(env, board, all[board].length); // jocuri terminate cu scor salvat
  const body = { top: all[board].slice(0, limit).map(publicRow), total, mode };
  if (cache) {
    const stored = new Response(JSON.stringify(body), {
      headers: { 'Content-Type': 'application/json', 'Cache-Control': `max-age=${BOARD_CACHE_SECONDS}` },
    });
    await cache.put(cacheKey, stored).catch(() => {});
  }
  return { status: 200, body };
}

async function clearBoardCache(key) {
  const cache = edgeCache();
  if (!cache) return;
  await Promise.all([TOP_DEFAULT, 20, TOP_MAX].map((n) => cache.delete(boardCacheKey(key, n)).catch(() => {})));
}

const limitOf = (url) => Math.min(TOP_MAX, Math.max(1, Number.parseInt(url.searchParams.get('limit'), 10) || TOP_DEFAULT));

// ---------------------------------------------------------------------------
// Punctul de intrare
// ---------------------------------------------------------------------------
function corsHeaders(env, origin) {
  const allowed = setting(env, 'ALLOWED_ORIGINS')
    .split(',')
    .map((s) => s.trim().replace(/\/$/, ''))
    .filter(Boolean);
  const ok = Boolean(origin) && allowed.includes(origin);
  return {
    ok,
    headers: ok
      ? {
          'Access-Control-Allow-Origin': origin,
          'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type',
          'Access-Control-Max-Age': '86400',
          Vary: 'Origin',
        }
      : { Vary: 'Origin' },
  };
}

const json = (status, body, extra = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...extra },
  });

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const cors = corsHeaders(env, request.headers.get('Origin'));

    if (request.method === 'OPTIONS') return new Response(null, { status: cors.ok ? 204 : 403, headers: cors.headers });
    if (url.pathname === '/' && request.method === 'GET') {
      return json(200, { ok: true, service: 'Country Founder – clasament', configured: Boolean(env.GITHUB_TOKEN) }, cors.headers);
    }
    if (!url.pathname.startsWith('/api/')) return json(404, { error: 'Rută inexistentă.' }, cors.headers);
    if (!env.GITHUB_TOKEN) return json(500, { error: 'Worker-ul nu are setat secretul GITHUB_TOKEN.' }, cors.headers);
    // Doar jocul (site-urile permise) poate salva scoruri
    if (request.method === 'POST' && !cors.ok) return json(403, { error: 'Origine nepermisă.' }, cors.headers);
    if (request.method === 'POST' && !(request.headers.get('Content-Type') || '').startsWith('application/json')) {
      return json(415, { error: 'Cererea trebuie trimisă ca JSON.' }, cors.headers);
    }

    const ip = request.headers.get('CF-Connecting-IP') || 'necunoscut';
    try {
      let out;
      if (request.method === 'GET' && url.pathname === '/api/leaderboard') {
        if (rateLimited(ip, 'board', 120)) throw new HttpError(429, 'Prea multe cereri. Încearcă peste un minut.');
        out = await leaderboard(env, url);
      } else if (request.method === 'POST' && ['/api/games', '/api/games/finish', '/api/scores'].includes(url.pathname)) {
        const kind = url.pathname.split('/').pop(); // games | finish | scores
        const max = { games: 30, finish: 30, scores: 10 }[kind];
        if (rateLimited(ip, kind, max)) throw new HttpError(429, 'Prea multe cereri. Încearcă peste un minut.');
        const text = await request.text();
        if (text.length > 20_000) throw new HttpError(413, 'Cerere prea mare.');
        let body;
        try {
          body = JSON.parse(text || '{}');
        } catch {
          throw new HttpError(400, 'Cerere invalidă.');
        }
        if (kind === 'games') out = await createGame(env, body, ctx);
        else if (kind === 'finish') out = await finishGame(env, body, ctx);
        else out = await submitScore(env, body, url, ctx);
      } else {
        throw new HttpError(404, 'Rută inexistentă.');
      }
      return json(out.status, out.body, cors.headers);
    } catch (err) {
      if (err instanceof HttpError) return json(err.status, { error: err.message }, cors.headers);
      console.error(err);
      return json(500, { error: 'Eroare internă.' }, cors.headers);
    }
  },
};

// Pentru teste
export const _internal = { signSession, verifySession, base64ToUtf8 };
