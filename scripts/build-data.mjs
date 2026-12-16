// Generează src/data/countries.json: lista țărilor din joc (state suverane),
// cu codurile ISO, numele în română și engleză și regiunea.
// Rulează cu: npm run data
import { writeFileSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { geoArea } from 'd3-geo';
import { pathFor, featureKey, TINY_AREA } from '../src/geo.js';
import { feature } from 'topojson-client';

const require = createRequire(import.meta.url);
const countries = require('i18n-iso-countries');
countries.registerLocale(require('i18n-iso-countries/langs/ro.json'));
countries.registerLocale(require('i18n-iso-countries/langs/en.json'));

const REGIONS = {
  europe:
    'AL AD AT BY BE BA BG HR CY CZ DK EE FI FR DE GR HU IS IE IT XK LV LI LT LU MT MD MC ME NL MK NO PL PT RO RU SM RS SK SI ES SE CH UA GB VA',
  asia:
    'AF AM AZ BH BD BT BN KH CN GE IN ID IR IQ IL JP JO KZ KW KG LA LB MY MV MN MM NP KP OM PK PS PH QA SA SG KR LK SY TW TJ TH TL TR TM AE UZ VN YE',
  africa:
    'DZ AO BJ BW BF BI CV CM CF TD KM CG CD CI DJ EG GQ ER SZ ET GA GM GH GN GW KE LS LR LY MG MW ML MR MU MA MZ NA NE NG RW ST SN SC SL SO ZA SS SD TZ TG TN UG ZM ZW',
  northAmerica: 'AG BS BB BZ CA CR CU DM DO SV GD GT HT HN JM MX NI PA KN LC VC TT US',
  southAmerica: 'AR BO BR CL CO EC GY PY PE SR UY VE',
  oceania: 'AU FJ KI MH FM NR NZ PW PG WS SB TO TV VU',
};

const NAME_OVERRIDES = {
  ro: {
    CG: 'Republica Congo',
    CD: 'Republica Democrată Congo',
    CI: 'Coasta de Fildeș',
    NL: 'Țările de Jos (Olanda)',
    VA: 'Vatican',
    PS: 'Palestina',
    GB: 'Regatul Unit',
    MD: 'Republica Moldova',
    XK: 'Kosovo',
  },
  en: {
    CG: 'Republic of the Congo',
    CD: 'DR Congo',
    PS: 'Palestine',
    VA: 'Vatican City',
    XK: 'Kosovo',
    US: 'United States',
    GB: 'United Kingdom',
    KR: 'South Korea',
    KP: 'North Korea',
    RU: 'Russia',
    IR: 'Iran',
    SY: 'Syria',
    LA: 'Laos',
    VN: 'Vietnam',
    BO: 'Bolivia',
    VE: 'Venezuela',
    TZ: 'Tanzania',
    MD: 'Moldova',
    FM: 'Micronesia',
    TW: 'Taiwan',
    BN: 'Brunei',
    CZ: 'Czechia',
    CN: 'China',
    GM: 'The Gambia',
    MK: 'North Macedonia',
    CI: "Côte d'Ivoire (Ivory Coast)",
    ST: 'São Tomé and Príncipe',
    TR: 'Turkey',
  },
};

// Țări foarte cunoscute: dificultate 1 (valoare normală).
// Restul primesc dificultate după suprafață: cele mari 2, cele mici 3.
const EASY = new Set(
  ('US CA MX BR AR CL CO PE VE CU GB FR DE IT ES PT GR RU UA PL RO MD HU BG SE NO FI IS IE NL BE CH AT CZ TR ' +
    'CN JP IN KR KP ID TH VN PH PK AF IR IQ SA IL MN KZ EG ZA NG KE MA DZ LY ET MG AU NZ').split(' '),
);

const topo = JSON.parse(
  readFileSync(require.resolve('world-atlas/countries-50m.json'), 'utf8'),
);
// Hartă: id numeric -> există în topologie. Kosovo nu are cod numeric ISO.
const geoms = topo.objects.countries.geometries;
const mapKeyFor = (a2) => {
  if (a2 === 'XK') return geoms.find((g) => g.properties.name === 'Kosovo') ? 'name:Kosovo' : null;
  const num = countries.alpha2ToNumeric(a2);
  return geoms.find((g) => g.id === num) ? num : null;
};

const features = feature(topo, topo.objects.countries).features;
const areaOf = (key) => geoArea(featureFor(key));

const featureFor = (key) =>
  features.find((f) => (key.startsWith('name:') ? f.properties.name === key.slice(5) : f.id === key));

const list = [];
const seen = new Set();
for (const [region, codes] of Object.entries(REGIONS)) {
  for (const a2 of codes.split(/\s+/)) {
    if (seen.has(a2)) throw new Error(`Duplicat: ${a2}`);
    seen.add(a2);
    const key = mapKeyFor(a2);
    if (!key) {
      console.warn(`Lipsește de pe hartă (exclus): ${a2}`);
      continue;
    }
    list.push({
      code: a2,
      key,
      region,
      area: areaOf(key),
      ro: NAME_OVERRIDES.ro[a2] ?? countries.getName(a2, 'ro'),
      en: NAME_OVERRIDES.en[a2] ?? countries.getName(a2, 'en'),
    });
  }
}
// Țări prea mici ca să fie nimerite cu click: pe harta continentului lor și pe harta lumii.
// Ele nu intră în joc în modul respectiv.
const regionByKey = new Map(list.map((c) => [c.key, c.region]));
const regionOf = (f) => regionByKey.get(featureKey(f));
const paths = { world: pathFor('world', features, regionOf) };
for (const r of new Set(list.map((c) => c.region))) paths[r] = pathFor(r, features, regionOf);
for (const c of list) {
  const f = featureFor(c.key);
  c.tinyOnContinent = paths[c.region].area(f) < TINY_AREA.continent;
  c.tinyOnWorld = paths.world.area(f) < TINY_AREA.world;
}

// Dificultate: 1 = cunoscută, 2 = mare/medie, 3 = mică (greu de găsit)
const others = list.filter((c) => !EASY.has(c.code)).map((c) => c.area).sort((a, b) => a - b);
const median = others[Math.floor(others.length / 2)];
for (const c of list) {
  c.difficulty = EASY.has(c.code) ? 1 : c.area >= median ? 2 : 3;
  delete c.area;
}
list.sort((a, b) => a.ro.localeCompare(b.ro, 'ro'));
writeFileSync(new URL('../src/data/countries.json', import.meta.url), JSON.stringify(list, null, 1) + '\n');
for (const r of [...Object.keys(paths)]) {
  const out = list.filter((c) => (r === 'world' ? c.tinyOnWorld : c.region === r && c.tinyOnContinent));
  console.log(`Prea mici pentru ${r} (${out.length}): ${out.map((c) => c.ro).join(', ') || '—'}`);
}
console.log(`Dificultate: ${[1, 2, 3].map((d) => `${d}=${list.filter((c) => c.difficulty === d).length}`).join(' ')}`);
console.log(`${list.length} țări scrise în src/data/countries.json (din ${seen.size} state).`);
