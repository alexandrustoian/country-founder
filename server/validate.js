// Verifică un scor trimis de joc: serverul recalculează punctajul din răspunsuri,
// cu aceeași formulă ca jocul, și îl respinge dacă nu se potrivește.
import { readFileSync } from 'node:fs';
import { MAX_WRONG, pointsFor, NAME_MAX_LENGTH, REGIONS, questionsFor } from '../src/config.js';

const COUNTRIES = JSON.parse(readFileSync(new URL('../src/data/countries.json', import.meta.url), 'utf8'));
const BY_CODE = new Map(COUNTRIES.map((c) => [c.code, c]));
const poolSize = (region) => COUNTRIES.filter((c) => region === 'world' || c.region === region).length;
export const isRegion = (r) => typeof r === 'string' && Object.hasOwn(REGIONS, r);
const MIN_SECONDS = 0.25; // un om nu poate răspunde mai repede de atât
const MAX_SECONDS = 3600;

const fail = (error) => ({ ok: false, error });

export function validateSubmission(body) {
  if (!body || typeof body !== 'object') return fail('Date lipsă.');
  const name = typeof body.name === 'string' ? body.name.replace(/\s+/g, ' ').trim() : '';
  if (!name) return fail('Scrie un nume pentru clasament.');
  if (name.length > NAME_MAX_LENGTH) return fail(`Numele poate avea cel mult ${NAME_MAX_LENGTH} caractere.`);
  if (/[\u0000-\u001f<>]/.test(name)) return fail('Numele conține caractere nepermise.');

  const { answers, score, region } = body;
  if (!isRegion(region)) return fail('Continent necunoscut.');
  if (!Array.isArray(answers) || answers.length !== questionsFor(poolSize(region))) {
    return fail('Sesiunea de joc nu este completă.');
  }
  if (!Number.isInteger(score) || score < 0) return fail('Scor invalid.');

  const seen = new Set();
  let total = 0;
  let correct = 0;
  for (const a of answers) {
    if (!a || typeof a !== 'object') return fail('Răspuns invalid.');
    const country = BY_CODE.get(a.code);
    if (!country || seen.has(a.code)) return fail('Răspuns invalid.');
    if (region !== 'world' && country.region !== region) return fail('Răspuns invalid.');
    const { difficulty } = country;
    seen.add(a.code);
    if (!Number.isInteger(a.wrong) || a.wrong < 0 || a.wrong > MAX_WRONG) return fail('Răspuns invalid.');
    if (a.seconds === null) continue; // țară ratată sau sărită: 0 puncte
    if (typeof a.seconds !== 'number' || a.seconds < MIN_SECONDS || a.seconds > MAX_SECONDS || a.wrong >= MAX_WRONG) {
      return fail('Răspuns invalid.');
    }
    total += pointsFor(a.seconds, difficulty, a.wrong);
    correct++;
  }
  if (total !== score) return fail('Scorul nu corespunde răspunsurilor.');
  return { ok: true, entry: { name, score, correct, total: answers.length, region } };
}
