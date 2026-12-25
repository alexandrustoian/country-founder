import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pointsFor, questionsFor, compareScores } from '../src/config.js';
import { validateSubmission, validateName, POOLS } from '../server/validate.js';
import { createGameStore } from '../server/games.js';
import COUNTRIES from '../src/data/countries.json' with { type: 'json' };

const BY_CODE = new Map(COUNTRIES.map((c) => [c.code, c]));

test('punctajul: aceeași valoare pentru toate țările, scade cu timpul și cu greșelile', () => {
  assert.equal(pointsFor(0), 1000);
  assert.equal(pointsFor(7.5), 550);
  assert.equal(pointsFor(15), 100);
  assert.equal(pointsFor(60), 100); // minimum pentru un răspuns corect
  assert.equal(pointsFor(0, 1), 667); // o greșeală: 2/3
  assert.equal(pointsFor(0, 2), 333); // două greșeli: 1/3
  assert.equal(pointsFor(0, 3), 0);
  assert.ok(pointsFor(2.31) > pointsFor(2.45)); // mai repede = mai mult; sutimile contează
});

// Joacă o sesiune creată de server și construiește ce ar trimite jocul
function play(region = 'africa') {
  const games = createGameStore();
  const pool = POOLS[region];
  const game = games.create(region, pool, questionsFor(region, pool.length));
  const answers = game.codes.map((code, i) => ({ code, found: i % 5 !== 0, wrong: i % 7 === 0 ? 1 : 0, seconds: 1.17 + i * 0.31 }));
  const score = answers.reduce(
    (s, a) => s + (a.found ? pointsFor(a.seconds, a.wrong) : 0),
    0,
  );
  return { games, game, body: { gameId: game.id, name: 'Test', score, answers }, now: game.startedAt + answers.length * 8000 };
}

test('acceptă o sesiune corectă', () => {
  const { game, body, now } = play();
  const r = validateSubmission(body, game, now);
  assert.equal(r.ok, true);
  assert.equal(r.entry.correct, 16);
  assert.equal(r.entry.region, 'africa');
});

test('serverul alege țări diferite, din continentul cerut, fără state prea mici', () => {
  const { game } = play('europe');
  assert.equal(game.codes.length, 20);
  assert.equal(new Set(game.codes).size, 20);
  for (const code of game.codes) assert.equal(BY_CODE.get(code).region, 'europe');
  assert.ok(!game.codes.includes('VA'));
});

test('o regiune cu puține țări are o sesiune mai scurtă', () => {
  const { game, body, now } = play('southAmerica');
  assert.equal(game.codes.length, 10);
  assert.equal(validateSubmission(body, game, now).ok, true);
});

test('numărul de țări pe sesiune, pe continente', () => {
  const counts = Object.fromEntries(Object.entries(POOLS).map(([r, pool]) => [r, questionsFor(r, pool.length)]));
  assert.deepEqual(counts, { europe: 20, asia: 20, africa: 20, northAmerica: 15, southAmerica: 10, oceania: 5, world: 20 });
});

test('respinge scorul fără sesiune validă', () => {
  const { body, now } = play();
  assert.equal(validateSubmission(body, null, now).ok, false);
});

test('respinge țări schimbate sau în altă ordine', () => {
  const a = play();
  a.body.answers[1].code = a.body.answers[2].code;
  assert.equal(validateSubmission(a.body, a.game, a.now).ok, false);
  const b = play();
  b.body.answers[1].code = 'VA';
  assert.equal(validateSubmission(b.body, b.game, b.now).ok, false);
});

test('respinge un scor umflat', () => {
  const { game, body, now } = play();
  body.score += 1;
  assert.equal(validateSubmission(body, game, now).ok, false);
});

test('respinge un joc terminat imposibil de repede', () => {
  const { game, body } = play();
  assert.equal(validateSubmission(body, game, game.startedAt + 5000).ok, false);
});

test('respinge timpi lipsă, prea mici sau mai lungi decât jocul real', () => {
  const a = play();
  delete a.body.answers[1].seconds;
  assert.equal(validateSubmission(a.body, a.game, a.now).ok, false);
  const b = play();
  b.body.answers[1].seconds = 0.1;
  assert.equal(validateSubmission(b.body, b.game, b.now).ok, false);
  const c = play();
  // timpi declarați de 100 s fiecare, dar jocul a durat doar ~160 s
  c.body.answers.forEach((x) => (x.seconds = 100));
  c.body.score = c.body.answers.reduce((s, x) => s + (x.found ? pointsFor(x.seconds, x.wrong) : 0), 0);
  assert.equal(validateSubmission(c.body, c.game, c.now).ok, false);
});

