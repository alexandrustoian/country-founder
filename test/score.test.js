import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pointsFor, questionsFor } from '../src/config.js';
import { validateSubmission, validateName, POOLS } from '../server/validate.js';
import { createGameStore } from '../server/games.js';
import COUNTRIES from '../src/data/countries.json' with { type: 'json' };

const BY_CODE = new Map(COUNTRIES.map((c) => [c.code, c]));

test('punctajul scade cu timpul și crește cu dificultatea', () => {
  assert.equal(pointsFor(1, 1), 1000);
  assert.equal(pointsFor(1, 3), 2000);
  assert.equal(pointsFor(15, 1), 100);
  assert.equal(pointsFor(60, 2), 150);
  assert.ok(pointsFor(5, 1) < pointsFor(3, 1));
  assert.equal(pointsFor(1, 1, 1), 500);
});

// Joacă o sesiune creată de server și construiește ce ar trimite jocul
function play(region = 'africa') {
  const games = createGameStore();
  const pool = POOLS[region];
  const game = games.create(region, pool, questionsFor(pool.length));
  const answers = game.codes.map((code, i) => ({
    code,
    seconds: i % 5 === 0 ? null : 1 + i / 3,
    wrong: i % 7 === 0 ? 1 : 0,
  }));
  const score = answers.reduce(
    (s, a) => s + (a.seconds === null ? 0 : pointsFor(a.seconds, BY_CODE.get(a.code).difficulty, a.wrong)),
    0,
  );
  const played = answers.reduce((s, a) => s + (a.seconds ?? 2), 0) + answers.length;
  return { games, game, body: { gameId: game.id, name: 'Test', score, answers }, now: game.startedAt + played * 1000 };
}

test('acceptă o sesiune corectă', () => {
  const { game, body, now } = play();
  const r = validateSubmission(body, game, now);
  assert.equal(r.ok, true);
  assert.equal(r.entry.correct, 24);
  assert.equal(r.entry.region, 'africa');
});

test('serverul alege țări diferite, din continentul cerut, fără state prea mici', () => {
  const { game } = play('europe');
  assert.equal(game.codes.length, 30);
  assert.equal(new Set(game.codes).size, 30);
  for (const code of game.codes) assert.equal(BY_CODE.get(code).region, 'europe');
  assert.ok(!game.codes.includes('VA'));
});

test('o regiune cu puține țări are o sesiune mai scurtă', () => {
  const { game, body, now } = play('southAmerica');
  assert.equal(game.codes.length, 12);
  assert.equal(validateSubmission(body, game, now).ok, true);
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

test('numele: fără HTML și fără caractere invizibile', () => {
  assert.equal(validateName('<script>').ok, false);
  assert.equal(validateName('  Alex‮  ').name, 'Alex');
  assert.equal(validateName('​​').ok, false);
  assert.equal(validateName('a'.repeat(21)).ok, false);
  assert.equal(validateName('Ștefan Ionescu').ok, true);
});
