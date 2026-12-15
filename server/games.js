// Sesiuni de joc create de server. Serverul alege țările și ține minte când a
// început jocul, așa că un scor nu poate fi trimis fără o sesiune reală:
// țările nu pot fi alese de jucător, iar o sesiune se poate folosi o singură dată.
import { randomUUID, randomInt } from 'node:crypto';

const TTL_MS = 2 * 60 * 60 * 1000; // o sesiune expiră după 2 ore
const MAX_GAMES = 20_000; // limită de memorie: sesiunile cele mai vechi se șterg primele

export function createGameStore({ now = () => Date.now() } = {}) {
  const games = new Map(); // id -> { region, mode, codes, startedAt }

  function prune() {
    const t = now();
    for (const [id, g] of games) if (t - g.startedAt > TTL_MS) games.delete(id);
    while (games.size > MAX_GAMES) games.delete(games.keys().next().value);
  }
  const timer = setInterval(prune, 10 * 60 * 1000);
  timer.unref?.();

  return {
    // Alege la întâmplare `count` țări din `pool` (amestecare Fisher–Yates cu numere aleatoare criptografice)
    create(region, pool, count, mode = 'countries') {
      const codes = pool.map((c) => c.code);
      for (let i = codes.length - 1; i > 0; i--) {
        const j = randomInt(i + 1);
        [codes[i], codes[j]] = [codes[j], codes[i]];
      }
      const game = { id: randomUUID(), region, mode, codes: codes.slice(0, count), startedAt: now() };
      games.set(game.id, game);
      if (games.size > MAX_GAMES) prune();
      return game;
    },
    get(id) {
      if (typeof id !== 'string') return null;
      const g = games.get(id);
      if (!g) return null;
      if (now() - g.startedAt > TTL_MS) {
        games.delete(id);
        return null;
      }
      return g;
    },
    finish(id) {
      games.delete(id);
    },
    size: () => games.size,
  };
}
