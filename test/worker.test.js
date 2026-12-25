// Testează Worker-ul Cloudflare cu un GitHub simulat (fără rețea).
import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import worker, { _internal } from '../worker/src/index.js';
import { pointsFor } from '../src/config.js';
import COUNTRIES from '../src/data/countries.json' with { type: 'json' };

const BY_CODE = new Map(COUNTRIES.map((c) => [c.code, c]));
const env = { GITHUB_TOKEN: 'test-token' };
const ORIGIN = 'https://alexandrustoian.github.io';

// GitHub simulat: fișiere pe ramura clasament, cu sha care se schimbă la fiecare scriere
let files;
let writes;
let conflictOnce;
let file; // clasament.json (pentru verificări)
beforeEach(() => {
  files = {};
  file = null;
  writes = 0;
  conflictOnce = false;
  globalThis.fetch = async (url, opts = {}) => {
    const m = String(url).match(/^https:\/\/api\.github\.com\/repos\/alexandrustoian\/country-founder-clasament\/contents\/([^?]+)/);
    assert.ok(m, `URL neașteptat: ${url}`);
    const name = decodeURIComponent(m[1]);
    assert.equal(opts.headers.Authorization, 'Bearer test-token');
    if ((opts.method || 'GET') === 'GET') {
      const f = files[name];
      if (!f) return new Response('{}', { status: 404 });
      return Response.json({ sha: f.sha, content: Buffer.from(f.text).toString('base64') });
    }
    const body = JSON.parse(opts.body);
    assert.equal(body.branch, 'main');
    if (conflictOnce && name === 'clasament.json') {
      conflictOnce = false;
      return new Response('{}', { status: 409 });
    }
    if ((files[name]?.sha ?? undefined) !== body.sha) return new Response('{}', { status: 409 });
    writes++;
    files[name] = { sha: `sha${writes}`, text: Buffer.from(body.content, 'base64').toString('utf8') };
    file = files['clasament.json'] ?? null;
    return Response.json({ content: { sha: files[name].sha } });
  };
});

const stats = () => JSON.parse(files['statistici.json'].text);

const call = (method, path, body, origin = ORIGIN) =>
  worker.fetch(
    new Request(`https://worker.test${path}`, {
      method,
      headers: { 'Content-Type': 'application/json', ...(origin ? { Origin: origin } : {}), 'CF-Connecting-IP': `ip-${Math.random()}` },
      body: body ? JSON.stringify(body) : undefined,
    }),
    env,
  );

async function playAndSubmit(region, name, { wait = true, mode, extraMs } = {}) {
  const g = await (await call('POST', '/api/games', { region, ...(mode ? { mode } : {}) })).json();
  const answers = g.codes.map((code, i) => ({ code, found: i % 3 !== 0, wrong: i % 4 === 0 ? 1 : 0, seconds: 1.5 + i * 0.37, ...(extraMs === undefined ? {} : { ms: 1500 + i * 370 + extraMs }) }));
  const score = answers.reduce(
    (s, a) => s + (a.found ? pointsFor(a.seconds, a.wrong) : 0),
    0,
  );
  if (wait) {
    // simulăm trecerea timpului: sesiunea a început acum 2 minute
    const p = await _internal.verifySession(env, g.id);
    const m = p.mode !== 'countries' ? { m: p.mode } : {};
    g.id = await _internal.signSession(env, { id: p.id, r: p.region, c: p.codes, t: Date.now() - 120_000, ...m });
  }
  return { res: await call('POST', '/api/scores', { gameId: g.id, name, score, answers }), g, score, answers };
}

test('pornește o sesiune cu țări din continent', async () => {
  const res = await call('POST', '/api/games', { region: 'southAmerica' });
  assert.equal(res.status, 201);
  assert.equal(res.headers.get('Access-Control-Allow-Origin'), ORIGIN);
  const g = await res.json();
  assert.equal(g.codes.length, 10);
  for (const c of g.codes) assert.equal(BY_CODE.get(c).region, 'southAmerica');
});

