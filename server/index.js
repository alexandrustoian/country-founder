// Serverul Node.js: servește site-ul și API-ul pentru clasament.
//   npm run dev    -> dezvoltare (Vite cu reîncărcare automată), http://localhost:3000
//   npm start      -> producție (după `npm run build`), servește folderul dist/
//
// Variabile de mediu (toate opționale):
//   PORT         portul (implicit 3000)
//   SCORES_FILE  fișierul cu clasamentul (implicit data/clasament.json)
//   TRUST_PROXY  pune 1 doar dacă serverul stă în spatele unui proxy (Nginx, Hostinger,
//                Render...), ca limitele pe IP să folosească adresa reală a vizitatorului
import express from 'express';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { readFileSync } from 'node:fs';
import { createScoreStore } from './store.js';
import { createGameStore } from './games.js';
import { validateSubmission, isRegion, isMode, poolOf } from './validate.js';
import { questionsFor, BOARDS, boardKey, DEFAULT_MODE } from '../src/config.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PORT = Number(process.env.PORT) || 3000;
// Implicit producție: serverul de dezvoltare (Vite) pornește doar dacă e cerut explicit
const isDev = process.env.NODE_ENV === 'development';
const TOP_MAX = 100;

const store = await createScoreStore(
  process.env.SCORES_FILE || path.join(ROOT, 'data', 'clasament.json'),
  Object.keys(BOARDS),
);
const games = createGameStore();
const app = express();
app.disable('x-powered-by');
if (process.env.TRUST_PROXY) app.set('trust proxy', Number(process.env.TRUST_PROXY) || process.env.TRUST_PROXY);

// Headere de securitate
// Build-ul pune scriptul jocului direct în index.html și îi trece hash-ul în CSP-ul din pagină.
// Același hash trebuie să fie și în CSP-ul trimis de server, altfel browserul blochează scriptul.
function inlineScriptHashes() {
  try {
    const html = readFileSync(path.join(ROOT, 'dist', 'index.html'), 'utf8');
    // în pagină ghilimelele apar codificate (&#39;), deci căutăm doar valoarea hash-ului
    return [...new Set(html.match(/sha256-[A-Za-z0-9+/]+=*/g) || [])].map((h) => ` '${h}'`).join('');
  } catch {
    return '';
  }
}
const scriptHashes = isDev ? '' : inlineScriptHashes();

app.use((req, res, next) => {
  res.set({
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Cross-Origin-Opener-Policy': 'same-origin',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  });
  if (!isDev) {
    res.set(
      'Content-Security-Policy',
      `default-src 'self'; script-src 'self'${scriptHashes}; ` +
        "style-src 'self' 'unsafe-inline'; img-src 'self' data:; " +
        "connect-src 'self'; font-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'",
    );
  }
  next();
});

app.use('/api', express.json({ limit: '20kb' }));
app.use('/api', (req, res, next) => {
  res.set('Cache-Control', 'no-store');
  next();
});

// Limită pe adresă IP: cel mult `max` cereri pe minut. Intrările vechi se șterg periodic.
function rateLimit(max) {
  const hits = new Map();
  const timer = setInterval(() => {
    const now = Date.now();
    for (const [ip, list] of hits) if (!list.some((t) => now - t < 60_000)) hits.delete(ip);
  }, 60_000);
  timer.unref();
  return (req, res, next) => {
    const now = Date.now();
    const list = (hits.get(req.ip) || []).filter((t) => now - t < 60_000);
    if (list.length >= max) return res.status(429).json({ error: 'Prea multe cereri. Încearcă peste un minut.' });
    list.push(now);
    hits.set(req.ip, list);
    next();
  };
}

const limitOf = (req) => Math.min(TOP_MAX, Math.max(1, Number.parseInt(req.query.limit, 10) || 20));

app.get('/api/leaderboard', rateLimit(120), async (req, res) => {
  const region = req.query.region ?? 'world';
  const mode = req.query.mode ?? DEFAULT_MODE;
  if (!isRegion(region)) return res.status(400).json({ error: 'Continent necunoscut.' });
  if (!isMode(mode)) return res.status(400).json({ error: 'Mod de joc necunoscut.' });
  res.json({ ...(await store.top(limitOf(req), boardKey(mode, region))), mode }); // citit din fișierul de clasament
});

// Începe o sesiune: serverul alege țările
app.post('/api/games', rateLimit(30), (req, res) => {
  const region = req.body?.region;
  const mode = req.body?.mode ?? DEFAULT_MODE;
  if (!isRegion(region)) return res.status(400).json({ error: 'Continent necunoscut.' });
  if (!isMode(mode)) return res.status(400).json({ error: 'Mod de joc necunoscut.' });
  const pool = poolOf(region, mode);
  const game = games.create(region, pool, questionsFor(region, pool.length), mode);
  res.status(201).json({ id: game.id, region, mode, codes: game.codes });
});

// Jocul anunță finalul (statisticile există doar în Worker-ul Cloudflare)
app.post('/api/games/finish', rateLimit(30), (req, res) => res.status(202).json({ ok: true }));

// Salvează scorul unei sesiuni terminate (o singură dată pe sesiune)
app.post('/api/scores', rateLimit(10), async (req, res) => {
  const game = games.get(req.body?.gameId);
  const result = validateSubmission(req.body, game);
  if (!result.ok) return res.status(result.status).json({ error: result.error });
  games.finish(game.id);
  const { row, rank, total, board } = await store.add(result.entry);
  res.status(201).json({
    id: row.id,
    rank,
    total,
    top: board.slice(0, limitOf(req)).map(({ id, name, score, correct, total: t, timeMs, date }) => ({ id, name, score, correct, total: t, timeMs, date })),
  });
});

app.use('/api', (req, res) => res.status(404).json({ error: 'Rută inexistentă.' }));

// Erori (de ex. JSON invalid): răspuns scurt, fără detalii interne
app.use('/api', (err, req, res, _next) => {
  const status = err.status >= 400 && err.status < 500 ? err.status : 500;
  if (status === 500) console.error(err);
  res.status(status).json({ error: status === 500 ? 'Eroare internă.' : 'Cerere invalidă.' });
});

if (isDev) {
  const { createServer } = await import('vite');
  const vite = await createServer({ root: ROOT, server: { middlewareMode: true }, appType: 'spa' });
  app.use(vite.middlewares);
} else {
  const dist = path.join(ROOT, 'dist');
  app.use(express.static(dist, { index: 'index.html', maxAge: '1h', dotfiles: 'ignore' }));
  app.get(/.*/, (req, res) => res.sendFile(path.join(dist, 'index.html')));
}

app.listen(PORT, () => {
  console.log(`Country Founder rulează pe http://localhost:${PORT} (${isDev ? 'dezvoltare' : 'producție'})`);
  console.log(`Clasamentul se salvează în ${store.file}`);
});
