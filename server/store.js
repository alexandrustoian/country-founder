// Stocarea scorurilor într-un fișier JSON. Suficient pentru un site mic;
// pentru trafic mare se poate înlocui cu o bază de date (SQLite, Postgres...).
import { readFile, writeFile, rename, mkdir } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';
import path from 'node:path';

const MAX_ENTRIES = 5000;

export async function createScoreStore(file) {
  let rows = [];
  try {
    rows = JSON.parse(await readFile(file, 'utf8'));
  } catch (err) {
    if (err.code !== 'ENOENT') throw err;
  }
  sort();

  function sort() {
    rows.sort((a, b) => b.score - a.score || a.date.localeCompare(b.date));
  }

  // Scrierile se fac una după alta, prin fișier temporar, ca să nu se strice fișierul
  let writing = Promise.resolve();
  function persist() {
    writing = writing.then(async () => {
      await mkdir(path.dirname(file), { recursive: true });
      const tmp = `${file}.tmp`;
      await writeFile(tmp, JSON.stringify(rows));
      await rename(tmp, file);
    });
    return writing;
  }

  const publicRow = ({ id, name, score, correct, date }) => ({ id, name, score, correct, date });

  return {
    count: () => rows.length,
    top: (n) => rows.slice(0, n).map(publicRow),
    rankOf: (id) => rows.findIndex((r) => r.id === id) + 1,
    async add(entry) {
      const row = { id: randomUUID(), date: new Date().toISOString(), ...entry };
      rows.push(row);
      sort();
      if (rows.length > MAX_ENTRIES) rows.length = MAX_ENTRIES;
      await persist();
      return row;
    },
  };
}
