// Serverul Node.js: servește site-ul și API-ul pentru clasament.
//   npm run dev    -> dezvoltare (Vite cu reîncărcare automată), http://localhost:3000
//   npm start      -> producție (după `npm run build`), servește folderul dist/
import express from 'express';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { createScoreStore } from './store.js';
import { validateSubmission, isRegion } from './validate.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';
const TOP_MAX = 100;

const store = await createScoreStore(process.env.SCORES_FILE || path.join(ROOT, 'data', 'scores.json'));
const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1);
app.use('/api', express.json({ limit: '20kb' }));

// Limită simplă: cel mult 10 scoruri trimise pe minut de la aceeași adresă IP
const hits = new Map();
function rateLimit(req, res, next) {
  const now = Date.now();
  const list = (hits.get(req.ip) || []).filter((t) => now - t < 60_000);
  if (list.length >= 10) return res.status(429).json({ error: 'Prea multe scoruri trimise. Încearcă peste un minut.' });
  list.push(now);
  hits.set(req.ip, list);
  next();
}

const limitOf = (req) => Math.min(TOP_MAX, Math.max(1, Number(req.query.limit) || 20));

app.get('/api/leaderboard', (req, res) => {
  const region = req.query.region || 'world';
  if (!isRegion(region)) return res.status(400).json({ error: 'Continent necunoscut.' });
  res.json({ top: store.top(limitOf(req), region), total: store.count(region) });
});

app.post('/api/scores', rateLimit, async (req, res) => {
  const result = validateSubmission(req.body);
  if (!result.ok) return res.status(400).json({ error: result.error });
  const entry = await store.add(result.entry);
  const { region } = entry;
  res.status(201).json({
    id: entry.id,
    rank: store.rankOf(entry.id, region),
    total: store.count(region),
    top: store.top(limitOf(req), region),
  });
});

app.use('/api', (req, res) => res.status(404).json({ error: 'Rută inexistentă.' }));

if (isProd) {
  const dist = path.join(ROOT, 'dist');
  app.use(express.static(dist, { index: 'index.html', maxAge: '1h' }));
  app.get(/.*/, (req, res) => res.sendFile(path.join(dist, 'index.html')));
} else {
  const { createServer } = await import('vite');
  const vite = await createServer({ root: ROOT, server: { middlewareMode: true }, appType: 'spa' });
  app.use(vite.middlewares);
}

app.listen(PORT, () => {
  console.log(`Country Founder rulează pe http://localhost:${PORT} (${isProd ? 'producție' : 'dezvoltare'})`);
});
