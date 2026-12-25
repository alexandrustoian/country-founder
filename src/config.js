// Setările jocului: lungimea unei sesiuni și formula de punctaj.
// Fișierul e folosit și de server, ca să verifice scorurile trimise.
import { CAPITALS, OTHER_CAPITALS } from './capitals.js';

// Câte țări are o sesiune, dacă regiunea nu spune altfel (vezi `questions` în REGIONS)
export const QUESTIONS_PER_GAME = 20;
export const MAX_WRONG = 3;

// Punctajul: toate țările valorează la fel. Contează doar timpul și greșelile.
//  - maximum 1.000 de puncte pe țară, care scad liniar (la fiecare sutime de secundă)
//    până la 100 de puncte la 15 secunde; după aceea rămân 100;
//  - fiecare greșeală scade 1/3 din puncte: după 1 greșeală rămân 2/3, după 2 rămâne 1/3,
//    iar după 3 greșeli țara e arătată și valorează 0.
export const MAX_POINTS = 1000;
export const MIN_POINTS = 100;
export const SLOW_SECONDS = 15;

export function pointsFor(seconds, wrong = 0) {
  if (wrong >= MAX_WRONG) return 0;
  const t = Number.isFinite(seconds) ? Math.max(0, seconds) : SLOW_SECONDS;
  const byTime = MIN_POINTS + (MAX_POINTS - MIN_POINTS) * Math.max(0, 1 - t / SLOW_SECONDS);
  return Math.round(byTime * (1 - wrong / MAX_WRONG));
}

// Departajarea la puncte egale: timpul real de joc, în miimi de secundă. La fiecare țară se
// măsoară (`ms`) de când apare întrebarea pe ecran, deci și în timpul animației, când
// cronometrul pentru puncte încă stă pe 0. Pauza ferestrei de greșeală nu se pune.
// Întoarce undefined dacă lipsește vreun timp (jocuri vechi).
export const totalTimeMs = (answers) =>
  answers.every((a) => Number.isInteger(a.ms)) ? answers.reduce((s, a) => s + a.ms, 0) : undefined;

// Ordinea în clasament: punctele, apoi timpul real, apoi cine a salvat primul.
// Scorurile vechi, fără timp salvat, stau sub cele cu timp la puncte egale.
const timeOf = (row) => (Number.isFinite(row.timeMs) ? row.timeMs : Number.MAX_SAFE_INTEGER);
export const compareScores = (a, b) =>
  b.score - a.score || timeOf(a) - timeOf(b) || String(a.date).localeCompare(String(b.date));

export const NAME_MAX_LENGTH = 20;

// Continentele (regiunile) din care se poate juca. `center` = centrul hărții
// [longitudine, latitudine]; `bbox` = zona afișată [vest, sud, est, nord], dacă
// nu vrem să încadrăm toate țările regiunii (ex. Rusia întreagă în Europa);
// `questions` = câte țări are o sesiune (implicit QUESTIONS_PER_GAME).
export const REGIONS = {
  europe: { label: 'Europa', center: [15, 52], bbox: [-24, 34, 45, 71] },
  asia: { label: 'Asia', center: [88, 28] },
  africa: { label: 'Africa', center: [17, 2] },
  northAmerica: { label: 'America de Nord', center: [-98, 42], bbox: [-168, 7, -52, 72], questions: 15 },
  southAmerica: { label: 'America de Sud', center: [-62, -20], questions: 10 },
  oceania: { label: 'Oceania', center: [160, -14], questions: 5 },
  world: { label: 'Toată lumea' },
};
export const DEFAULT_REGION = 'europe';

// Modurile de joc: întrebarea e numele țării, numele capitalei ei sau o întrebare de cultură generală
export const MODES = {
  countries: { label: 'Numele țării' },
  capitals: { label: 'Capitală' },
  trivia: { label: 'Trivia' },
};
export const DEFAULT_MODE = 'countries';
export const isMode = (m) => typeof m === 'string' && Object.hasOwn(MODES, m);
// Capitala unei țări (și a celor scoase din întrebări, pentru mesaje)
export const capitalOf = (code) => CAPITALS[code] ?? OTHER_CAPITALS[code];

// Fiecare mod are clasamentul lui. Cheia clasamentului e continentul (ex. „europe”) la
// modul „Țara” și „capitale:europe” la modul „Capitală”.
// La modul „Trivia”: „trivia:europe”.
const BOARD_PREFIX = { capitals: 'capitale', trivia: 'trivia' };
const BOARD_SUFFIX = { capitals: ' · capitale', trivia: ' · trivia' };
export const boardKey = (mode, region) => (BOARD_PREFIX[mode] ? `${BOARD_PREFIX[mode]}:${region}` : region);
export const BOARDS = Object.fromEntries(
  Object.keys(MODES).flatMap((mode) =>
    Object.entries(REGIONS).map(([region, r]) => [
      boardKey(mode, region),
      { mode, region, label: `${r.label}${BOARD_SUFFIX[mode] ?? ''}` },
    ]),
  ),
);

// Țări scoase din toate jocurile, deși trec de pragul de mărime: sunt prea greu de nimerit cu click.
export const EXCLUDED = new Set(['CY']); // Cipru

// Țările care se joacă într-o regiune: cele din regiune care nu sunt prea mici pe harta ei
// și nu sunt în lista EXCLUDED.
// La modul „Capitală” rămân doar țările care au capitala trecută în src/capitals.js,
// iar la modul „Trivia” doar cele care au întrebări în public/trivia.json (`triviaCodes`:
// codurile țărilor din fișier; serverul le citește la pornire, jocul când începe un joc Trivia).
export const poolFor = (countries, regionId, mode = DEFAULT_MODE, triviaCodes = new Set()) =>
  countries.filter(
    (c) =>
      !EXCLUDED.has(c.code) &&
      (regionId === 'world' ? !c.tinyOnWorld : c.region === regionId && !c.tinyOnContinent) &&
      (mode !== 'capitals' || Boolean(CAPITALS[c.code])) &&
      (mode !== 'trivia' || triviaCodes.has(c.code)),
  );

// Numărul de întrebări pentru o regiune (niciodată mai multe decât țările din joc)
export const questionsFor = (regionId, poolSize) =>
  Math.min(REGIONS[regionId]?.questions ?? QUESTIONS_PER_GAME, poolSize);
