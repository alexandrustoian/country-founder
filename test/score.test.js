import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pointsFor, questionsFor, poolFor } from '../src/config.js';
import { validateSubmission } from '../server/validate.js';
import COUNTRIES from '../src/data/countries.json' with { type: 'json' };

test('punctajul scade cu timpul și crește cu dificultatea', () => {
  assert.equal(pointsFor(1, 1), 1000);
  assert.equal(pointsFor(1, 3), 2000);
  assert.equal(pointsFor(15, 1), 100);
  assert.equal(pointsFor(60, 2), 150);
  assert.ok(pointsFor(5, 1) < pointsFor(3, 1));
  assert.equal(pointsFor(1, 1, 1), 500);
});

function session(region = 'africa') {
  const pool = poolFor(COUNTRIES, region);
  const answers = pool.slice(0, questionsFor(pool.length)).map((c, i) => ({
    code: c.code,
    seconds: i % 5 === 0 ? null : 1 + i / 3,
    wrong: i % 7 === 0 ? 1 : 0,
  }));
  const score = answers.reduce(
    (s, a) => s + (a.seconds === null ? 0 : pointsFor(a.seconds, COUNTRIES.find((c) => c.code === a.code).difficulty, a.wrong)),
    0,
  );
  return { name: 'Test', score, answers, region };
}

test('acceptă o sesiune corectă', () => {
  const r = validateSubmission(session());
  assert.equal(r.ok, true);
  assert.equal(r.entry.correct, 24);
});

test('o regiune cu puține țări are o sesiune mai scurtă', () => {
  const r = validateSubmission(session('southAmerica'));
  assert.equal(r.ok, true);
  assert.equal(r.entry.total, 12);
});

test('respinge țări din alt continent', () => {
  const s = session('europe');
  const other = COUNTRIES.find((c) => c.region === 'asia');
  s.answers[1] = { code: other.code, seconds: null, wrong: 0 };
  assert.equal(validateSubmission(s).ok, false);
});

test('respinge statele prea mici pentru hartă', () => {
  const s = session('europe');
  s.answers[1] = { code: 'VA', seconds: null, wrong: 0 }; // Vatican
  assert.equal(validateSubmission(s).ok, false);
});

test('respinge un scor umflat', () => {
  const s = session();
  s.score += 1;
  assert.equal(validateSubmission(s).ok, false);
});

test('respinge sesiuni incomplete sau țări repetate', () => {
  const s = session();
  s.answers.pop();
  assert.equal(validateSubmission(s).ok, false);
  const d = session();
  d.answers[1].code = d.answers[0].code;
  assert.equal(validateSubmission(d).ok, false);
});
