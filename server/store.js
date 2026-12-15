// Clasamentul se păstrează într-un singur fișier JSON pe server (implicit
// data/clasament.json), cu câte o listă pentru fiecare continent și mod de joc, ordonată de la
// cel mai bun scor. Fișierul e scris frumos (indentat), ca să poată fi deschis și
// citit ușor, sau corectat de mână (de ex. ca să ștergi un nume nepotrivit).
//
// Clasamentul se citește din fișier la fiecare afișare, deci o modificare făcută de
// mână apare imediat, fără repornirea serverului.
//
// Exemplu:
// {
//   "europe": [
//     { "name": "Alex", "score": 41500, "correct": 29, "total": 30, "date": "2026-12-11T17:02:00.000Z", "id": "…" }
//   ],
//   "asia": [],
//   "capitale:europe": []   (modul „Capitală”)
// }
import { readFile, writeFile, rename, mkdir } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';
import path from 'node:path';

const MAX_PER_REGION = 1000; // păstrăm doar cele mai bune scoruri

const byScore = (a, b) => b.score - a.score || String(a.date).localeCompare(String(b.date));

export async function createScoreStore(file, regions) {
  await mkdir(path.dirname(file), { recursive: true });

  async function load() {
    let data;
    try {
      data = JSON.parse(await readFile(file, 'utf8'));
    } catch (err) {
      if (err.code === 'ENOENT') data = {};
      else throw new Error(`Fișierul de clasament ${file} nu poate fi citit: ${err.message}`);
    }
    // Fiecare continent are o listă, chiar dacă e goală
    const board = {};
    for (const r of regions) {
      const rows = Array.isArray(data?.[r]) ? data[r] : [];
      board[r] = rows.filter((x) => x && typeof x.name === 'string' && Number.isFinite(x.score)).sort(byScore);
    }
    return board;
  }

  async function save(board) {
    const tmp = `${file}.tmp`;
    await writeFile(tmp, `${JSON.stringify(board, null, 2)}\n`);
    await rename(tmp, file); // înlocuire dintr-o bucată: fișierul nu rămâne niciodată pe jumătate scris
  }

  // Scrierile se fac una după alta, ca două scoruri trimise deodată să nu se piardă
  let queue = Promise.resolve();
  const serial = (fn) => {
    const run = queue.then(fn);
    queue = run.catch(() => {});
    return run;
  };

  // Creăm fișierul de la început, ca să poată fi găsit și deschis
  await serial(async () => save(await load()));

  const publicRow = ({ id, name, score, correct, total, date }) => ({ id, name, score, correct, total, date });

  return {
    file,
    async top(n, key) {
      const board = await load();
      return { top: board[key].slice(0, n).map(publicRow), total: board[key].length };
    },
    add(entry) {
      return serial(async () => {
        const board = await load();
        const { region: _region, board: key = _region, ...rest } = entry;
        const row = { ...rest, date: new Date().toISOString(), id: randomUUID() };
        const rows = [...board[key], row].sort(byScore);
        const rank = rows.indexOf(row) + 1;
        board[key] = rows.slice(0, MAX_PER_REGION);
        await save(board);
        return { row, rank, total: board[key].length, board: board[key] };
      });
    },
  };
}