test('timpul real departajează scorurile egale și e verificat', () => {
  const withMs = (extra) => {
    const p = play();
    p.body.answers.forEach((a) => (a.ms = Math.round(a.seconds * 1000) + extra));
    return p;
  };
  const a = withMs(1490);
  const r = validateSubmission(a.body, a.game, a.now);
  assert.equal(r.entry.timeMs, a.body.answers.reduce((s, x) => s + x.ms, 0));
  const old = play(); // joc deschis înainte de actualizare: se salvează, fără timp
  const o = validateSubmission(old.body, old.game, old.now);
  assert.ok(o.ok && !('timeMs' in o.entry));
  for (const extra of [-500, 0.5, 60_000]) {
    const b = withMs(extra);
    assert.equal(validateSubmission(b.body, b.game, b.now).ok, false, String(extra));
  }
  const rows = [
    { name: 'vechi', score: 19700, date: '2026-12-21' },
    { name: 'lent', score: 19700, timeMs: 18438, date: '2026-12-26' },
    { name: 'mai puține puncte', score: 19699, timeMs: 1, date: '2026-12-20' },
    { name: 'rapid', score: 19700, timeMs: 18437, date: '2026-12-27' },
    { name: 'mai vechi', score: 19700, date: '2026-12-20' },
  ];
  assert.deepEqual(rows.sort(compareScores).map((x) => x.name), ['rapid', 'lent', 'mai vechi', 'vechi', 'mai puține puncte']);
});

test('respinge răspunsuri fără câmpul found', () => {
  const { game, body, now } = play();
  delete body.answers[3].found;
  assert.equal(validateSubmission(body, game, now).ok, false);
});

test('clasamentul se salvează în fișier, pe continente, ordonat', async () => {
  const { mkdtemp, readFile } = await import('node:fs/promises');
  const { tmpdir } = await import('node:os');
  const { join } = await import('node:path');
  const { createScoreStore } = await import('../server/store.js');
  const file = join(await mkdtemp(join(tmpdir(), 'cf-')), 'clasament.json');
  const store = await createScoreStore(file, ['europe', 'asia']);
  await store.add({ name: 'Ana', score: 5000, correct: 5, total: 30, region: 'europe' });
  const r = await store.add({ name: 'Ion', score: 9000, correct: 9, total: 30, region: 'europe' });
  assert.equal(r.rank, 1);
  const saved = JSON.parse(await readFile(file, 'utf8'));
  assert.deepEqual(saved.europe.map((x) => x.name), ['Ion', 'Ana']);
  assert.deepEqual(saved.asia, []);
  const { top, total } = await store.top(10, 'europe');
  assert.equal(total, 2);
  assert.equal(top[0].name, 'Ion');
});

test('o sesiune se poate salva o singură dată', () => {
  const { games, game } = play();
  assert.ok(games.get(game.id));
  games.finish(game.id);
  assert.equal(games.get(game.id), null);
});

test('sesiunile expiră după 2 ore', () => {
  let t = 0;
  const games = createGameStore({ now: () => t });
  const g = games.create('europe', POOLS.europe, 30);
  t = 2 * 60 * 60 * 1000 + 1;
  assert.equal(games.get(g.id), null);
});

test('filtru de nume nepotrivite (română și engleză), fără să blocheze nume normale', async () => {
  const { isInappropriateName: bad } = await import('../src/moderation.js');
  for (const n of ['fuck', 'F.U.C.K', 'f u c k', 'fvck', 'sh1t', 'p1zd4', 'Pizda', 'pula', 'P.u.l.a', 'Muie', 'futu-ti', 'Curvă', 'Târfă', 'căcat', 'KKK', 'Hitler', 'Mortii mati', 'labagiu', 'cunt']) {
    assert.equal(bad(n), true, n);
    assert.equal(validateName(n).ok, false, n);
  }
  for (const n of ['Paula', 'Alexandru', 'Ștefan Țărănescu', 'Dickens', 'Hitchcock', 'Mercur', 'Sugestie', 'Essex', 'Cumpănă', 'Scunthorpe', 'Future', 'Pornim', 'Fagot', 'Mata Hari', 'Curvature', 'Assassin', 'Classic', 'Shiitake', 'Pulbere', 'Scapula', 'Hancock', 'Cursa']) {
    assert.equal(bad(n), false, n);
    assert.equal(validateName(n).ok, true, n);
  }
});

