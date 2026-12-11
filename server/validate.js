// Verifică un scor trimis de joc. Scorul trebuie să vină dintr-o sesiune creată de
// server (vezi games.js): țările și ordinea lor sunt cele alese de server, timpul
// total declarat nu poate depăși timpul real trecut de la începutul sesiunii, iar
// punctajul e recalculat cu aceeași formulă ca în joc.
import { readFileSync } from 'node:fs';
import { MAX_WRONG, pointsFor, NAME_MAX_LENGTH, REGIONS, poolFor } from '../src/config.js';

const COUNTRIES = JSON.parse(readFileSync(new URL('../src/data/countries.json', import.meta.url), 'utf8'));
const BY_CODE = new Map(COUNTRIES.map((c) => [c.code, c]));
export const POOLS = Object.fromEntries(Object.keys(REGIONS).map((r) => [r, poolFor(COUNTRIES, r)]));
export const isRegion = (r) => typeof r === 'string' && Object.hasOwn(REGIONS, r);

const MIN_SECONDS = 0.25; // un om nu poate răspunde mai repede de atât
const MAX_SECONDS = 3600;
const CLOCK_TOLERANCE = 0.9; // ceasul browserului și al serverului pot diferi puțin
const MIN_SECONDS_PER_QUESTION = 0.7;

const fail = (error, status = 400) => ({ ok: false, error, status });

// Caractere invizibile sau care inversează textul: nu le vrem în nume
const INVISIBLE = /[\u0000-\u001f\u007f-\u009f­​-‏‪-‮⁠-⁩﻿]/g;

export function cleanName(raw) {
  if (typeof raw !== 'string') return '';
  return raw.normalize('NFC').replace(INVISIBLE, '').replace(/\s+/g, ' ').trim();
}

export function validateName(raw) {
  const name = cleanName(raw);
  if (!name) return fail('Scrie un nume pentru clasament.');
  if ([...name].length > NAME_MAX_LENGTH) return fail(`Numele poate avea cel mult ${NAME_MAX_LENGTH} caractere.`);
  if (/[<>]/.test(name)) return fail('Numele conține caractere nepermise.');
  return { ok: true, name };
}

/**
 * @param body  ce a trimis jocul: { gameId, name, score, answers }
 * @param game  sesiunea de pe server ({ region, codes, startedAt }) sau null
 * @param nowMs momentul primirii scorului
 */
export function validateSubmission(body, game, nowMs = Date.now()) {
  if (!body || typeof body !== 'object') return fail('Date lipsă.');
  if (!game) return fail('Sesiunea de joc a expirat sau a fost deja salvată. Joacă din nou.', 410);

  const n = validateName(body.name);
  if (!n.ok) return n;

  const { answers, score } = body;
  if (!Number.isInteger(score) || score < 0) return fail('Scor invalid.');
  if (!Array.isArray(answers) || answers.length !== game.codes.length) return fail('Sesiunea de joc nu este completă.');

  let total = 0;
  let correct = 0;
  let declaredSeconds = 0;
  for (let i = 0; i < answers.length; i++) {
    const a = answers[i];
    if (!a || typeof a !== 'object' || a.code !== game.codes[i]) return fail('Răspuns invalid.');
    if (!Number.isInteger(a.wrong) || a.wrong < 0 || a.wrong > MAX_WRONG) return fail('Răspuns invalid.');
    if (a.seconds === null) continue; // țară ratată sau sărită: 0 puncte
    if (typeof a.seconds !== 'number' || !Number.isFinite(a.seconds)) return fail('Răspuns invalid.');
    if (a.seconds < MIN_SECONDS || a.seconds > MAX_SECONDS || a.wrong >= MAX_WRONG) return fail('Răspuns invalid.');
    total += pointsFor(a.seconds, BY_CODE.get(a.code).difficulty, a.wrong);
    declaredSeconds += a.seconds;
    correct++;
  }
  if (total !== score) return fail('Scorul nu corespunde răspunsurilor.');

  // Timpii declarați nu pot însuma mai mult decât a durat de fapt jocul, iar jocul nu
  // poate fi terminat mai repede decât e posibil pentru un om (minim ~0,7 s pe țară,
  // cu tot cu animația dintre întrebări).
  const realSeconds = (nowMs - game.startedAt) / 1000;
  if (declaredSeconds * CLOCK_TOLERANCE > realSeconds) return fail('Timpii răspunsurilor nu corespund sesiunii.');
  if (realSeconds < answers.length * MIN_SECONDS_PER_QUESTION) return fail('Jocul a fost terminat prea repede.');

  return { ok: true, entry: { name: n.name, score, correct, total: answers.length, region: game.region } };
}