test('modul „Capitală”: doar țări cu capitală, clasament separat', async () => {
  const { CAPITALS } = await import('../src/capitals.js');
  const { res, g, score } = await playAndSubmit('europe', 'Maria', { mode: 'capitals' });
  assert.equal(g.mode, 'capitals');
  for (const c of g.codes) assert.ok(CAPITALS[c], c);
  assert.equal(res.status, 201);
  const saved = JSON.parse(file.text);
  assert.equal(saved['capitale:europe'][0].score, score);
  assert.deepEqual(saved.europe, []);
  const caps = await (await call('GET', '/api/leaderboard?region=europe&mode=capitals')).json();
  assert.equal(caps.mode, 'capitals');
  assert.equal(caps.top[0].name, 'Maria');
  const plain = await (await call('GET', '/api/leaderboard?region=europe')).json();
  assert.equal(plain.top.length, 0);
  assert.equal(stats()['pe continente']['Europa · capitale'].salvate, 1);
  const bad = await call('POST', '/api/games', { region: 'europe', mode: 'orase' });
  assert.equal(bad.status, 400);
});

test('salvează scorul în fișierul de pe GitHub și întoarce top 10', async () => {
  const { res, score } = await playAndSubmit('europe', 'Alex');
  assert.equal(res.status, 201);
  const out = await res.json();
  assert.equal(out.rank, 1);
  assert.equal(out.top[0].name, 'Alex');
  const saved = JSON.parse(file.text);
  assert.equal(saved.europe[0].score, score);
  assert.deepEqual(saved.asia, []);
  const board = await (await call('GET', '/api/leaderboard?region=europe')).json();
  assert.equal(board.top.length, 1);
  assert.equal(board.total, 1);
});

test('top 10 ordonat după scor', async () => {
  for (let i = 0; i < 12; i++) await playAndSubmit('southAmerica', `Jucător ${i}`);
  const board = await (await call('GET', '/api/leaderboard?region=southAmerica')).json();
  assert.equal(board.top.length, 10);
  assert.equal(board.total, 12);
  assert.equal(stats()['pe continente']['America de Sud'].salvate, 12);
  for (let i = 1; i < board.top.length; i++) assert.ok(board.top[i - 1].score >= board.top[i].score);
});

test('la puncte egale câștigă timpul real mai mic, iar timpul apare în clasament', async () => {
  await playAndSubmit('europe', 'Vechi');
  await playAndSubmit('europe', 'Lent', { extraMs: 1001 });
  const { res } = await playAndSubmit('europe', 'Rapid', { extraMs: 1000 });
  assert.equal((await res.json()).rank, 1);
  const { top } = await (await call('GET', '/api/leaderboard?region=europe')).json();
  assert.deepEqual(top.map((r) => r.name), ['Rapid', 'Lent', 'Vechi']);
  assert.equal(top[1].timeMs - top[0].timeMs, 20);
  assert.equal(top[2].timeMs, undefined);
});

test('reîncearcă dacă fișierul s-a schimbat între timp', async () => {
  conflictOnce = true;
  const { res } = await playAndSubmit('africa', 'Ana');
  assert.equal(res.status, 201);
});

test('aceeași sesiune nu poate fi salvată de două ori', async () => {
  const { g, score, answers } = await playAndSubmit('europe', 'Ion');
  const again = await call('POST', '/api/scores', { gameId: g.id, name: 'Ion', score, answers });
  assert.equal(again.status, 410);
});

test('respinge sesiuni falsificate, scoruri umflate și jocuri prea rapide', async () => {
  const forged = await call('POST', '/api/scores', { gameId: 'abc.def', name: 'X', score: 1, answers: [] });
  assert.equal(forged.status, 410);
  const g = await (await call('POST', '/api/games', { region: 'europe' })).json();
  const answers = g.codes.map((code) => ({ code, found: true, wrong: 0, seconds: 1 }));
  const score = answers.reduce((s, a) => s + pointsFor(1, 0), 0);
  const tooFast = await call('POST', '/api/scores', { gameId: g.id, name: 'Bot', score, answers });
  assert.equal(tooFast.status, 400);
  const p = await _internal.verifySession(env, g.id);
  const old = await _internal.signSession(env, { id: p.id, r: p.region, c: p.codes, t: Date.now() - 120_000 });
  const inflated = await call('POST', '/api/scores', { gameId: old, name: 'Bot', score: score + 1, answers });
  assert.equal(inflated.status, 400);
  // țări schimbate: semnătura nu se mai potrivește
  const [b, sig] = old.split('.');
  const tampered = JSON.parse(Buffer.from(b, 'base64url').toString());
  tampered.c[0] = 'VA';
  const t2 = `${Buffer.from(JSON.stringify(tampered)).toString('base64url')}.${sig}`;
  assert.equal(await _internal.verifySession(env, t2), null);
  assert.equal(file, null); // nimic salvat
});

