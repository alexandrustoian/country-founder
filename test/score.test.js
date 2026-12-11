import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pointsFor, QUESTIONS_PER_GAME } from '../src/config.js';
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

function session() {
  const answers = COUNTRIES.slice(0, QUESTIONS_PER_GAME).map((c, i) => ({
    code: c.code,
    seconds: i % 5 === 0 ? null : 1 + i / 3,
    wrong: i % 7 === 0 ? 1 : 0,
  }));
  const score = answers.reduce(
    (s, a) => s + (a.seconds === null ? 0 : pointsFor(a.seconds, COUNTRIES.find((c) => c.code === a.code).difficulty, a.wrong)),
    0,
  );
  return { name: 'Test', score, answers };
}

test('acceptă o sesiune corectă', () => {
  const r = validateSubmission(session());
  assert.equal(r.ok, true);
  assert.equal(r.entry.correct, 24);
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
