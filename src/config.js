// Setările jocului: lungimea unei sesiuni și formula de punctaj.
// Fișierul e folosit și de server, ca să verifice scorurile trimise.

export const QUESTIONS_PER_GAME = 30;
export const MAX_WRONG = 3;

// Dificultatea țării (din src/data/countries.json) înmulțește punctele:
// 1 = foarte cunoscută, 2 = mai puțin cunoscută, 3 = mică / greu de găsit.
export const DIFFICULTY = {
  1: { multiplier: 1, label: 'Ușor' },
  2: { multiplier: 1.5, label: 'Mediu' },
  3: { multiplier: 2, label: 'Greu' },
};

// Puncte de bază după timp: 1000 în primele 1,5 s, apoi scade liniar până la 100 la 15 s.
export const FULL_POINTS = 1000;
export const MIN_POINTS = 100;
export const GRACE_SECONDS = 1.5;
export const SLOW_SECONDS = 15;

// Punctajul unui răspuns corect: timp × dificultate, înjumătățit la fiecare greșeală.
export function pointsFor(seconds, difficulty = 1, wrong = 0) {
  const span = SLOW_SECONDS - GRACE_SECONDS;
  const f = Math.max(0, Math.min(1, 1 - (seconds - GRACE_SECONDS) / span));
  const base = MIN_POINTS + (FULL_POINTS - MIN_POINTS) * f;
  const mult = DIFFICULTY[difficulty]?.multiplier ?? 1;
  return Math.round((base * mult) / 2 ** wrong);
}

// Scorul maxim teoretic al unei sesiuni (toate țările grele, răspuns instant).
export const MAX_SCORE = QUESTIONS_PER_GAME * FULL_POINTS * DIFFICULTY[3].multiplier;

export const NAME_MAX_LENGTH = 20;


// Continentele (regiunile) din care se poate juca. `center` = centrul hărții
// [longitudine, latitudine]; `bbox` = zona afișată [vest, sud, est, nord], dacă
// nu vrem să încadrăm toate țările regiunii (ex. Rusia întreagă în Europa).
export const REGIONS = {
  europe: { label: 'Europa', center: [15, 52], bbox: [-24, 34, 45, 71] },
  asia: { label: 'Asia', center: [88, 28] },
  africa: { label: 'Africa', center: [17, 2] },
  northAmerica: { label: 'America de Nord', center: [-98, 42], bbox: [-168, 7, -52, 72] },
  southAmerica: { label: 'America de Sud', center: [-62, -20] },
  oceania: { label: 'Oceania', center: [160, -14] },
  world: { label: 'Toată lumea' },
};
export const DEFAULT_REGION = 'europe';

// Țările care se joacă într-o regiune: cele din regiune care nu sunt prea mici pe harta ei
export const poolFor = (countries, regionId) =>
  countries.filter((c) =>
    regionId === 'world' ? !c.tinyOnWorld : c.region === regionId && !c.tinyOnContinent,
  );

// Numărul de întrebări pentru o regiune: 30 sau toate țările, dacă sunt mai puține.
export const questionsFor = (poolSize) => Math.min(QUESTIONS_PER_GAME, poolSize);