test('numele: fără HTML și fără caractere invizibile', () => {
  assert.equal(validateName('<script>').ok, false);
  assert.equal(validateName('  Alex‮  ').name, 'Alex');
  assert.equal(validateName('​​').ok, false);
  assert.equal(validateName('a'.repeat(21)).ok, false);
  assert.equal(validateName('Ștefan Ionescu').ok, true);
});

test('modul „Capitală”: fără țări cu capitala la fel ca numele, destule țări pe continent', async () => {
  const { poolOf } = await import('../src/validation.js');
  const { CAPITALS } = await import('../src/capitals.js');
  const { REGIONS, questionsFor, boardKey } = await import('../src/config.js');
  for (const code of ['DZ', 'AD', 'BR', 'DJ', 'SV', 'GT', 'GW', 'KW', 'LU', 'MX', 'MC', 'PA', 'SM', 'ST', 'SG', 'TN', 'VA']) {
    assert.equal(CAPITALS[code], undefined, code);
  }
  for (const r of Object.keys(REGIONS)) {
    const pool = poolOf(r, 'capitals');
    assert.ok(pool.length >= 5, r);
    assert.ok(pool.every((c) => CAPITALS[c.code]), r);
    assert.ok(questionsFor(r, pool.length) <= pool.length);
  }
  assert.equal(boardKey('countries', 'asia'), 'asia');
  assert.equal(boardKey('capitals', 'asia'), 'capitale:asia');
});

test('modul „Trivia”: întrebări în română și engleză, fără răspunsul în întrebare, destule țări', async () => {
  const { poolOf } = await import('../src/validation.js');
  const TRIVIA = (await import('../public/trivia.json', { with: { type: 'json' } })).default;
  const { REGIONS, questionsFor, boardKey } = await import('../src/config.js');
  const COUNTRIES = (await import('../src/data/countries.json', { with: { type: 'json' } })).default;
  const byCode = new Map(COUNTRIES.map((c) => [c.code, c]));
  const { countryName, setLang } = await import('../src/i18n.js');
  for (const [code, list] of Object.entries(TRIVIA)) {
    const c = byCode.get(code);
    assert.ok(c, `cod necunoscut: ${code}`);
    assert.ok(list.length > 0, code);
    for (const q of list) {
      assert.equal(q.length, 2, code);
      for (const [i, lang] of [[0, 'ro'], [1, 'en']]) {
        setLang(lang);
        const name = countryName(c).toLowerCase();
        assert.ok(q[i].endsWith('?'), `${code}: ${q[i]}`);
        assert.ok(!q[i].toLowerCase().includes(name), `${code} (${lang}) dă răspunsul: ${q[i]}`);
      }
    }
  }
  setLang('ro');
  // Fiecare continent are destule întrebări (în afară de Oceania, unde sunt puține țări)
  const minimum = { europe: 20, asia: 20, africa: 20, northAmerica: 10, southAmerica: 10, oceania: 3, world: 20 };
  for (const r of Object.keys(REGIONS)) {
    const pool = poolOf(r, 'trivia');
    assert.ok(pool.length >= minimum[r], `${r}: ${pool.length}`);
    assert.ok(pool.every((c) => TRIVIA[c.code]), r);
    assert.ok(questionsFor(r, pool.length) <= pool.length);
  }
  assert.equal(boardKey('trivia', 'asia'), 'trivia:asia');
});

test('Cipru nu apare în niciun joc (prea greu de nimerit)', async () => {
  const { poolOf } = await import('../src/validation.js');
  const { REGIONS, MODES } = await import('../src/config.js');
  for (const mode of Object.keys(MODES)) {
    for (const r of Object.keys(REGIONS)) assert.ok(!poolOf(r, mode).some((c) => c.code === 'CY'), `${mode} ${r}`);
  }
});
