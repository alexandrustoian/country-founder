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

// Harta: dimensiunea desenului și pragul sub care o țară e prea mică pentru a fi
// găsită cu click (în px² pe harta neîmărită). Țările sub prag nu intră în joc.
export const MAP_WIDTH = 1000;
export const MAP_HEIGHT = 520;
export const MAP_MARGIN = 8;
export const MIN_COUNTRY_AREA = 22;