test('statistici: jocuri începute, terminate (o singură dată) și salvate', async () => {
  const { g } = await playAndSubmit('europe', 'Alex');
  await call('POST', '/api/games', { region: 'oceania' }); // început, abandonat
  const fin = await call('POST', '/api/games/finish', { gameId: g.id });
  assert.equal(fin.status, 202);
  await call('POST', '/api/games/finish', { gameId: g.id }); // a doua oară nu se numără
  const s = stats();
  assert.deepEqual(s.total, { începute: 2, terminate: 1, salvate: 1 });
  assert.deepEqual(s['pe continente'].Europa, { începute: 1, terminate: 1, salvate: 1 });
  assert.deepEqual(s['pe continente'].Oceania, { începute: 1, terminate: 0, salvate: 0 });
  assert.ok(s.actualizat);
  const bad = await call('POST', '/api/games/finish', { gameId: 'fals.fals' });
  assert.equal(bad.status, 410);
});

test('numărul de jocuri terminate vine din statistici (nu e limitat de top 200)', async () => {
  await playAndSubmit('africa', 'Ana');
  // simulăm 500 de jocuri salvate anterior, pe care fișierul de clasament nu le mai păstrează
  const s = stats();
  s['pe continente'].Africa.salvate = 500;
  files['statistici.json'].text = JSON.stringify(s);
  const board = await (await call('GET', '/api/leaderboard?region=africa')).json();
  assert.equal(board.total, 500);
  const { res } = await playAndSubmit('africa', 'Ion');
  assert.equal((await res.json()).total, 501);
});

test('POST fără JSON e respins; localhost nu e permis implicit', async () => {
  const form = await worker.fetch(
    new Request('https://worker.test/api/games', {
      method: 'POST',
      headers: { Origin: ORIGIN, 'Content-Type': 'text/plain' },
      body: JSON.stringify({ region: 'europe' }),
    }),
    env,
  );
  assert.equal(form.status, 415);
  const local = await call('POST', '/api/games', { region: 'europe' }, 'http://localhost:5173');
  assert.equal(local.status, 403);
});

test('cu SESSION_SECRET, sesiunile nu mai depind de cheia GitHub', async () => {
  const e1 = { GITHUB_TOKEN: 'test-token', SESSION_SECRET: 'secret-1' };
  const t = await _internal.signSession(e1, { id: 'x', r: 'europe', c: ['FR'], t: Date.now() });
  assert.ok(await _internal.verifySession(e1, t));
  assert.equal(await _internal.verifySession({ GITHUB_TOKEN: 'test-token' }, t), null);
});

test('Worker-ul respinge nume nepotrivite', async () => {
  const { res } = await playAndSubmit('europe', 'p1zd4');
  assert.equal(res.status, 400);
  assert.match((await res.json()).error, /nu este potrivit/);
  assert.equal(file, null);
});

test('alte site-uri nu pot salva scoruri', async () => {
  const res = await call('POST', '/api/games', { region: 'europe' }, 'https://site-strain.example');
  assert.equal(res.status, 403);
});

test('nume cu caractere speciale și diacritice se salvează corect în fișier', async () => {
  const { res } = await playAndSubmit('asia', 'Ștefan Țărănescu');
  assert.equal(res.status, 201);
  assert.equal(JSON.parse(file.text).asia[0].name, 'Ștefan Țărănescu');
});

test('modul „Trivia”: doar țări cu întrebări, clasament separat', async () => {
  const TRIVIA = (await import('../public/trivia.json', { with: { type: 'json' } })).default;
  const { res, g, score } = await playAndSubmit('africa', 'Ana', { mode: 'trivia' });
  assert.equal(g.mode, 'trivia');
  for (const c of g.codes) assert.ok(TRIVIA[c], c);
  assert.equal(res.status, 201);
  const saved = JSON.parse(file.text);
  assert.equal(saved['trivia:africa'][0].score, score);
  const board = await (await call('GET', '/api/leaderboard?region=africa&mode=trivia')).json();
  assert.equal(board.mode, 'trivia');
  assert.equal(board.top[0].name, 'Ana');
  assert.equal(stats()['pe continente']['Africa · trivia'].salvate, 1);
});
