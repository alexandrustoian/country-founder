// Verificarea unui scor trimis de joc, comună pentru serverul Node.js (server/) și
// pentru Worker-ul Cloudflare (worker/). Scorul trebuie să vină dintr-o sesiune
// creată de server: țările și ordinea lor sunt cele alese de server, iar punctajul
// e recalculat cu aceeași formulă ca în joc (timp și greșeli). Timpii
// declarați nu pot însuma mai mult decât a durat de fapt sesiunea pe server.
import COUNTRIES from './data/countries.json' with { type: 'json' };
import TRIVIA from '../public/trivia.json' with { type: 'json' };
import { MAX_WRONG, pointsFor, NAME_MAX_LENGTH, REGIONS, MODES, poolFor, boardKey, totalTimeMs } from './config.js';
import { isInappropriateName } from './moderation.js';

// Țările care au întrebări de trivia (modul „Trivia”). O țară nouă adăugată în trivia.json
// apare în jocurile cu server după ce serverul/Worker-ul e actualizat.
const TRIVIA_CODES = new Set(Object.keys(TRIVIA).filter((code) => TRIVIA[code]?.length));
export const POOLS = Object.fromEntries(Object.keys(REGIONS).map((r) => [r, poolFor(COUNTRIES, r)]));
const POOLS_BY_MODE = Object.fromEntries(
  Object.keys(MODES).map((m) => [m, Object.fromEntries(Object.keys(REGIONS).map((r) => [r, poolFor(COUNTRIES, r, m, TRIVIA_CODES)]))]),
);
// Țările din care se aleg întrebările unui joc (pentru un continent și un mod de joc)
export const poolOf = (region, mode = 'countries') => POOLS_BY_MODE[mode]?.[region] ?? POOLS[region];
export const isRegion = (r) => typeof r === 'string' && Object.hasOwn(REGIONS, r);
export { isMode } from './config.js';

// Un joc nu poate fi terminat mai repede de atât pe țară (animația dintre întrebări
// durează deja aproape o jumătate de secundă). Oprește trimiterile automate în masă.
const MIN_SECONDS_PER_QUESTION = 0.5;
const MIN_ANSWER_SECONDS = 0.25; // un om nu răspunde mai repede de atât
const MAX_ANSWER_SECONDS = 3600;
const CLOCK_TOLERANCE = 0.9; // ceasul browserului și al serverului pot diferi puțin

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
  if (isInappropriateName(name)) return fail('Numele nu este potrivit pentru clasament. Alege alt nume.');
  return { ok: true, name };
}

/**
 * @param body  ce a trimis jocul: { gameId, name, score, answers: [{ code, found, wrong, seconds, ms }] }
 * @param game  sesiunea de pe server ({ region, mode, codes, startedAt }) sau null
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
  let declaredMs = 0;
  for (let i = 0; i < answers.length; i++) {
    const a = answers[i];
    if (!a || typeof a !== 'object' || a.code !== game.codes[i]) return fail('Răspuns invalid.');
    if (typeof a.found !== 'boolean') return fail('Răspuns invalid.');
    if (!Number.isInteger(a.wrong) || a.wrong < 0 || a.wrong > MAX_WRONG) return fail('Răspuns invalid.');
    // Timpul real, pentru departajare; lipsește la jocurile deschise înainte de actualizare
    if (a.ms !== undefined) {
      if (!Number.isInteger(a.ms) || a.ms < 0 || a.ms > MAX_ANSWER_SECONDS * 1000) return fail('Răspuns invalid.');
      declaredMs += a.ms;
    }
    if (!a.found) continue; // țară ratată sau sărită: 0 puncte
    if (a.wrong >= MAX_WRONG) return fail('Răspuns invalid.');
    const t = a.seconds;
    if (typeof t !== 'number' || !Number.isFinite(t) || t < MIN_ANSWER_SECONDS || t > MAX_ANSWER_SECONDS) {
      return fail('Răspuns invalid.');
    }
    // Timpul real pornește mai devreme decât cel pentru puncte, deci nu poate fi mai mic (±10 ms, rotunjire)
    if (a.ms !== undefined && a.ms + 10 < t * 1000) return fail('Răspuns invalid.');
    total += pointsFor(t, a.wrong);
    declaredSeconds += t;
    correct++;
  }
  if (total !== score) return fail('Scorul nu corespunde răspunsurilor.');
  const realSeconds = (nowMs - game.startedAt) / 1000;
  if (realSeconds < answers.length * MIN_SECONDS_PER_QUESTION) return fail('Jocul a fost terminat prea repede.');
  if (Math.max(declaredSeconds, declaredMs / 1000) * CLOCK_TOLERANCE > realSeconds) return fail('Timpii răspunsurilor nu corespund sesiunii.');

  const board = boardKey(game.mode, game.region); // clasamentul în care intră scorul
  const timeMs = totalTimeMs(answers);
  return {
    ok: true,
    entry: { name: n.name, score, correct, total: answers.length, ...(timeMs === undefined ? {} : { timeMs }), region: game.region, board },
  };
}
