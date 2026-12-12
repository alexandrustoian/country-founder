// Setările jocului: lungimea unei sesiuni și formula de punctaj.
// Fișierul e folosit și de server, ca să verifice scorurile trimise.

// Câte țări are o sesiune, dacă regiunea nu spune altfel (vezi `questions` în REGIONS)
export const QUESTIONS_PER_GAME = 20;
export const MAX_WRONG = 3;

// Fiecare țară valorează puncte după dificultate:
// 1 = foarte cunoscută, 2 = mai puțin cunoscută, 3 = mică / greu de găsit.
export const DIFFICULTY = {
  1: { points: 1000, label: 'Ușor' },
  2: { points: 1500, label: 'Mediu' },
  3: { points: 2000, label: 'Greu' },
};

// Bonus de viteză: până la 500 de puncte, care scad continuu (la fiecare sutime de
// secundă) până la 0 la 15 secunde. Așa, două scoruri ies foarte rar egale.
export const SPEED_BONUS = 500;
export const SPEED_SECONDS = 15;

export function speedBonus(seconds) {
  if (!Number.isFinite(seconds)) return 0;
  return Math.round(SPEED_BONUS * Math.max(0, 1 - seconds / SPEED_SECONDS));
}

// Punctajul unei țări găsite: valoarea ei + bonusul de viteză, totul înjumătățit
// la fiecare greșeală. `seconds` e timpul până la răspunsul corect, la sutimi.
export function pointsFor(difficulty, wrong = 0, seconds = Infinity) {
  const base = DIFFICULTY[difficulty]?.points ?? DIFFICULTY[1].points;
  return Math.round((base + speedBonus(seconds)) / 2 ** wrong);
}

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

// Țările care se joacă într-o regiune: cele din regiune care nu sunt prea mici pe harta ei
export const poolFor = (countries, regionId) =>
  countries.filter((c) =>
    regionId === 'world' ? !c.tinyOnWorld : c.region === regionId && !c.tinyOnContinent,
  );

// Numărul de întrebări pentru o regiune (niciodată mai multe decât țările din joc)
export const questionsFor = (regionId, poolSize) =>
  Math.min(REGIONS[regionId]?.questions ?? QUESTIONS_PER_GAME, poolSize);
