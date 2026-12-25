// Fișier generat din worker/src/index.js cu: npm run build:worker. Acesta e codul de lipit în Cloudflare.

// src/capitals.js
var CAPITALS = {
  AE: "Abu Dhabi",
  AF: "Kabul",
  AG: "Saint John's",
  AL: "Tirana",
  AM: "Erevan",
  AO: "Luanda",
  AR: "Buenos Aires",
  AT: "Viena",
  AU: "Canberra",
  AZ: "Baku",
  BA: "Sarajevo",
  BB: "Bridgetown",
  BD: "Dhaka",
  BE: "Bruxelles",
  BF: "Ouagadougou",
  BG: "Sofia",
  BH: "Manama",
  BI: "Gitega",
  BJ: "Porto-Novo",
  BN: "Bandar Seri Begawan",
  BO: "La Paz",
  BS: "Nassau",
  BT: "Thimphu",
  BW: "Gaborone",
  BY: "Minsk",
  BZ: "Belmopan",
  CA: "Ottawa",
  CD: "Kinshasa",
  CF: "Bangui",
  CG: "Brazzaville",
  CH: "Berna",
  CI: "Yamoussoukro",
  CL: "Santiago",
  CM: "Yaound\xE9",
  CN: "Beijing",
  CO: "Bogot\xE1",
  CR: "San Jos\xE9",
  CU: "Havana",
  CV: "Praia",
  CY: "Nicosia",
  CZ: "Praga",
  DE: "Berlin",
  DK: "Copenhaga",
  DM: "Roseau",
  DO: "Santo Domingo",
  EC: "Quito",
  EE: "Tallinn",
  EG: "Cairo",
  ER: "Asmara",
  ES: "Madrid",
  ET: "Addis Abeba",
  FI: "Helsinki",
  FJ: "Suva",
  FM: "Palikir",
  FR: "Paris",
  GA: "Libreville",
  GB: "Londra",
  GD: "Saint George's",
  GE: "Tbilisi",
  GH: "Accra",
  GM: "Banjul",
  GN: "Conakry",
  GQ: "Malabo",
  GR: "Atena",
  GY: "Georgetown",
  HN: "Tegucigalpa",
  HR: "Zagreb",
  HT: "Port-au-Prince",
  HU: "Budapesta",
  ID: "Jakarta",
  IE: "Dublin",
  IL: "Ierusalim",
  IN: "New Delhi",
  IQ: "Bagdad",
  IR: "Teheran",
  IS: "Reykjav\xEDk",
  IT: "Roma",
  JM: "Kingston",
  JO: "Amman",
  JP: "Tokyo",
  KE: "Nairobi",
  KG: "Bi\u0219kek",
  KH: "Phnom Penh",
  KI: "Tarawa",
  KM: "Moroni",
  KN: "Basseterre",
  KP: "Phenian",
  KR: "Seul",
  KZ: "Astana",
  LA: "Vientiane",
  LB: "Beirut",
  LC: "Castries",
  LI: "Vaduz",
  LK: "Colombo",
  LR: "Monrovia",
  LS: "Maseru",
  LT: "Vilnius",
  LV: "Riga",
  LY: "Tripoli",
  MA: "Rabat",
  MD: "Chi\u0219in\u0103u",
  ME: "Podgori\u021Ba",
  MG: "Antananarivo",
  MH: "Majuro",
  MK: "Skopje",
  ML: "Bamako",
  MM: "Naypyidaw",
  MN: "Ulan Bator",
  MR: "Nouakchott",
  MT: "Valletta",
  MU: "Port Louis",
  MV: "Mal\xE9",
  MW: "Lilongwe",
  MY: "Kuala Lumpur",
  MZ: "Maputo",
  NA: "Windhoek",
  NE: "Niamey",
  NG: "Abuja",
  NI: "Managua",
  NL: "Amsterdam",
  NO: "Oslo",
  NP: "Kathmandu",
  NR: "Yaren",
  NZ: "Wellington",
  OM: "Muscat",
  PE: "Lima",
  PG: "Port Moresby",
  PH: "Manila",
  PK: "Islamabad",
  PL: "Var\u0219ovia",
  PT: "Lisabona",
  PW: "Ngerulmud",
  PY: "Asunci\xF3n",
  QA: "Doha",
  RO: "Bucure\u0219ti",
  RS: "Belgrad",
  RU: "Moscova",
  RW: "Kigali",
  SA: "Riad",
  SB: "Honiara",
  SC: "Victoria",
  SD: "Khartoum",
  SE: "Stockholm",
  SI: "Ljubljana",
  SK: "Bratislava",
  SL: "Freetown",
  SN: "Dakar",
  SO: "Mogadiscio",
  SR: "Paramaribo",
  SS: "Juba",
  SY: "Damasc",
  SZ: "Mbabane",
  TD: "N'Djamena",
  TG: "Lom\xE9",
  TH: "Bangkok",
  TJ: "Du\u0219anbe",
  TL: "Dili",
  TM: "A\u0219gabat",
  TO: "Nuku'alofa",
  TR: "Ankara",
  TT: "Port of Spain",
  TW: "Taipei",
  TZ: "Dodoma",
  UA: "Kiev",
  UG: "Kampala",
  US: "Washington",
  UY: "Montevideo",
  UZ: "Ta\u0219kent",
  VC: "Kingstown",
  VE: "Caracas",
  VN: "Hanoi",
  VU: "Port Vila",
  WS: "Apia",
  XK: "Pri\u0219tina",
  YE: "Sanaa",
  ZA: "Pretoria",
  ZM: "Lusaka",
  ZW: "Harare"
};

// src/config.js
var QUESTIONS_PER_GAME = 20, MAX_WRONG = 3, MAX_POINTS = 1e3, MIN_POINTS = 100, SLOW_SECONDS = 15;
function pointsFor(seconds, wrong = 0) {
  if (wrong >= MAX_WRONG) return 0;
  let t = Number.isFinite(seconds) ? Math.max(0, seconds) : SLOW_SECONDS, byTime = MIN_POINTS + (MAX_POINTS - MIN_POINTS) * Math.max(0, 1 - t / SLOW_SECONDS);
  return Math.round(byTime * (1 - wrong / MAX_WRONG));
}
var totalTimeMs = (answers) => answers.every((a) => Number.isInteger(a.ms)) ? answers.reduce((s, a) => s + a.ms, 0) : void 0, timeOf = (row) => Number.isFinite(row.timeMs) ? row.timeMs : Number.MAX_SAFE_INTEGER, compareScores = (a, b) => b.score - a.score || timeOf(a) - timeOf(b) || String(a.date).localeCompare(String(b.date)), NAME_MAX_LENGTH = 20, REGIONS = {
  europe: { label: "Europa", center: [15, 52], bbox: [-24, 34, 45, 71] },
  asia: { label: "Asia", center: [88, 28] },
  africa: { label: "Africa", center: [17, 2] },
  northAmerica: { label: "America de Nord", center: [-98, 42], bbox: [-168, 7, -52, 72], questions: 15 },
  southAmerica: { label: "America de Sud", center: [-62, -20], questions: 10 },
  oceania: { label: "Oceania", center: [160, -14], questions: 5 },
  world: { label: "Toat\u0103 lumea" }
};
var MODES = {
  countries: { label: "Numele \u021B\u0103rii" },
  capitals: { label: "Capital\u0103" },
  trivia: { label: "Trivia" }
}, DEFAULT_MODE = "countries", isMode = (m) => typeof m == "string" && Object.hasOwn(MODES, m);
var BOARD_PREFIX = { capitals: "capitale", trivia: "trivia" }, BOARD_SUFFIX = { capitals: " \xB7 capitale", trivia: " \xB7 trivia" }, boardKey = (mode, region) => BOARD_PREFIX[mode] ? `${BOARD_PREFIX[mode]}:${region}` : region, BOARDS = Object.fromEntries(
  Object.keys(MODES).flatMap(
    (mode) => Object.entries(REGIONS).map(([region, r]) => [
      boardKey(mode, region),
      { mode, region, label: `${r.label}${BOARD_SUFFIX[mode] ?? ""}` }
    ])
  )
), EXCLUDED = /* @__PURE__ */ new Set(["CY"]), poolFor = (countries, regionId, mode = DEFAULT_MODE, triviaCodes = /* @__PURE__ */ new Set()) => countries.filter(
  (c) => !EXCLUDED.has(c.code) && (regionId === "world" ? !c.tinyOnWorld : c.region === regionId && !c.tinyOnContinent) && (mode !== "capitals" || !!CAPITALS[c.code]) && (mode !== "trivia" || triviaCodes.has(c.code))
), questionsFor = (regionId, poolSize) => Math.min(REGIONS[regionId]?.questions ?? QUESTIONS_PER_GAME, poolSize);

// src/data/countries.json
var countries_default = [
  {
    code: "AF",
    key: "004",
    region: "asia",
    ro: "Afganistan",
    en: "Afghanistan",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "ZA",
    key: "710",
    region: "africa",
    ro: "Africa de Sud",
    en: "South Africa",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "AL",
    key: "008",
    region: "europe",
    ro: "Albania",
    en: "Albania",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 3
  },
  {
    code: "DZ",
    key: "012",
    region: "africa",
    ro: "Algeria",
    en: "Algeria",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "AD",
    key: "020",
    region: "europe",
    ro: "Andorra",
    en: "Andorra",
    tinyOnContinent: !0,
    tinyOnWorld: !0,
    difficulty: 3
  },
  {
    code: "AO",
    key: "024",
    region: "africa",
    ro: "Angola",
    en: "Angola",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "AG",
    key: "028",
    region: "northAmerica",
    ro: "Antigua \u0219i Barbuda",
    en: "Antigua and Barbuda",
    tinyOnContinent: !0,
    tinyOnWorld: !0,
    difficulty: 3
  },
  {
    code: "SA",
    key: "682",
    region: "asia",
    ro: "Arabia Saudit\u0103",
    en: "Saudi Arabia",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "AR",
    key: "032",
    region: "southAmerica",
    ro: "Argentina",
    en: "Argentina",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "AM",
    key: "051",
    region: "asia",
    ro: "Armenia",
    en: "Armenia",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 3
  },
  {
    code: "AU",
    key: "036",
    region: "oceania",
    ro: "Australia",
    en: "Australia",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "AT",
    key: "040",
    region: "europe",
    ro: "Austria",
    en: "Austria",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "AZ",
    key: "031",
    region: "asia",
    ro: "Azerbaidjan",
    en: "Azerbaijan",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "BS",
    key: "044",
    region: "northAmerica",
    ro: "Bahamas",
    en: "Bahamas",
    tinyOnContinent: !1,
    tinyOnWorld: !0,
    difficulty: 3
  },
  {
    code: "BH",
    key: "048",
    region: "asia",
    ro: "Bahrain",
    en: "Bahrain",
    tinyOnContinent: !0,
    tinyOnWorld: !0,
    difficulty: 3
  },
  {
    code: "BD",
    key: "050",
    region: "asia",
    ro: "Bangladesh",
    en: "Bangladesh",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "BB",
    key: "052",
    region: "northAmerica",
    ro: "Barbados",
    en: "Barbados",
    tinyOnContinent: !0,
    tinyOnWorld: !0,
    difficulty: 3
  },
  {
    code: "BY",
    key: "112",
    region: "europe",
    ro: "Belarus",
    en: "Belarus",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "BE",
    key: "056",
    region: "europe",
    ro: "Belgia",
    en: "Belgium",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "BZ",
    key: "084",
    region: "northAmerica",
    ro: "Belize",
    en: "Belize",
    tinyOnContinent: !1,
    tinyOnWorld: !0,
    difficulty: 3
  },
  {
    code: "BJ",
    key: "204",
    region: "africa",
    ro: "Benin",
    en: "Benin",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "BT",
    key: "064",
    region: "asia",
    ro: "Bhutan",
    en: "Bhutan",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 3
  },
  {
    code: "BO",
    key: "068",
    region: "southAmerica",
    ro: "Bolivia",
    en: "Bolivia",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "BA",
    key: "070",
    region: "europe",
    ro: "Bosnia \u0219i Her\u021Begovina",
    en: "Bosnia and Herzegovina",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "BW",
    key: "072",
    region: "africa",
    ro: "Botswana",
    en: "Botswana",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "BR",
    key: "076",
    region: "southAmerica",
    ro: "Brazilia",
    en: "Brazil",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "BN",
    key: "096",
    region: "asia",
    ro: "Brunei",
    en: "Brunei",
    tinyOnContinent: !0,
    tinyOnWorld: !0,
    difficulty: 3
  },
  {
    code: "BG",
    key: "100",
    region: "europe",
    ro: "Bulgaria",
    en: "Bulgaria",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "BF",
    key: "854",
    region: "africa",
    ro: "Burkina Faso",
    en: "Burkina Faso",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "BI",
    key: "108",
    region: "africa",
    ro: "Burundi",
    en: "Burundi",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 3
  },
  {
    code: "KH",
    key: "116",
    region: "asia",
    ro: "Cambodgia",
    en: "Cambodia",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "CM",
    key: "120",
    region: "africa",
    ro: "Camerun",
    en: "Cameroon",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "CA",
    key: "124",
    region: "northAmerica",
    ro: "Canada",
    en: "Canada",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "CV",
    key: "132",
    region: "africa",
    ro: "Capul Verde",
    en: "Cape Verde",
    tinyOnContinent: !0,
    tinyOnWorld: !0,
    difficulty: 3
  },
  {
    code: "CZ",
    key: "203",
    region: "europe",
    ro: "Cehia",
    en: "Czechia",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "CL",
    key: "152",
    region: "southAmerica",
    ro: "Chile",
    en: "Chile",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "CN",
    key: "156",
    region: "asia",
    ro: "China",
    en: "China",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "TD",
    key: "148",
    region: "africa",
    ro: "Ciad",
    en: "Chad",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "CY",
    key: "196",
    region: "europe",
    ro: "Cipru",
    en: "Cyprus",
    tinyOnContinent: !1,
    tinyOnWorld: !0,
    difficulty: 3
  },
  {
    code: "CI",
    key: "384",
    region: "africa",
    ro: "Coasta de Filde\u0219",
    en: "C\xF4te d'Ivoire (Ivory Coast)",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "CO",
    key: "170",
    region: "southAmerica",
    ro: "Columbia",
    en: "Colombia",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "KM",
    key: "174",
    region: "africa",
    ro: "Comore",
    en: "Comoros",
    tinyOnContinent: !0,
    tinyOnWorld: !0,
    difficulty: 3
  },
  {
    code: "KP",
    key: "408",
    region: "asia",
    ro: "Coreea de Nord",
    en: "North Korea",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "KR",
    key: "410",
    region: "asia",
    ro: "Coreea de Sud",
    en: "South Korea",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "CR",
    key: "188",
    region: "northAmerica",
    ro: "Costa Rica",
    en: "Costa Rica",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 3
  },
  {
    code: "HR",
    key: "191",
    region: "europe",
    ro: "Croa\u021Bia",
    en: "Croatia",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "CU",
    key: "192",
    region: "northAmerica",
    ro: "Cuba",
    en: "Cuba",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "DK",
    key: "208",
    region: "europe",
    ro: "Danemarca",
    en: "Denmark",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 3
  },
  {
    code: "DJ",
    key: "262",
    region: "africa",
    ro: "Djibouti",
    en: "Djibouti",
    tinyOnContinent: !1,
    tinyOnWorld: !0,
    difficulty: 3
  },
  {
    code: "DM",
    key: "212",
    region: "northAmerica",
    ro: "Dominica",
    en: "Dominica",
    tinyOnContinent: !0,
    tinyOnWorld: !0,
    difficulty: 3
  },
  {
    code: "EC",
    key: "218",
    region: "southAmerica",
    ro: "Ecuador",
    en: "Ecuador",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "EG",
    key: "818",
    region: "africa",
    ro: "Egipt",
    en: "Egypt",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "SV",
    key: "222",
    region: "northAmerica",
    ro: "El Salvador",
    en: "El Salvador",
    tinyOnContinent: !1,
    tinyOnWorld: !0,
    difficulty: 3
  },
  {
    code: "CH",
    key: "756",
    region: "europe",
    ro: "Elve\u021Bia",
    en: "Switzerland",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "AE",
    key: "784",
    region: "asia",
    ro: "Emiratele Arabe Unite",
    en: "United Arab Emirates",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "ER",
    key: "232",
    region: "africa",
    ro: "Eritreea",
    en: "Eritrea",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "EE",
    key: "233",
    region: "europe",
    ro: "Estonia",
    en: "Estonia",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 3
  },
  {
    code: "SZ",
    key: "748",
    region: "africa",
    ro: "Eswatini",
    en: "Eswatini",
    tinyOnContinent: !1,
    tinyOnWorld: !0,
    difficulty: 3
  },
  {
    code: "ET",
    key: "231",
    region: "africa",
    ro: "Etiopia",
    en: "Ethiopia",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "FJ",
    key: "242",
    region: "oceania",
    ro: "Fiji",
    en: "Fiji",
    tinyOnContinent: !1,
    tinyOnWorld: !0,
    difficulty: 3
  },
  {
    code: "PH",
    key: "608",
    region: "asia",
    ro: "Filipine",
    en: "Philippines",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "FI",
    key: "246",
    region: "europe",
    ro: "Finlanda",
    en: "Finland",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "FR",
    key: "250",
    region: "europe",
    ro: "Fran\u021Ba",
    en: "France",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "GA",
    key: "266",
    region: "africa",
    ro: "Gabon",
    en: "Gabon",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "GM",
    key: "270",
    region: "africa",
    ro: "Gambia",
    en: "The Gambia",
    tinyOnContinent: !0,
    tinyOnWorld: !0,
    difficulty: 3
  },
  {
    code: "GE",
    key: "268",
    region: "asia",
    ro: "Georgia",
    en: "Georgia",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "DE",
    key: "276",
    region: "europe",
    ro: "Germania",
    en: "Germany",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "GH",
    key: "288",
    region: "africa",
    ro: "Ghana",
    en: "Ghana",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "GR",
    key: "300",
    region: "europe",
    ro: "Grecia",
    en: "Greece",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "GD",
    key: "308",
    region: "northAmerica",
    ro: "Grenada",
    en: "Grenada",
    tinyOnContinent: !0,
    tinyOnWorld: !0,
    difficulty: 3
  },
  {
    code: "GT",
    key: "320",
    region: "northAmerica",
    ro: "Guatemala",
    en: "Guatemala",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "GN",
    key: "324",
    region: "africa",
    ro: "Guineea",
    en: "Guinea",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "GQ",
    key: "226",
    region: "africa",
    ro: "Guineea Ecuatorial\u0103",
    en: "Equatorial Guinea",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 3
  },
  {
    code: "GW",
    key: "624",
    region: "africa",
    ro: "Guineea-Bissau",
    en: "Guinea-Bissau",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 3
  },
  {
    code: "GY",
    key: "328",
    region: "southAmerica",
    ro: "Guyana",
    en: "Guyana",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "HT",
    key: "332",
    region: "northAmerica",
    ro: "Haiti",
    en: "Haiti",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 3
  },
  {
    code: "HN",
    key: "340",
    region: "northAmerica",
    ro: "Honduras",
    en: "Honduras",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "IN",
    key: "356",
    region: "asia",
    ro: "India",
    en: "India",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "ID",
    key: "360",
    region: "asia",
    ro: "Indonezia",
    en: "Indonesia",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "MH",
    key: "584",
    region: "oceania",
    ro: "Insulele Marshall",
    en: "Marshall Islands",
    tinyOnContinent: !0,
    tinyOnWorld: !0,
    difficulty: 3
  },
  {
    code: "SB",
    key: "090",
    region: "oceania",
    ro: "Insulele Solomon",
    en: "Solomon Islands",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 3
  },
  {
    code: "JO",
    key: "400",
    region: "asia",
    ro: "Iordania",
    en: "Jordan",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "IQ",
    key: "368",
    region: "asia",
    ro: "Irak",
    en: "Iraq",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "IR",
    key: "364",
    region: "asia",
    ro: "Iran",
    en: "Iran",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "IE",
    key: "372",
    region: "europe",
    ro: "Irlanda",
    en: "Ireland",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "IS",
    key: "352",
    region: "europe",
    ro: "Islanda",
    en: "Iceland",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "IL",
    key: "376",
    region: "asia",
    ro: "Israel",
    en: "Israel",
    tinyOnContinent: !1,
    tinyOnWorld: !0,
    difficulty: 1
  },
  {
    code: "IT",
    key: "380",
    region: "europe",
    ro: "Italia",
    en: "Italy",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "JM",
    key: "388",
    region: "northAmerica",
    ro: "Jamaica",
    en: "Jamaica",
    tinyOnContinent: !1,
    tinyOnWorld: !0,
    difficulty: 3
  },
  {
    code: "JP",
    key: "392",
    region: "asia",
    ro: "Japonia",
    en: "Japan",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "KZ",
    key: "398",
    region: "asia",
    ro: "Kazahstan",
    en: "Kazakhstan",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "KG",
    key: "417",
    region: "asia",
    ro: "K\xE2rg\xE2zstan",
    en: "Kyrgyzstan",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "KE",
    key: "404",
    region: "africa",
    ro: "Kenya",
    en: "Kenya",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "KI",
    key: "296",
    region: "oceania",
    ro: "Kiribati",
    en: "Kiribati",
    tinyOnContinent: !0,
    tinyOnWorld: !0,
    difficulty: 3
  },
  {
    code: "XK",
    key: "name:Kosovo",
    region: "europe",
    ro: "Kosovo",
    en: "Kosovo",
    tinyOnContinent: !1,
    tinyOnWorld: !0,
    difficulty: 3
  },
  {
    code: "KW",
    key: "414",
    region: "asia",
    ro: "Kuweit",
    en: "Kuwait",
    tinyOnContinent: !1,
    tinyOnWorld: !0,
    difficulty: 3
  },
  {
    code: "LA",
    key: "418",
    region: "asia",
    ro: "Laos",
    en: "Laos",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "LS",
    key: "426",
    region: "africa",
    ro: "Lesotho",
    en: "Lesotho",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 3
  },
  {
    code: "LV",
    key: "428",
    region: "europe",
    ro: "Letonia",
    en: "Latvia",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "LB",
    key: "422",
    region: "asia",
    ro: "Liban",
    en: "Lebanon",
    tinyOnContinent: !1,
    tinyOnWorld: !0,
    difficulty: 3
  },
  {
    code: "LR",
    key: "430",
    region: "africa",
    ro: "Liberia",
    en: "Liberia",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "LY",
    key: "434",
    region: "africa",
    ro: "Libia",
    en: "Libya",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "LI",
    key: "438",
    region: "europe",
    ro: "Liechtenstein",
    en: "Liechtenstein",
    tinyOnContinent: !0,
    tinyOnWorld: !0,
    difficulty: 3
  },
  {
    code: "LT",
    key: "440",
    region: "europe",
    ro: "Lituania",
    en: "Lithuania",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "LU",
    key: "442",
    region: "europe",
    ro: "Luxemburg",
    en: "Luxembourg",
    tinyOnContinent: !0,
    tinyOnWorld: !0,
    difficulty: 3
  },
  {
    code: "MK",
    key: "807",
    region: "europe",
    ro: "Macedonia de Nord",
    en: "North Macedonia",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 3
  },
  {
    code: "MG",
    key: "450",
    region: "africa",
    ro: "Madagascar",
    en: "Madagascar",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "MW",
    key: "454",
    region: "africa",
    ro: "Malawi",
    en: "Malawi",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "MY",
    key: "458",
    region: "asia",
    ro: "Malaysia",
    en: "Malaysia",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "MV",
    key: "462",
    region: "asia",
    ro: "Maldive",
    en: "Maldives",
    tinyOnContinent: !0,
    tinyOnWorld: !0,
    difficulty: 3
  },
  {
    code: "ML",
    key: "466",
    region: "africa",
    ro: "Mali",
    en: "Mali",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "MT",
    key: "470",
    region: "europe",
    ro: "Malta",
    en: "Malta",
    tinyOnContinent: !0,
    tinyOnWorld: !0,
    difficulty: 3
  },
  {
    code: "MA",
    key: "504",
    region: "africa",
    ro: "Maroc",
    en: "Morocco",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "MR",
    key: "478",
    region: "africa",
    ro: "Mauritania",
    en: "Mauritania",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "MU",
    key: "480",
    region: "africa",
    ro: "Mauritius",
    en: "Mauritius",
    tinyOnContinent: !0,
    tinyOnWorld: !0,
    difficulty: 3
  },
  {
    code: "MX",
    key: "484",
    region: "northAmerica",
    ro: "Mexic",
    en: "Mexico",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "FM",
    key: "583",
    region: "oceania",
    ro: "Micronezia",
    en: "Micronesia",
    tinyOnContinent: !0,
    tinyOnWorld: !0,
    difficulty: 3
  },
  {
    code: "MC",
    key: "492",
    region: "europe",
    ro: "Monaco",
    en: "Monaco",
    tinyOnContinent: !0,
    tinyOnWorld: !0,
    difficulty: 3
  },
  {
    code: "MN",
    key: "496",
    region: "asia",
    ro: "Mongolia",
    en: "Mongolia",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "MZ",
    key: "508",
    region: "africa",
    ro: "Mozambic",
    en: "Mozambique",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "ME",
    key: "499",
    region: "europe",
    ro: "Muntenegru",
    en: "Montenegro",
    tinyOnContinent: !1,
    tinyOnWorld: !0,
    difficulty: 3
  },
  {
    code: "MM",
    key: "104",
    region: "asia",
    ro: "Myanmar",
    en: "Myanmar",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "NA",
    key: "516",
    region: "africa",
    ro: "Namibia",
    en: "Namibia",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "NR",
    key: "520",
    region: "oceania",
    ro: "Nauru",
    en: "Nauru",
    tinyOnContinent: !0,
    tinyOnWorld: !0,
    difficulty: 3
  },
  {
    code: "NP",
    key: "524",
    region: "asia",
    ro: "Nepal",
    en: "Nepal",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "NI",
    key: "558",
    region: "northAmerica",
    ro: "Nicaragua",
    en: "Nicaragua",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "NE",
    key: "562",
    region: "africa",
    ro: "Niger",
    en: "Niger",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "NG",
    key: "566",
    region: "africa",
    ro: "Nigeria",
    en: "Nigeria",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "NO",
    key: "578",
    region: "europe",
    ro: "Norvegia",
    en: "Norway",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "NZ",
    key: "554",
    region: "oceania",
    ro: "Noua Zeeland\u0103",
    en: "New Zealand",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "OM",
    key: "512",
    region: "asia",
    ro: "Oman",
    en: "Oman",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "PK",
    key: "586",
    region: "asia",
    ro: "Pakistan",
    en: "Pakistan",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "PW",
    key: "585",
    region: "oceania",
    ro: "Palau",
    en: "Palau",
    tinyOnContinent: !0,
    tinyOnWorld: !0,
    difficulty: 3
  },
  {
    code: "PS",
    key: "275",
    region: "asia",
    ro: "Palestina",
    en: "Palestine",
    tinyOnContinent: !0,
    tinyOnWorld: !0,
    difficulty: 3
  },
  {
    code: "PA",
    key: "591",
    region: "northAmerica",
    ro: "Panama",
    en: "Panama",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "PG",
    key: "598",
    region: "oceania",
    ro: "Papua-Noua Guinee",
    en: "Papua New Guinea",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "PY",
    key: "600",
    region: "southAmerica",
    ro: "Paraguay",
    en: "Paraguay",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "PE",
    key: "604",
    region: "southAmerica",
    ro: "Peru",
    en: "Peru",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "PL",
    key: "616",
    region: "europe",
    ro: "Polonia",
    en: "Poland",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "PT",
    key: "620",
    region: "europe",
    ro: "Portugalia",
    en: "Portugal",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "QA",
    key: "634",
    region: "asia",
    ro: "Qatar",
    en: "Qatar",
    tinyOnContinent: !1,
    tinyOnWorld: !0,
    difficulty: 3
  },
  {
    code: "GB",
    key: "826",
    region: "europe",
    ro: "Regatul Unit",
    en: "United Kingdom",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "CF",
    key: "140",
    region: "africa",
    ro: "Republica Centrafrican\u0103",
    en: "Central African Republic",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "CG",
    key: "178",
    region: "africa",
    ro: "Republica Congo",
    en: "Republic of the Congo",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "CD",
    key: "180",
    region: "africa",
    ro: "Republica Democrat\u0103 Congo",
    en: "DR Congo",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "DO",
    key: "214",
    region: "northAmerica",
    ro: "Republica Dominican\u0103",
    en: "Dominican Republic",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 3
  },
  {
    code: "MD",
    key: "498",
    region: "europe",
    ro: "Republica Moldova",
    en: "Moldova",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "RO",
    key: "642",
    region: "europe",
    ro: "Rom\xE2nia",
    en: "Romania",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "RU",
    key: "643",
    region: "europe",
    ro: "Rusia",
    en: "Russia",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "RW",
    key: "646",
    region: "africa",
    ro: "Rwanda",
    en: "Rwanda",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 3
  },
  {
    code: "KN",
    key: "659",
    region: "northAmerica",
    ro: "Saint Kitts \u0219i Nevis",
    en: "Saint Kitts and Nevis",
    tinyOnContinent: !0,
    tinyOnWorld: !0,
    difficulty: 3
  },
  {
    code: "VC",
    key: "670",
    region: "northAmerica",
    ro: "Saint Vincent \u0219i Grenadinele",
    en: "Saint Vincent and the Grenadines",
    tinyOnContinent: !0,
    tinyOnWorld: !0,
    difficulty: 3
  },
  {
    code: "WS",
    key: "882",
    region: "oceania",
    ro: "Samoa",
    en: "Samoa",
    tinyOnContinent: !0,
    tinyOnWorld: !0,
    difficulty: 3
  },
  {
    code: "SM",
    key: "674",
    region: "europe",
    ro: "San Marino",
    en: "San Marino",
    tinyOnContinent: !0,
    tinyOnWorld: !0,
    difficulty: 3
  },
  {
    code: "ST",
    key: "678",
    region: "africa",
    ro: "Sao Tom\xE9 \u0219i Pr\xEDncipe",
    en: "S\xE3o Tom\xE9 and Pr\xEDncipe",
    tinyOnContinent: !0,
    tinyOnWorld: !0,
    difficulty: 3
  },
  {
    code: "SN",
    key: "686",
    region: "africa",
    ro: "Senegal",
    en: "Senegal",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "RS",
    key: "688",
    region: "europe",
    ro: "Serbia",
    en: "Serbia",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "SC",
    key: "690",
    region: "africa",
    ro: "Seychelles",
    en: "Seychelles",
    tinyOnContinent: !0,
    tinyOnWorld: !0,
    difficulty: 3
  },
  {
    code: "LC",
    key: "662",
    region: "northAmerica",
    ro: "Sf\xE2nta Lucia",
    en: "Saint Lucia",
    tinyOnContinent: !0,
    tinyOnWorld: !0,
    difficulty: 3
  },
  {
    code: "SL",
    key: "694",
    region: "africa",
    ro: "Sierra Leone",
    en: "Sierra Leone",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "SG",
    key: "702",
    region: "asia",
    ro: "Singapore",
    en: "Singapore",
    tinyOnContinent: !0,
    tinyOnWorld: !0,
    difficulty: 3
  },
  {
    code: "SY",
    key: "760",
    region: "asia",
    ro: "Siria",
    en: "Syria",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "SK",
    key: "703",
    region: "europe",
    ro: "Slovacia",
    en: "Slovakia",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 3
  },
  {
    code: "SI",
    key: "705",
    region: "europe",
    ro: "Slovenia",
    en: "Slovenia",
    tinyOnContinent: !1,
    tinyOnWorld: !0,
    difficulty: 3
  },
  {
    code: "SO",
    key: "706",
    region: "africa",
    ro: "Somalia",
    en: "Somalia",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "ES",
    key: "724",
    region: "europe",
    ro: "Spania",
    en: "Spain",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "LK",
    key: "144",
    region: "asia",
    ro: "Sri Lanka",
    en: "Sri Lanka",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "US",
    key: "840",
    region: "northAmerica",
    ro: "Statele Unite ale Americii",
    en: "United States",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "SD",
    key: "729",
    region: "africa",
    ro: "Sudan",
    en: "Sudan",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "SS",
    key: "728",
    region: "africa",
    ro: "Sudanul de Sud",
    en: "South Sudan",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "SE",
    key: "752",
    region: "europe",
    ro: "Suedia",
    en: "Sweden",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "SR",
    key: "740",
    region: "southAmerica",
    ro: "Suriname",
    en: "Suriname",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "TJ",
    key: "762",
    region: "asia",
    ro: "Tadjikistan",
    en: "Tajikistan",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "TW",
    key: "158",
    region: "asia",
    ro: "Taiwan",
    en: "Taiwan",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 3
  },
  {
    code: "TZ",
    key: "834",
    region: "africa",
    ro: "Tanzania",
    en: "Tanzania",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "TH",
    key: "764",
    region: "asia",
    ro: "Thailanda",
    en: "Thailand",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "TL",
    key: "626",
    region: "asia",
    ro: "Timorul de Est",
    en: "Timor-Leste",
    tinyOnContinent: !1,
    tinyOnWorld: !0,
    difficulty: 3
  },
  {
    code: "TG",
    key: "768",
    region: "africa",
    ro: "Togo",
    en: "Togo",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "TO",
    key: "776",
    region: "oceania",
    ro: "Tonga",
    en: "Tonga",
    tinyOnContinent: !0,
    tinyOnWorld: !0,
    difficulty: 3
  },
  {
    code: "TT",
    key: "780",
    region: "northAmerica",
    ro: "Trinidad \u0219i Tobago",
    en: "Trinidad and Tobago",
    tinyOnContinent: !0,
    tinyOnWorld: !0,
    difficulty: 3
  },
  {
    code: "TN",
    key: "788",
    region: "africa",
    ro: "Tunisia",
    en: "Tunisia",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "TR",
    key: "792",
    region: "asia",
    ro: "Turcia",
    en: "Turkey",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "TM",
    key: "795",
    region: "asia",
    ro: "Turkmenistan",
    en: "Turkmenistan",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "NL",
    key: "528",
    region: "europe",
    ro: "\u021A\u0103rile de Jos (Olanda)",
    en: "Netherlands",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "UA",
    key: "804",
    region: "europe",
    ro: "Ucraina",
    en: "Ukraine",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "UG",
    key: "800",
    region: "africa",
    ro: "Uganda",
    en: "Uganda",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "HU",
    key: "348",
    region: "europe",
    ro: "Ungaria",
    en: "Hungary",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "UY",
    key: "858",
    region: "southAmerica",
    ro: "Uruguay",
    en: "Uruguay",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "UZ",
    key: "860",
    region: "asia",
    ro: "Uzbekistan",
    en: "Uzbekistan",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "VU",
    key: "548",
    region: "oceania",
    ro: "Vanuatu",
    en: "Vanuatu",
    tinyOnContinent: !1,
    tinyOnWorld: !0,
    difficulty: 3
  },
  {
    code: "VA",
    key: "336",
    region: "europe",
    ro: "Vatican",
    en: "Vatican City",
    tinyOnContinent: !0,
    tinyOnWorld: !0,
    difficulty: 3
  },
  {
    code: "VE",
    key: "862",
    region: "southAmerica",
    ro: "Venezuela",
    en: "Venezuela",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "VN",
    key: "704",
    region: "asia",
    ro: "Vietnam",
    en: "Vietnam",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 1
  },
  {
    code: "YE",
    key: "887",
    region: "asia",
    ro: "Yemen",
    en: "Yemen",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "ZM",
    key: "894",
    region: "africa",
    ro: "Zambia",
    en: "Zambia",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  },
  {
    code: "ZW",
    key: "716",
    region: "africa",
    ro: "Zimbabwe",
    en: "Zimbabwe",
    tinyOnContinent: !1,
    tinyOnWorld: !1,
    difficulty: 2
  }
];

// public/trivia.json
var trivia_default = {
  FR: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Turnul Eiffel?", "In which country is the Eiffel Tower?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 muzeul Luvru, unde e expus\u0103 Mona Lisa?", "In which country is the Louvre, home of the Mona Lisa?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Arcul de Triumf de pe Champs-\xC9lys\xE9es?", "In which country is the Arc de Triomphe on the Champs-\xC9lys\xE9es?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Catedrala Notre-Dame, afectat\u0103 de un mare incendiu \xEEn 2019?", "In which country is Notre-Dame Cathedral, badly damaged by a fire in 2019?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 aba\u021Bia Mont-Saint-Michel, pe o insul\u0103 din mare?", "In which country is Mont-Saint-Michel, the abbey on an island in the sea?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Palatul Versailles?", "In which country is the Palace of Versailles?"],
    ["Napoleon Bonaparte a fost \xEEmp\u0103ratul c\u0103rei \u021B\u0103ri?", "Napoleon Bonaparte was emperor of which country?"],
    ["Ioana d\u2019Arc este eroina na\u021Bional\u0103 a c\u0103rei \u021B\u0103ri?", "Joan of Arc is the national heroine of which country?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 castelele de pe Valea Loarei?", "In which country are the ch\xE2teaux of the Loire Valley?"],
    ["\xCEn ce \u021Bar\u0103 are loc festivalul de film unde se acord\u0103 premiul Palme d\u2019Or?", "In which country is the film festival that awards the Palme d\u2019Or held?"],
    ["Din ce \u021Bar\u0103 provine vinul spumant Champagne?", "Which country does Champagne sparkling wine come from?"],
    ["Din ce \u021Bar\u0103 este fotbalistul Kylian Mbapp\xE9?", "Which country is the footballer Kylian Mbapp\xE9 from?"],
    ["Din ce \u021Bar\u0103 este fotbalistul Zinedine Zidane?", "Which country is the footballer Zinedine Zidane from?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut Victor Hugo, autorul romanului \u201EMizerabilii\u201D?", "In which country was Victor Hugo, author of \u201CLes Mis\xE9rables\u201D, born?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut pictorul Claude Monet?", "In which country was the painter Claude Monet born?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut Louis Pasteur, cel care a creat vaccinul antirabic?", "In which country was Louis Pasteur, creator of the rabies vaccine, born?"],
    ["Din ce \u021Bar\u0103 era c\xE2nt\u0103rea\u021Ba \xC9dith Piaf?", "Which country was the singer \xC9dith Piaf from?"],
    ["Din ce \u021Bar\u0103 este casa de mod\u0103 Chanel?", "Which country is the Chanel fashion house from?"],
    ["\u201ELa Marseillaise\u201D este imnul c\u0103rei \u021B\u0103ri?", "\u201CLa Marseillaise\u201D is the national anthem of which country?"],
    ["Din ce \u021Bar\u0103 sunt benzile desenate cu Asterix \u0219i Obelix?", "Which country do the Asterix and Obelix comics come from?"],
    ["\xCEn ce \u021Bar\u0103 a avut loc revolu\u021Bia din 1789, \xEEnceput\u0103 cu c\u0103derea Bastiliei?", "In which country did the 1789 revolution, which began with the storming of the Bastille, take place?"],
    ["Din ce \u021Bar\u0103 face parte insula Corsica?", "Which country does the island of Corsica belong to?"],
    ["Din ce \u021Bar\u0103 provine br\xE2nza Camembert?", "Which country does Camembert cheese come from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 cabaretul Moulin Rouge, cu moara ro\u0219ie?", "In which country is the Moulin Rouge cabaret, with its red windmill?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Bazilica Sacr\xE9-C\u0153ur, pe dealul Montmartre?", "In which country is the Sacr\xE9-C\u0153ur Basilica, on the hill of Montmartre?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut Jules Verne, autorul c\u0103r\u021Bii \u201EOcolul P\u0103m\xE2ntului \xEEn 80 de zile\u201D?", "In which country was Jules Verne, author of \u201CAround the World in 80 Days\u201D, born?"],
    ["Din ce \u021Bar\u0103 era Antoine de Saint-Exup\xE9ry, autorul c\u0103r\u021Bii \u201EMicul Prin\u021B\u201D?", "Which country was Antoine de Saint-Exup\xE9ry, author of \u201CThe Little Prince\u201D, from?"],
    ["Ludovic al XIV-lea, \u201ERegele Soare\u201D, a fost regele c\u0103rei \u021B\u0103ri?", "Louis XIV, \u201Cthe Sun King\u201D, was king of which country?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 c\xE2mpurile de lev\u0103n\u021Bic\u0103 din Provence?", "In which country are the lavender fields of Provence?"],
    ["Din ce \u021Bar\u0103 sunt m\u0103rcile de ma\u0219ini Peugeot, Renault \u0219i Citro\xEBn?", "Which country are the Peugeot, Renault and Citro\xEBn car brands from?"],
    ["Din ce \u021Bar\u0103 este fotbalistul Thierry Henry?", "Which country is the footballer Thierry Henry from?"],
    ["Din ce \u021Bar\u0103 era dramaturgul Moli\xE8re?", "Which country was the playwright Moli\xE8re from?"],
    ["Marie Antoinette a fost regina c\u0103rei \u021B\u0103ri?", "Marie Antoinette was queen of which country?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 sta\u021Biunea Saint-Tropez?", "In which country is the resort of Saint-Tropez?"],
    ["Din ce \u021Bar\u0103 provine coniacul (Cognac)?", "Which country does Cognac come from?"],
    ["Din ce \u021Bar\u0103 provine br\xE2nza cu mucegai Roquefort?", "Which country does Roquefort blue cheese come from?"],
    ["Charles de Gaulle a fost pre\u0219edintele c\u0103rei \u021B\u0103ri?", "Charles de Gaulle was president of which country?"],
    ["Pe plajele din Normandia ale c\u0103rei \u021B\u0103ri a avut loc debarcarea Alia\u021Bilor din 1944?", "On the Normandy beaches of which country did the Allied landings of 1944 take place?"],
    ["Din ce \u021Bar\u0103 este casa de mod\u0103 Louis Vuitton?", "Which country is the Louis Vuitton fashion house from?"],
    ["Din ce \u021Bar\u0103 este firma Michelin, cu anvelopele \u0219i ghidul restaurantelor?", "Which country is Michelin, of tyres and restaurant guides, from?"],
    ["Din ce \u021Bar\u0103 provine m\xE2ncarea de legume ratatouille?", "Which country does the vegetable dish ratatouille come from?"],
    ["Din ce \u021Bar\u0103 provine tarta s\u0103rat\u0103 quiche Lorraine?", "Which country does the savoury tart quiche Lorraine come from?"],
    ["\xCEn ce \u021Bar\u0103 se m\u0103n\xE2nc\u0103 tradi\u021Bional melci (escargots) cu unt \u0219i usturoi?", "In which country are snails (escargots) traditionally eaten with butter and garlic?"],
    ["Din ce \u021Bar\u0103 provin fursecurile colorate macarons?", "Which country do colourful macarons come from?"],
    ["Din ce \u021Bar\u0103 provin cl\u0103titele sub\u021Biri cr\xEApes, din Bretania?", "Which country do thin cr\xEApes, from Brittany, come from?"],
    ["Care \u021Bar\u0103 e poreclit\u0103 \u201EHexagonul\u201D, dup\u0103 forma ei?", "Which country is nicknamed \u201Cthe Hexagon\u201D because of its shape?"],
    ["Ce \u021Bar\u0103 le-a d\u0103ruit americanilor Statuia Libert\u0103\u021Bii?", "Which country gave the Statue of Liberty to the Americans?"],
    ["Din ce \u021Bar\u0103 provine bagheta, p\xE2inea lung\u0103 \u0219i crocant\u0103?", "Which country does the baguette come from?"],
    ["Din ce \u021Bar\u0103 provine desertul cr\xE8me br\xFBl\xE9e, cu crust\u0103 de zah\u0103r ars?", "Which country does cr\xE8me br\xFBl\xE9e, with its burnt sugar crust, come from?"],
    ["Din ce \u021Bar\u0103 era actorul Louis de Fun\xE8s, din filmele cu jandarmi?", "Which country was Louis de Fun\xE8s, the actor from the \u201CGendarme\u201D films, from?"],
    ["Din ce \u021Bar\u0103 era Alexandre Dumas, autorul romanului \u201ECei trei mu\u0219chetari\u201D?", "Which country was Alexandre Dumas, author of \u201CThe Three Musketeers\u201D, from?"],
    ["Din ce \u021Bar\u0103 este forma\u021Bia Daft Punk?", "Which country is the duo Daft Punk from?"],
    ["Din ce \u021Bar\u0103 era filozoful Ren\xE9 Descartes, cel cu \u201EG\xE2ndesc, deci exist\u201D?", "Which country was Ren\xE9 Descartes, the philosopher of \u201CI think, therefore I am\u201D, from?"],
    ["Din ce \u021Bar\u0103 sunt magazinele Carrefour \u0219i Auchan?", "Which country are the Carrefour and Auchan stores from?"],
    ["Din ce \u021Bar\u0103 sunt magazinele de articole sportive Decathlon?", "Which country are the Decathlon sports stores from?"],
    ["Ce \u021Bar\u0103 \xEE\u0219i s\u0103rb\u0103tore\u0219te ziua na\u021Bional\u0103 pe 14 iulie?", "Which country celebrates its national day on 14 July?"],
    ["Din ce \u021Bar\u0103 era actri\u021Ba Brigitte Bardot?", "Which country was the actress Brigitte Bardot from?"],
    ["Din ce \u021Bar\u0103 sunt trenurile de mare vitez\u0103 TGV?", "Which country are the TGV high-speed trains from?"],
    ["Din ce \u021Bar\u0103 este firma de cosmetice L\u2019Or\xE9al?", "Which country is the cosmetics company L\u2019Or\xE9al from?"],
    ["Din ce \u021Bar\u0103 provine boeuf bourguignon, toc\u0103ni\u021Ba de vit\u0103 cu vin ro\u0219u?", "Which country does boeuf bourguignon, beef stewed in red wine, come from?"]
  ],
  IT: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Colosseumul?", "In which country is the Colosseum?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 faimosul turn \xEEnclinat, care st\u0103 str\xE2mb de peste 800 de ani?", "In which country is the famous leaning tower that has stood crooked for over 800 years?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 F\xE2nt\xE2na Trevi?", "In which country is the Trevi Fountain?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 vulcanul Vezuviu \u0219i ruinele ora\u0219ului Pompei?", "In which country are Mount Vesuvius and the ruins of Pompeii?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 vulcanul Etna?", "In which country is Mount Etna?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut Leonardo da Vinci?", "In which country was Leonardo da Vinci born?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut Michelangelo, cel care a pictat Capela Sixtin\u0103?", "In which country was Michelangelo, painter of the Sistine Chapel, born?"],
    ["\xCEn ce \u021Bar\u0103 a fost inventat\u0103 pizza?", "In which country was pizza invented?"],
    ["Din ce \u021Bar\u0103 este marca de ma\u0219ini Ferrari?", "Which country is the Ferrari car brand from?"],
    ["Din ce \u021Bar\u0103 este marca de ma\u0219ini Lamborghini?", "Which country is the Lamborghini car brand from?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut astronomul Galileo Galilei?", "In which country was the astronomer Galileo Galilei born?"],
    ["\xCEn ce \u021Bar\u0103 de azi se afla centrul Imperiului Roman?", "In which present-day country was the centre of the Roman Empire?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut Dante, autorul \u201EDivinei Comedii\u201D?", "In which country was Dante, author of the \u201CDivine Comedy\u201D, born?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut compozitorul Giuseppe Verdi, autorul operei \u201EAida\u201D?", "In which country was the composer Giuseppe Verdi, author of the opera \u201CAida\u201D, born?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut c\u0103l\u0103torul Marco Polo?", "In which country was the traveller Marco Polo born?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Coasta Amalfi?", "In which country is the Amalfi Coast?"],
    ["Din ce \u021Bar\u0103 face parte insula Sicilia?", "Which country does the island of Sicily belong to?"],
    ["Din ce \u021Bar\u0103 face parte insula Sardinia?", "Which country does the island of Sardinia belong to?"],
    ["Din ce \u021Bar\u0103 provine br\xE2nza Parmigiano (parmezan)?", "Which country does Parmigiano (Parmesan) cheese come from?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut Cristofor Columb?", "In which country was Christopher Columbus born?"],
    ["Din ce \u021Bar\u0103 este tenorul Andrea Bocelli?", "Which country is the tenor Andrea Bocelli from?"],
    ["Din ce \u021Bar\u0103 sunt echipele de fotbal Juventus, AC Milan \u0219i Inter?", "Which country are the football clubs Juventus, AC Milan and Inter from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Lacul Como?", "In which country is Lake Como?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Pia\u021Ba San Marco?", "In which country is St Mark\u2019s Square?"],
    ["Din ce \u021Bar\u0103 provine desertul tiramisu?", "Which country does tiramisu come from?"],
    ["Din ce \u021Bar\u0103 este motociclistul Valentino Rossi?", "Which country is the motorcycle racer Valentino Rossi from?"],
    ["Din ce \u021Bar\u0103 este scuterul Vespa?", "Which country is the Vespa scooter from?"],
    ["Din ce \u021Bar\u0103 este marca de ma\u0219ini Fiat?", "Which country is the Fiat car brand from?"],
    ["Din ce \u021Bar\u0103 era Carlo Collodi, autorul lui \u201EPinocchio\u201D?", "Which country was Carlo Collodi, author of \u201CPinocchio\u201D, from?"],
    ["\xCEn ce \u021Bar\u0103 se petrece povestea lui Romeo \u0219i Julieta?", "In which country is the story of Romeo and Juliet set?"],
    ["Din ce \u021Bar\u0103 era Antonio Vivaldi, compozitorul \u201EAnotimpurilor\u201D?", "Which country was Antonio Vivaldi, composer of \u201CThe Four Seasons\u201D, from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 mun\u021Bii Dolomi\u021Bi?", "In which country are the Dolomite mountains?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 cele cinci sate colorate Cinque Terre?", "In which country are the five colourful villages of Cinque Terre?"],
    ["Din ce \u021Bar\u0103 provine br\xE2nza mozzarella di bufala?", "Which country does buffalo mozzarella come from?"],
    ["Din ce \u021Bar\u0103 provine vinul spumant Prosecco?", "Which country does Prosecco sparkling wine come from?"],
    ["Din ce \u021Bar\u0103 este firma Ferrero, care face Nutella?", "Which country is Ferrero, maker of Nutella, from?"],
    ["Din ce \u021Bar\u0103 sunt casele de mod\u0103 Gucci, Prada \u0219i Armani?", "Which country are the fashion houses Gucci, Prada and Armani from?"],
    ["Din ce \u021Bar\u0103 sunt motocicletele Ducati?", "Which country are Ducati motorcycles from?"],
    ["Din ce \u021Bar\u0103 era tenorul Luciano Pavarotti?", "Which country was the tenor Luciano Pavarotti from?"],
    ["Din ce \u021Bar\u0103 este actri\u021Ba Sophia Loren?", "Which country is the actress Sophia Loren from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 fresca \u201ECina cea de Tain\u0103\u201D a lui Leonardo?", "In which country is Leonardo\u2019s fresco \u201CThe Last Supper\u201D?"],
    ["Din ce \u021Bar\u0103 provine risotto alla milanese, cu \u0219ofran?", "Which country does risotto alla milanese, with saffron, come from?"],
    ["Din ce \u021Bar\u0103 provine lasagna?", "Which country does lasagne come from?"],
    ["Din ce \u021Bar\u0103 provine cafeaua espresso?", "Which country does espresso coffee come from?"],
    ["Din ce \u021Bar\u0103 provine sosul pesto, cu busuioc \u0219i parmezan?", "Which country does pesto sauce, with basil and Parmesan, come from?"],
    ["Din ce \u021Bar\u0103 provine \xEEnghe\u021Bata gelato?", "Which country does gelato ice cream come from?"],
    ["Ce \u021Bar\u0103 are forma unei cizme?", "Which country is shaped like a boot?"],
    ["Din ce \u021Bar\u0103 provin spaghetele carbonara?", "Which country does spaghetti carbonara come from?"],
    ["Din ce \u021Bar\u0103 provine desertul panna cotta?", "Which country does the dessert panna cotta come from?"],
    ["Din ce \u021Bar\u0103 provine lichiorul de l\u0103m\xE2ie limoncello?", "Which country does the lemon liqueur limoncello come from?"],
    ["Din ce \u021Bar\u0103 este b\u0103utura portocalie Aperol?", "Which country is the orange drink Aperol from?"],
    ["Din ce \u021Bar\u0103 este c\xE2nt\u0103re\u021Bul Eros Ramazzotti?", "Which country is the singer Eros Ramazzotti from?"],
    ["Din ce \u021Bar\u0103 este c\xE2nt\u0103re\u021Bul \u0219i actorul Adriano Celentano?", "Which country is the singer and actor Adriano Celentano from?"],
    ["Din ce \u021Bar\u0103 este c\xE2nt\u0103rea\u021Ba Laura Pausini?", "Which country is the singer Laura Pausini from?"],
    ["Din ce \u021Bar\u0103 este actri\u021Ba Monica Bellucci?", "Which country is the actress Monica Bellucci from?"],
    ["Benito Mussolini a fost dictatorul c\u0103rei \u021B\u0103ri?", "Benito Mussolini was the dictator of which country?"],
    ["Din ce \u021Bar\u0103 era Casanova, faimosul seduc\u0103tor?", "Which country was Casanova, the famous seducer, from?"],
    ["Din ce \u021Bar\u0103 era Ennio Morricone, compozitorul muzicii din \u201ECel bun, cel r\u0103u, cel ur\xE2t\u201D?", "Which country was Ennio Morricone, composer of the music for \u201CThe Good, the Bad and the Ugly\u201D, from?"],
    ["Din ce \u021Bar\u0103 sunt pastele Barilla?", "Which country is Barilla pasta from?"],
    ["Din ce \u021Bar\u0103 este cafeaua Lavazza?", "Which country is Lavazza coffee from?"],
    ["Ce \u021Bar\u0103 folosea lira \xEEnainte de euro \u0219i \xEEnconjoar\u0103 complet Vaticanul?", "Which country used the lira before the euro and completely surrounds Vatican City?"]
  ],
  ES: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 biserica Sagrada Fam\xEDlia?", "In which country is the Sagrada Fam\xEDlia church?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 palatul Alhambra?", "In which country is the Alhambra palace?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Parcul G\xFCell, creat de arhitectul Gaud\xED?", "In which country is Park G\xFCell, created by the architect Gaud\xED?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 muzeul Prado?", "In which country is the Prado Museum?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut Pablo Picasso?", "In which country was Pablo Picasso born?"],
    ["Din ce \u021Bar\u0103 era pictorul Salvador Dal\xED?", "Which country was the painter Salvador Dal\xED from?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut Miguel de Cervantes, autorul lui \u201EDon Quijote\u201D?", "In which country was Miguel de Cervantes, author of \u201CDon Quixote\u201D, born?"],
    ["Din ce \u021Bar\u0103 provine m\xE2ncarea paella?", "Which country does paella come from?"],
    ["Din ce \u021Bar\u0103 provine dansul flamenco?", "Which country does flamenco dancing come from?"],
    ["Din ce \u021Bar\u0103 fac parte insulele Mallorca \u0219i Ibiza?", "Which country do the islands of Mallorca and Ibiza belong to?"],
    ["Din ce \u021Bar\u0103 fac parte Insulele Canare, cu Tenerife?", "Which country do the Canary Islands, including Tenerife, belong to?"],
    ["\xCEn ce \u021Bar\u0103 are loc La Tomatina, festivalul \xEEn care oamenii se bat cu ro\u0219ii?", "In which country is La Tomatina, the festival where people throw tomatoes at each other, held?"],
    ["\xCEn ce \u021Bar\u0103 are loc faimoasa alergare a taurilor pe str\u0103zi, de San Ferm\xEDn?", "In which country does the famous running of the bulls, at San Ferm\xEDn, take place?"],
    ["Din ce \u021Bar\u0103 este tenismanul Rafael Nadal?", "Which country is the tennis player Rafael Nadal from?"],
    ["\xCEn ce \u021Bar\u0103 se termin\u0103 pelerinajul Camino de Santiago?", "In which country does the Camino de Santiago pilgrimage end?"],
    ["Din ce \u021Bar\u0103 este actorul Antonio Banderas?", "Which country is the actor Antonio Banderas from?"],
    ["Regii c\u0103rei \u021B\u0103ri au pl\u0103tit c\u0103l\u0103toria lui Cristofor Columb din 1492?", "The monarchs of which country paid for Christopher Columbus\u2019s 1492 voyage?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 bulevardul La Rambla?", "In which country is the La Rambla boulevard?"],
    ["Din ce \u021Bar\u0103 provin tapas, gust\u0103rile mici servite la bar?", "Which country do tapas, the small bar snacks, come from?"],
    ["Din ce \u021Bar\u0103 provine supa rece gazpacho?", "Which country does the cold soup gazpacho come from?"],
    ["Din ce \u021Bar\u0103 este actri\u021Ba Pen\xE9lope Cruz?", "Which country is the actress Pen\xE9lope Cruz from?"],
    ["Din ce \u021Bar\u0103 este c\xE2nt\u0103re\u021Bul Enrique Iglesias?", "Which country is the singer Enrique Iglesias from?"],
    ["Din ce \u021Bar\u0103 provine b\u0103utura sangria?", "Which country does sangria come from?"],
    ["Din ce \u021Bar\u0103 provine \u0219unca jam\xF3n ib\xE9rico?", "Which country does jam\xF3n ib\xE9rico ham come from?"],
    ["Din ce \u021Bar\u0103 este tenismanul Carlos Alcaraz?", "Which country is the tennis player Carlos Alcaraz from?"],
    ["Din ce \u021Bar\u0103 este fotbalistul Lamine Yamal?", "Which country is the footballer Lamine Yamal from?"],
    ["Din ce \u021Bar\u0103 este firma de haine Zara?", "Which country is the clothing company Zara from?"],
    ["Din ce \u021Bar\u0103 este marca de ma\u0219ini SEAT?", "Which country is the SEAT car brand from?"],
    ["Din ce \u021Bar\u0103 provine omleta cu cartofi \u201Etortilla de patatas\u201D?", "Which country does the potato omelette \u201Ctortilla de patatas\u201D come from?"],
    ["Din ce \u021Bar\u0103 este serialul \u201ELa Casa de Papel\u201D (\u201EFabrica de bani\u201D)?", "Which country is the series \u201CMoney Heist\u201D (\u201CLa Casa de Papel\u201D) from?"],
    ["Din ce \u021Bar\u0103 sunt acadelele Chupa Chups?", "Which country are Chupa Chups lollipops from?"],
    ["Din ce \u021Bar\u0103 era duo-ul Los del R\xEDo, cu piesa \u201EMacarena\u201D?", "Which country is Los del R\xEDo, the duo behind \u201CMacarena\u201D, from?"],
    ["\xCEn ce \u021Bar\u0103 se m\u0103n\xE2nc\u0103 12 boabe de struguri la miezul nop\u021Bii, de Revelion?", "In which country do people traditionally eat 12 grapes at midnight on New Year\u2019s Eve?"],
    ["Din ce \u021Bar\u0103 provin churros, be\u021Bele de aluat pr\u0103jit \xEEnmuiate \xEEn ciocolat\u0103 cald\u0103?", "Which country do churros, fried dough sticks dipped in hot chocolate, come from?"],
    ["Din ce \u021Bar\u0103 provine c\xE2rnatul cu boia chorizo?", "Which country does the paprika sausage chorizo come from?"],
    ["Din ce \u021Bar\u0103 este c\xE2nt\u0103re\u021Bul Julio Iglesias?", "Which country is the singer Julio Iglesias from?"],
    ["Din ce \u021Bar\u0103 este actorul Javier Bardem?", "Which country is the actor Javier Bardem from?"],
    ["Generalul Franco a fost dictatorul c\u0103rei \u021B\u0103ri?", "General Franco was the dictator of which country?"],
    ["Din ce \u021Bar\u0103 este firma de haine Mango?", "Which country is the fashion brand Mango from?"],
    ["Din ce \u021Bar\u0103 provin luptele cu tauri numite \u201Ecorrida\u201D?", "Which country does the bullfight known as the \u201Ccorrida\u201D come from?"],
    ["Din ce \u021Bar\u0103 era Hern\xE1n Cort\xE9s, cuceritorul aztecilor?", "Which country was Hern\xE1n Cort\xE9s, conqueror of the Aztecs, from?"],
    ["Din ce \u021Bar\u0103 face parte insula Gran Canaria?", "Which country does the island of Gran Canaria belong to?"],
    ["Din ce \u021Bar\u0103 este c\xE2nt\u0103rea\u021Ba Rosal\xEDa?", "Which country is the singer Rosal\xEDa from?"]
  ],
  GB: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 turnul cu ceasul Big Ben?", "In which country is the Big Ben clock tower?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 monumentul de piatr\u0103 Stonehenge?", "In which country is Stonehenge?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Tower Bridge, podul cu dou\u0103 turnuri de peste Tamisa?", "In which country is Tower Bridge, the two-towered bridge over the Thames?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 roata London Eye?", "In which country is the London Eye wheel?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Palatul Buckingham?", "In which country is Buckingham Palace?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Turnul Londrei, unde sunt p\u0103strate bijuteriile coroanei?", "In which country is the Tower of London, where the Crown Jewels are kept?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut William Shakespeare?", "In which country was William Shakespeare born?"],
    ["Din ce \u021Bar\u0103 era forma\u021Bia The Beatles?", "Which country were The Beatles from?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut J.K. Rowling, autoarea seriei \u201EHarry Potter\u201D?", "In which country was J.K. Rowling, author of the \u201CHarry Potter\u201D series, born?"],
    ["\xCEn ce \u021Bar\u0103 tr\u0103ia detectivul Sherlock Holmes, pe strada Baker Street?", "In which country did the detective Sherlock Holmes live, on Baker Street?"],
    ["Elisabeta a II-a a fost regina c\u0103rei \u021B\u0103ri timp de 70 de ani?", "Elizabeth II was queen of which country for 70 years?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Loch Ness, lacul cu monstrul din legend\u0103?", "In which country is Loch Ness, the lake of the legendary monster?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut Isaac Newton?", "In which country was Isaac Newton born?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut Charles Darwin?", "In which country was Charles Darwin born?"],
    ["Winston Churchill a fost prim-ministrul c\u0103rei \u021B\u0103ri?", "Winston Churchill was prime minister of which country?"],
    ["\xCEn ce \u021Bar\u0103 se joac\u0103 cel mai vechi turneu de tenis din lume, pe iarb\u0103?", "In which country is the world\u2019s oldest tennis tournament played, on grass?"],
    ["Agentul secret James Bond lucreaz\u0103 pentru serviciul de spionaj al c\u0103rei \u021B\u0103ri?", "The secret agent James Bond works for which country\u2019s intelligence service?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Catedrala Sf\xE2ntul Paul?", "In which country is St Paul\u2019s Cathedral?"],
    ["Din ce \u021Bar\u0103 era forma\u021Bia Queen, cu Freddie Mercury?", "Which country was the band Queen, with Freddie Mercury, from?"],
    ["Din ce \u021Bar\u0103 este fotbalistul David Beckham?", "Which country is the footballer David Beckham from?"],
    ["\xCEn ce \u021Bar\u0103 se joac\u0103 liga de fotbal Premier League?", "In which country is the Premier League football played?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Westminster Abbey, unde sunt \xEEncorona\u021Bi regii?", "In which country is Westminster Abbey, where monarchs are crowned?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 British Museum?", "In which country is the British Museum?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut Charles Dickens, autorul lui \u201EOliver Twist\u201D?", "In which country was Charles Dickens, author of \u201COliver Twist\u201D, born?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut scriitoarea Jane Austen, autoarea romanului \u201EM\xE2ndrie \u0219i prejudecat\u0103\u201D?", "In which country was Jane Austen, author of \u201CPride and Prejudice\u201D, born?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut Agatha Christie, \u201Eregina romanelor poli\u021Biste\u201D?", "In which country was Agatha Christie, \u201Cthe queen of crime novels\u201D, born?"],
    ["Din ce \u021Bar\u0103 este actorul Rowan Atkinson, care \xEEl joac\u0103 pe Mr. Bean?", "Which country is the actor Rowan Atkinson, who plays Mr. Bean, from?"],
    ["Din ce \u021Bar\u0103 este c\xE2nt\u0103rea\u021Ba Adele?", "Which country is the singer Adele from?"],
    ["Din ce \u021Bar\u0103 este c\xE2nt\u0103re\u021Bul Ed Sheeran?", "Which country is the singer Ed Sheeran from?"],
    ["Din ce \u021Bar\u0103 este forma\u021Bia The Rolling Stones?", "Which country are The Rolling Stones from?"],
    ["Din ce \u021Bar\u0103 este pilotul de Formula 1 Lewis Hamilton?", "Which country is the Formula 1 driver Lewis Hamilton from?"],
    ["Din ce \u021Bar\u0103 provine m\xE2ncarea \u201Efish and chips\u201D, pe\u0219te cu cartofi pr\u0103ji\u021Bi?", "Which country does \u201Cfish and chips\u201D come from?"],
    ["\xCEn ce \u021Bar\u0103 sunt celebre autobuzele ro\u0219ii cu etaj \u0219i cabinele telefonice ro\u0219ii?", "In which country are red double-decker buses and red phone boxes famous?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Greenwich, prin care trece meridianul zero?", "In which country is Greenwich, where the prime meridian passes?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Castelul Windsor?", "In which country is Windsor Castle?"],
    ["Carol al III-lea este regele c\u0103rei \u021B\u0103ri?", "Charles III is king of which country?"],
    ["Din ce \u021Bar\u0103 era fizicianul Stephen Hawking?", "Which country was the physicist Stephen Hawking from?"],
    ["Din ce \u021Bar\u0103 era Alexander Fleming, care a descoperit penicilina?", "Which country was Alexander Fleming, who discovered penicillin, from?"],
    ["\xCEn ce \u021Bar\u0103 s-a deschis primul muzeu de figuri de cear\u0103 Madame Tussauds?", "In which country did the first Madame Tussauds wax museum open?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 trecerea de pietoni de pe Abbey Road, de pe coperta albumului The Beatles?", "In which country is the Abbey Road crossing, from the Beatles album cover?"],
    ["Din ce \u021Bar\u0103 este c\xE2nt\u0103re\u021Bul Elton John?", "Which country is the singer Elton John from?"],
    ["Din ce \u021Bar\u0103 era c\xE2nt\u0103re\u021Bul David Bowie?", "Which country was the singer David Bowie from?"],
    ["Din ce \u021Bar\u0103 este forma\u021Bia Coldplay?", "Which country is the band Coldplay from?"],
    ["Din ce \u021Bar\u0103 este forma\u021Bia Pink Floyd?", "Which country is the band Pink Floyd from?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut actorul Charlie Chaplin?", "In which country was the actor Charlie Chaplin born?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut regizorul Alfred Hitchcock?", "In which country was the director Alfred Hitchcock born?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut Roald Dahl, autorul c\u0103r\u021Bii \u201ECharlie \u0219i fabrica de ciocolat\u0103\u201D?", "In which country was Roald Dahl, author of \u201CCharlie and the Chocolate Factory\u201D, born?"],
    ["Din ce \u021Bar\u0103 era Lewis Carroll, autorul c\u0103r\u021Bii \u201EAlice \xEEn \u021Aara Minunilor\u201D?", "Which country was Lewis Carroll, author of \u201CAlice in Wonderland\u201D, from?"],
    ["Henric al VIII-lea, regele cu \u0219ase so\u021Bii, a domnit \xEEn ce \u021Bar\u0103?", "Henry VIII, the king with six wives, ruled which country?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 P\u0103durea Sherwood, din legenda lui Robin Hood?", "In which country is Sherwood Forest, from the legend of Robin Hood?"],
    ["Din ce \u021Bar\u0103 provin m\u0103rcile de ma\u0219ini Rolls-Royce, Jaguar \u0219i Mini?", "Which country do the Rolls-Royce, Jaguar and Mini car brands come from?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 lira sterlin\u0103?", "Which country\u2019s currency is the pound sterling?"],
    ["Din ce \u021Bar\u0103 provine Yorkshire pudding, servit la friptura de duminic\u0103?", "Which country does Yorkshire pudding, served with the Sunday roast, come from?"],
    ["Din ce \u021Bar\u0103 provin scones, servite la ceai cu fri\u0219c\u0103 groas\u0103 \u0219i dulcea\u021B\u0103?", "Which country do scones, served at tea with clotted cream and jam, come from?"],
    ["Din ce \u021Bar\u0103 provine haggis, m\xE2ncarea tradi\u021Bional\u0103 a Sco\u021Biei?", "Which country does haggis, Scotland\u2019s traditional dish, come from?"],
    ["Ce \u021Bar\u0103 a ie\u0219it din Uniunea European\u0103 \xEEn 2020, prin Brexit?", "Which country left the European Union in 2020 through Brexit?"],
    ["Din ce \u021Bar\u0103 face parte Sco\u021Bia, cu kilturile \u0219i cimpoaiele ei?", "Which country is Scotland, with its kilts and bagpipes, part of?"],
    ["Din ce \u021Bar\u0103 este Peppa Pig, purcelu\u0219a din desenele animate?", "Which country is the cartoon \u201CPeppa Pig\u201D from?"],
    ["Prin\u021Besa Diana a f\u0103cut parte din familia regal\u0103 a c\u0103rei \u021B\u0103ri?", "Princess Diana was a member of which country\u2019s royal family?"],
    ["Din ce \u021Bar\u0103 era forma\u021Bia Spice Girls?", "Which country were the Spice Girls from?"],
    ["Din ce \u021Bar\u0103 este forma\u021Bia Depeche Mode?", "Which country is the band Depeche Mode from?"],
    ["Din ce \u021Bar\u0103 era forma\u021Bia One Direction, cu Harry Styles?", "Which country was the band One Direction, with Harry Styles, formed in?"],
    ["Din ce \u021Bar\u0103 era c\xE2nt\u0103rea\u021Ba Amy Winehouse?", "Which country was the singer Amy Winehouse from?"],
    ["Din ce \u021Bar\u0103 era c\xE2nt\u0103re\u021Bul George Michael, cu piesa \u201ELast Christmas\u201D?", "Which country was George Michael, the singer of \u201CLast Christmas\u201D, from?"],
    ["Din ce \u021Bar\u0103 este forma\u021Bia Iron Maiden?", "Which country is the band Iron Maiden from?"],
    ["Din ce \u021Bar\u0103 era Daniel Defoe, autorul romanului \u201ERobinson Crusoe\u201D?", "Which country was Daniel Defoe, author of \u201CRobinson Crusoe\u201D, from?"],
    ["Din ce \u021Bar\u0103 era Mary Shelley, autoarea romanului \u201EFrankenstein\u201D?", "Which country was Mary Shelley, author of \u201CFrankenstein\u201D, from?"],
    ["Din ce \u021Bar\u0103 era A.A. Milne, autorul c\u0103r\u021Bilor cu Winnie de Plu\u0219?", "Which country was A.A. Milne, author of \u201CWinnie-the-Pooh\u201D, from?"],
    ["Din ce \u021Bar\u0103 este Banksy, artistul stradal cu identitate secret\u0103?", "Which country is Banksy, the street artist with a secret identity, from?"],
    ["Din ce \u021Bar\u0103 este Bear Grylls, aventurierul din emisiunile de supravie\u021Buire?", "Which country is Bear Grylls, the adventurer from the survival shows, from?"],
    ["Din ce \u021Bar\u0103 este Tim Berners-Lee, inventatorul World Wide Web?", "Which country is Tim Berners-Lee, inventor of the World Wide Web, from?"],
    ["Din ce \u021Bar\u0103 este televiziunea BBC?", "Which country is the BBC from?"],
    ["Regina Victoria a domnit peste 63 de ani \xEEn ce \u021Bar\u0103?", "Queen Victoria reigned for over 63 years in which country?"],
    ["Din ce \u021Bar\u0103 sunt ma\u0219inile Aston Martin, conduse de James Bond?", "Which country are Aston Martin cars, driven by James Bond, from?"],
    ["\xCEn ce \u021Bar\u0103 a fost construit vaporul Titanic?", "In which present-day country was the Titanic built?"],
    ["Din ce \u021Bar\u0103 provine shepherd\u2019s pie, pl\u0103cinta cu carne tocat\u0103 \u0219i piure de cartofi?", "Which country does shepherd\u2019s pie, minced meat topped with mashed potato, come from?"]
  ],
  DE: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Poarta Brandenburg?", "In which country is the Brandenburg Gate?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut Beethoven?", "In which country was Beethoven born?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Castelul Neuschwanstein?", "In which country is Neuschwanstein Castle?"],
    ["\xCEn ce \u021Bar\u0103 a fost Zidul Berlinului, d\u0103r\xE2mat \xEEn 1989?", "In which country was the Berlin Wall, torn down in 1989?"],
    ["\xCEn ce \u021Bar\u0103 are loc Oktoberfest?", "In which country is Oktoberfest held?"],
    ["Din ce \u021Bar\u0103 sunt m\u0103rcile de ma\u0219ini Mercedes-Benz \u0219i BMW?", "Which country are the Mercedes-Benz and BMW car brands from?"],
    ["Din ce \u021Bar\u0103 este marca Volkswagen, care a f\u0103cut celebra \u201EBroscu\u021B\u0103\u201D?", "Which country is Volkswagen, maker of the famous \u201CBeetle\u201D, from?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut Albert Einstein?", "In which country was Albert Einstein born?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut compozitorul Johann Sebastian Bach?", "In which country was the composer Johann Sebastian Bach born?"],
    ["\xCEn ce \u021Bar\u0103 a inventat Gutenberg tiparul?", "In which country did Gutenberg invent the printing press?"],
    ["Angela Merkel a fost cancelarul c\u0103rei \u021B\u0103ri?", "Angela Merkel was chancellor of which country?"],
    ["Din ce \u021Bar\u0103 erau Fra\u021Bii Grimm, care au adunat basme ca \u201EAlb\u0103-ca-Z\u0103pada\u201D?", "Which country were the Brothers Grimm, collectors of tales such as \u201CSnow White\u201D, from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 P\u0103durea Neagr\u0103?", "In which country is the Black Forest?"],
    ["Din ce \u021Bar\u0103 este pilotul de Formula 1 Michael Schumacher?", "Which country is the Formula 1 driver Michael Schumacher from?"],
    ["\xCEn ce \u021Bar\u0103 a \xEEnceput Martin Luther Reforma protestant\u0103?", "In which country did Martin Luther start the Protestant Reformation?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 cl\u0103direa Reichstag, cu cupola de sticl\u0103?", "In which country is the Reichstag building, with its glass dome?"],
    ["Din ce \u021Bar\u0103 sunt firmele Adidas \u0219i Puma?", "Which country are the Adidas and Puma companies from?"],
    ["\xCEn ce \u021Bar\u0103 se afla punctul de trecere Checkpoint Charlie?", "In which country was the Checkpoint Charlie border crossing?"],
    ["Din ce \u021Bar\u0103 sunt m\u0103rcile de ma\u0219ini Porsche \u0219i Audi?", "Which country are the Porsche and Audi car brands from?"],
    ["Din ce \u021Bar\u0103 era scriitorul Johann Wolfgang von Goethe, autorul lui \u201EFaust\u201D?", "Which country was the writer Johann Wolfgang von Goethe, author of \u201CFaust\u201D, from?"],
    ["Din ce \u021Bar\u0103 sunt tenismenii Boris Becker \u0219i Steffi Graf?", "Which country are the tennis players Boris Becker and Steffi Graf from?"],
    ["Din ce \u021Bar\u0103 era fotbalistul Franz Beckenbauer, \u201EKaiserul\u201D?", "Which country was the footballer Franz Beckenbauer, \u201CDer Kaiser\u201D, from?"],
    ["Din ce \u021Bar\u0103 este forma\u021Bia rock Scorpions, cu piesa \u201EWind of Change\u201D?", "Which country is the rock band Scorpions, of \u201CWind of Change\u201D, from?"],
    ["\xCEn ce \u021Bar\u0103 exist\u0103 autostr\u0103zi (Autobahn) f\u0103r\u0103 limit\u0103 de vitez\u0103 pe unele por\u021Biuni?", "In which country do some motorway (Autobahn) stretches have no speed limit?"],
    ["\xCEn ce \u021Bar\u0103 se joac\u0103 liga de fotbal Bundesliga?", "In which country is the Bundesliga football league played?"],
    ["Din ce \u021Bar\u0103 era Karl Benz, care a construit primul automobil?", "Which country was Karl Benz, who built the first car, from?"],
    ["Din ce \u021Bar\u0103 era Wilhelm R\xF6ntgen, care a descoperit razele X?", "Which country was Wilhelm R\xF6ntgen, who discovered X-rays, from?"],
    ["Din ce \u021Bar\u0103 este fotomodelul Heidi Klum?", "Which country is the model Heidi Klum from?"],
    ["Din ce \u021Bar\u0103 sunt ursule\u021Bii guma\u021Bi Haribo?", "Which country are Haribo gummy bears from?"],
    ["Din ce \u021Bar\u0103 este compania aerian\u0103 Lufthansa?", "Which country is the airline Lufthansa from?"],
    ["Din ce \u021Bar\u0103 sunt firmele Siemens \u0219i Bosch?", "Which country are Siemens and Bosch from?"],
    ["Din ce \u021Bar\u0103 provine currywurst, c\xE2rnatul cu sos de ketchup \u0219i curry?", "Which country does currywurst, the sausage with curry ketchup, come from?"],
    ["Din ce \u021Bar\u0103 provine tortul P\u0103durea Neagr\u0103, cu cire\u0219e \u0219i fri\u0219c\u0103?", "Which country does Black Forest gateau, with cherries and cream, come from?"],
    ["Din ce \u021Bar\u0103 sunt magazinele Lidl \u0219i Kaufland?", "Which country are the Lidl and Kaufland stores from?"],
    ["Din ce \u021Bar\u0103 este forma\u021Bia Rammstein?", "Which country is the band Rammstein from?"],
    ["Din ce \u021Bar\u0103 era duo-ul Modern Talking, cu piesa \u201ECheri Cheri Lady\u201D?", "Which country was the duo Modern Talking, known for \u201CCheri Cheri Lady\u201D, from?"],
    ["Din ce \u021Bar\u0103 este crema Nivea?", "Which country is Nivea cream from?"],
    ["Din ce \u021Bar\u0103 este firma Dr. Oetker, cu praful de copt \u0219i budincile ei?", "Which country is Dr. Oetker, known for baking powder and puddings, from?"],
    ["Din ce \u021Bar\u0103 era Karl Marx, autorul \u201EManifestului comunist\u201D?", "Which country was Karl Marx, author of \u201CThe Communist Manifesto\u201D, from?"],
    ["Din ce \u021Bar\u0103 este firma Bayer, care a lansat aspirina?", "Which country is Bayer, the company that launched aspirin, from?"],
    ["Din ce \u021Bar\u0103 este Hans Zimmer, compozitorul muzicii din \u201ERegele Leu\u201D \u0219i \u201EGladiatorul\u201D?", "Which country is Hans Zimmer, composer of the music for \u201CThe Lion King\u201D and \u201CGladiator\u201D, from?"],
    ["Din ce \u021Bar\u0103 sunt juc\u0103riile Playmobil?", "Which country are Playmobil toys from?"],
    ["Din ce \u021Bar\u0103 sunt sandalele Birkenstock?", "Which country are Birkenstock sandals from?"],
    ["Din ce \u021Bar\u0103 este ciocolata p\u0103trat\u0103 Ritter Sport?", "Which country is the square Ritter Sport chocolate from?"],
    ["Din ce \u021Bar\u0103 provine Stollen, cozonacul de Cr\u0103ciun acoperit cu zah\u0103r pudr\u0103?", "Which country does Stollen, the Christmas bread covered in icing sugar, come from?"],
    ["Ce \u021Bar\u0103 s-a reunificat \xEEn 1990, dup\u0103 ce fusese \xEEmp\u0103r\u021Bit\u0103 \xEEn Est \u0219i Vest?", "Which country was reunified in 1990 after being divided into East and West?"],
    ["Din ce \u021Bar\u0103 provine Bratwurst, c\xE2rnatul fript servit cu mu\u0219tar?", "Which country does Bratwurst, the grilled sausage served with mustard, come from?"]
  ],
  AT: [
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut Mozart?", "In which country was Mozart born?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Palatul Sch\xF6nbrunn?", "In which country is Sch\xF6nbrunn Palace?"],
    ["\xCEn ce \u021Bar\u0103 a tr\u0103it Sissi, \xEEmp\u0103r\u0103teasa?", "In which country did Sisi, the empress, live?"],
    ["\xCEn ce \u021Bar\u0103 a fost compus valsul \u201EDun\u0103rea albastr\u0103\u201D, de Johann Strauss?", "In which country was the waltz \u201CThe Blue Danube\u201D, by Johann Strauss, composed?"],
    ["\xCEn ce \u021Bar\u0103 se petrece filmul \u201ESunetul muzicii\u201D?", "In which country is the film \u201CThe Sound of Music\u201D set?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 tabloul \u201ES\u0103rutul\u201D de Gustav Klimt, \xEEn Palatul Belvedere?", "In which country is Gustav Klimt\u2019s painting \u201CThe Kiss\u201D, in the Belvedere Palace?"],
    ["Din ce \u021Bar\u0103 provine tortul Sacher?", "Which country does the Sacher torte come from?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut actorul Arnold Schwarzenegger?", "In which country was the actor Arnold Schwarzenegger born?"],
    ["Din ce \u021Bar\u0103 este firma de b\u0103uturi energizante Red Bull?", "Which country is the energy drink company Red Bull from?"],
    ["Din ce \u021Bar\u0103 provine \u0219ni\u021Belul vienez?", "Which country does the Wiener schnitzel come from?"],
    ["\xCEn ce \u021Bar\u0103 a tr\u0103it \u0219i a lucrat Sigmund Freud, fondatorul psihanalizei?", "In which country did Sigmund Freud, the founder of psychoanalysis, live and work?"],
    ["Din ce \u021Bar\u0103 este firma de cristale Swarovski?", "Which country is the Swarovski crystal company from?"],
    ["Din ce \u021Bar\u0103 provine strudelul cu mere, Apfelstrudel?", "Which country does apple strudel, Apfelstrudel, come from?"],
    ["Din ce \u021Bar\u0103 provin bomboanele Mozartkugeln, cu chipul lui Mozart pe ambalaj?", "Which country do Mozartkugeln, the chocolates with Mozart\u2019s face on the wrapper, come from?"],
    ["Din ce \u021Bar\u0103 provine desertul Kaiserschmarrn, cl\u0103tita m\u0103run\u021Bit\u0103 cu stafide?", "Which country does Kaiserschmarrn, the torn pancake with raisins, come from?"],
    ["\xCEn ce \u021Bar\u0103 are loc Concertul de Anul Nou cu valsuri de Strauss, transmis la televizor \xEEn toat\u0103 lumea?", "In which country is the New Year\u2019s Concert of Strauss waltzes, broadcast on TV around the world, held?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut Marie Antoinette, viitoarea regin\u0103 a Fran\u021Bei?", "In which country was Marie Antoinette, the future queen of France, born?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 \u0218coala Spaniol\u0103 de C\u0103l\u0103rie, cu caii ei albi lipi\u021Bani?", "In which country is the Spanish Riding School, with its white Lipizzaner horses?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut compozitorul Franz Schubert?", "In which country was the composer Franz Schubert born?"],
    ["Din ce \u021Bar\u0103 era \xEEmp\u0103r\u0103teasa Maria Tereza, din familia de Habsburg?", "Which country was the Habsburg empress Maria Theresa from?"],
    ["Din ce \u021Bar\u0103 provine Tafelspitz, carnea de vit\u0103 fiart\u0103, servit\u0103 cu hrean?", "Which country does Tafelspitz, boiled beef served with horseradish, come from?"]
  ],
  CH: [
    ["Din ce \u021Bar\u0103 este tenismanul Roger Federer?", "Which country is the tennis player Roger Federer from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 sediul Crucii Ro\u0219ii?", "In which country is the headquarters of the Red Cross?"],
    ["Din ce \u021Bar\u0103 este ciocolata Toblerone?", "Which country is Toblerone chocolate from?"],
    ["Din ce \u021Bar\u0103 sunt ceasurile Rolex \u0219i Swatch?", "Which country are Rolex and Swatch watches from?"],
    ["Din ce \u021Bar\u0103 provine br\xE2nza Emmentaler, cea cu g\u0103uri?", "Which country does Emmental, the cheese with holes, come from?"],
    ["\xCEn ce \u021Bar\u0103 tr\u0103ie\u0219te Heidi, feti\u021Ba din mun\u021Bi din cartea lui Johanna Spyri?", "In which country does Heidi, the mountain girl from Johanna Spyri\u2019s book, live?"],
    ["Wilhelm Tell, arca\u0219ul care a nimerit m\u0103rul de pe capul fiului s\u0103u, e eroul c\u0103rei \u021B\u0103ri?", "William Tell, the archer who shot an apple off his son\u2019s head, is the hero of which country?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 sediul FIFA?", "In which country is the headquarters of FIFA?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 sediul Comitetului Olimpic Interna\u021Bional?", "In which country is the headquarters of the International Olympic Committee?"],
    ["Din ce \u021Bar\u0103 provine ciocolata Lindt?", "Which country does Lindt chocolate come from?"],
    ["\xCEn ce \u021Bar\u0103 se \u021Bine anual Forumul Economic Mondial, \xEEntr-o sta\u021Biune de schi?", "In which country is the World Economic Forum held every year, in a ski resort?"],
    ["Din ce \u021Bar\u0103 provine c\xE2inele Saint Bernard, salvatorul din mun\u021Bi?", "Which country does the Saint Bernard, the mountain rescue dog, come from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 sta\u021Biunea de lux St. Moritz?", "In which country is the luxury resort of St. Moritz?"],
    ["Din ce \u021Bar\u0103 este firma Nestl\xE9?", "Which country is Nestl\xE9 from?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 francul, cu cuv\xE2ntul \u201EHelvetia\u201D scris pe monede?", "Which country\u2019s currency is the franc, with the word \u201CHelvetia\u201D on its coins?"],
    ["Din ce \u021Bar\u0103 provine fondue, br\xE2nza topit\u0103 \xEEn care se \xEEnmoaie p\xE2inea?", "Which country does fondue, melted cheese for dipping bread, come from?"],
    ["Din ce \u021Bar\u0103 provine r\xF6sti, pl\u0103cinta de cartofi ra\u0219i pr\u0103ji\u021Bi?", "Which country does r\xF6sti, the fried grated potato cake, come from?"],
    ["Din ce \u021Bar\u0103 provine musli, inventat de un medic?", "Which country does muesli, invented by a doctor, come from?"],
    ["Ce \u021Bar\u0103 are patru limbi na\u021Bionale: germana, franceza, italiana \u0219i retoromana?", "Which country has four national languages: German, French, Italian and Romansh?"],
    ["Din ce \u021Bar\u0103 vin solda\u021Bii din garda care \xEEl p\u0103ze\u0219te pe Pap\u0103?", "Which country do the soldiers of the guard that protects the Pope come from?"],
    ["Din ce \u021Bar\u0103 sunt bricegele ro\u0219ii Victorinox?", "Which country are the red Victorinox pocket knives from?"],
    ["Din ce \u021Bar\u0103 este c\xE2nt\u0103re\u021Bul DJ BoBo?", "Which country is the singer DJ BoBo from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 sediul CERN, centrul cu cel mai mare accelerator de particule din lume?", "In which country is the headquarters of CERN, home of the world\u2019s largest particle accelerator?"],
    ["Din ce \u021Bar\u0103 provine br\xE2nza Gruy\xE8re?", "Which country does Gruy\xE8re cheese come from?"],
    ["Din ce \u021Bar\u0103 provine raclette, br\xE2nza topit\u0103 r\u0103zuit\u0103 peste cartofi?", "Which country does raclette, melted cheese scraped over potatoes, come from?"],
    ["Din ce \u021Bar\u0103 era George de Mestral, inventatorul ariciului (Velcro)?", "Which country was George de Mestral, the inventor of Velcro, from?"],
    ["Din ce \u021Bar\u0103 sunt ceasurile Omega \u0219i Tissot?", "Which country are Omega and Tissot watches from?"]
  ],
  GR: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Acropola?", "In which country is the Acropolis?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 templul Partenon?", "In which country is the Parthenon temple?"],
    ["\xCEn ce \u021Bar\u0103 au avut loc Jocurile Olimpice antice?", "In which country were the ancient Olympic Games held?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 insula Santorini, cu casele albe \u0219i cupolele albastre?", "In which country is the island of Santorini, with its white houses and blue domes?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Muntele Olimp, casa zeilor din legende?", "In which country is Mount Olympus, home of the gods in legend?"],
    ["\xCEn ce \u021Bar\u0103 au tr\u0103it filozofii Socrate, Platon \u0219i Aristotel?", "In which country did the philosophers Socrates, Plato and Aristotle live?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 palatul Knossos din Creta, legat de legenda Minotaurului?", "In which country is the palace of Knossos on Crete, linked to the legend of the Minotaur?"],
    ["\xCEn ce \u021Bar\u0103 se afla oracolul de la Delfi?", "In which country was the Oracle of Delphi?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 m\u0103n\u0103stirile Meteora, construite pe v\xE2rful st\xE2ncilor?", "In which country are the Meteora monasteries, built on top of rock pillars?"],
    ["Din ce \u021Bar\u0103 provine br\xE2nza feta?", "Which country does feta cheese come from?"],
    ["Proba de maraton \xEE\u0219i trage numele de la o localitate din ce \u021Bar\u0103?", "The marathon race is named after a town in which country?"],
    ["Zeus era regele zeilor \xEEn mitologia c\u0103rei \u021B\u0103ri antice?", "Zeus was king of the gods in the mythology of which ancient country?"],
    ["Din ce \u021Bar\u0103 face parte insula Creta?", "Which country does the island of Crete belong to?"],
    ["Din ce \u021Bar\u0103 face parte insula Corfu?", "Which country does the island of Corfu belong to?"],
    ["Din ce \u021Bar\u0103 face parte insula Mykonos, cu morile ei de v\xE2nt?", "Which country does the island of Mykonos, with its windmills, belong to?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Muntele Athos, cu m\u0103n\u0103stirile lui?", "In which country is Mount Athos, with its monasteries?"],
    ["Pe insula Rodos se afla Colosul, una dintre cele 7 minuni ale lumii antice. Din ce \u021Bar\u0103 face parte insula azi?", "The Colossus, one of the 7 wonders of the ancient world, stood on Rhodes. Which country does the island belong to today?"],
    ["Din ce \u021Bar\u0103 provine b\u0103utura anisat\u0103 ouzo?", "Which country does the aniseed drink ouzo come from?"],
    ["Matematicianul Pitagora s-a n\u0103scut pe insula Samos. Din ce \u021Bar\u0103 face parte insula azi?", "The mathematician Pythagoras was born on Samos. Which country is the island part of today?"],
    ["Hipocrate, \u201Ep\u0103rintele medicinei\u201D, s-a n\u0103scut pe insula Kos. Din ce \u021Bar\u0103 face parte insula azi?", "Hippocrates, \u201Cthe father of medicine\u201D, was born on Kos. Which country is the island part of today?"],
    ["Din ce \u021Bar\u0103 sunt echipele de fotbal Olympiacos \u0219i Panathinaikos?", "Which country are the football clubs Olympiacos and Panathinaikos from?"],
    ["Din ce \u021Bar\u0103 provine frig\u0103ruia souvlaki?", "Which country does souvlaki, the meat skewer, come from?"],
    ["Din ce \u021Bar\u0103 provine pl\u0103cinta cu spanac spanakopita?", "Which country does spanakopita, the spinach pie, come from?"],
    ["Din ce \u021Bar\u0103 provine tzatziki, sosul de iaurt cu castravete \u0219i usturoi?", "Which country does tzatziki, the yogurt, cucumber and garlic dip, come from?"],
    ["Din ce \u021Bar\u0103 provine gyros, carnea fript\u0103 pe rotisor \u0219i servit\u0103 \xEEn pit\u0103?", "Which country does gyros, meat from a vertical spit served in pita, come from?"],
    ["Din ce \u021Bar\u0103 face parte insula Thassos?", "Which country does the island of Thassos belong to?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 peninsula Halkidiki, cu trei \u201Edegete\u201D \xEEntinse \xEEn mare?", "In which country is the Halkidiki peninsula, with three \u201Cfingers\u201D reaching into the sea?"],
    ["Din ce \u021Bar\u0103 face parte insula Zakynthos?", "Which country does the island of Zakynthos belong to?"],
    ["Din ce \u021Bar\u0103 este dansul sirtaki, din filmul \u201EZorba\u201D?", "Which country is the sirtaki, the dance from the film \u201CZorba\u201D, from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Termopile, unde au luptat cei 300 de spartani ai lui Leonidas?", "In which country is Thermopylae, where Leonidas and his 300 Spartans fought?"],
    ["Din ce \u021Bar\u0103 face parte insula Itaca, casa lui Ulise din \u201EOdiseea\u201D?", "Which country does Ithaca, the home of Odysseus in the \u201COdyssey\u201D, belong to?"],
    ["Ce \u021Bar\u0103 folosea drahma \xEEnainte de euro?", "Which country used the drachma before the euro?"]
  ],
  NL: [
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut pictorul Vincent van Gogh?", "In which country was the painter Vincent van Gogh born?"],
    ["Care \u021Bar\u0103 e cunoscut\u0103 pentru morile de v\xE2nt \u0219i c\xE2mpurile de lalele?", "Which country is famous for windmills and tulip fields?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 casa \xEEn care s-a ascuns Anne Frank?", "In which country is the house where Anne Frank hid?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut pictorul Rembrandt?", "In which country was the painter Rembrandt born?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 gr\u0103dina de flori Keukenhof?", "In which country is the Keukenhof flower garden?"],
    ["Din ce \u021Bar\u0103 provin br\xE2nzeturile Gouda \u0219i Edam?", "Which country do Gouda and Edam cheeses come from?"],
    ["Din ce \u021Bar\u0103 sunt sabo\u021Bii tradi\u021Bionali din lemn?", "Which country are the traditional wooden clogs from?"],
    ["Din ce \u021Bar\u0103 este pilotul de Formula 1 Max Verstappen?", "Which country is the Formula 1 driver Max Verstappen from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Curtea Interna\u021Bional\u0103 de Justi\u021Bie?", "In which country is the International Court of Justice?"],
    ["Din ce \u021Bar\u0103 este firma Philips?", "Which country is the Philips company from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Rijksmuseum, cu tablourile lui Rembrandt?", "In which country is the Rijksmuseum, with Rembrandt\u2019s paintings?"],
    ["Din ce \u021Bar\u0103 era fotbalistul Johan Cruyff?", "Which country was the footballer Johan Cruyff from?"],
    ["\xCEn ce \u021Bar\u0103 sunt mai multe biciclete dec\xE2t oameni?", "In which country are there more bicycles than people?"],
    ["Din ce \u021Bar\u0103 era pictorul Johannes Vermeer, autorul tabloului \u201EFata cu cercel de perl\u0103\u201D?", "Which country was the painter Johannes Vermeer, author of \u201CGirl with a Pearl Earring\u201D, from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 aproape un sfert din teritoriu sub nivelul m\u0103rii, ap\u0103rat de diguri?", "In which country is about a quarter of the land below sea level, protected by dikes?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Muzeul Van Gogh?", "In which country is the Van Gogh Museum?"],
    ["\xCEn ce \u021Bar\u0103 se \xEEmbrac\u0103 toat\u0103 lumea \xEEn portocaliu de Ziua Regelui?", "In which country does everyone dress in orange on King\u2019s Day?"],
    ["Din ce \u021Bar\u0103 este berea Heineken?", "Which country is Heineken beer from?"],
    ["Din ce \u021Bar\u0103 provin napolitanele stroopwafels, cu sirop de caramel?", "Which country do stroopwafels, the caramel syrup waffles, come from?"],
    ["Din ce \u021Bar\u0103 este DJ-ul Ti\xEBsto?", "Which country is the DJ Ti\xEBsto from?"],
    ["Din ce \u021Bar\u0103 provin bitterballen, bilutele pr\u0103jite servite la bere?", "Which country do bitterballen, the fried balls served with beer, come from?"],
    ["\xCEn ce \u021Bar\u0103 a ap\u0103rut emisiunea \u201EBig Brother\u201D?", "In which country did the TV show \u201CBig Brother\u201D begin?"],
    ["Din ce \u021Bar\u0103 este site-ul de rezerv\u0103ri Booking.com?", "Which country is the travel site Booking.com from?"],
    ["Din ce \u021Bar\u0103 este compania aerian\u0103 KLM?", "Which country is the airline KLM from?"],
    ["Din ce \u021Bar\u0103 este DJ-ul Armin van Buuren?", "Which country is the DJ Armin van Buuren from?"],
    ["Din ce \u021Bar\u0103 era pictorul Piet Mondrian, cu tablourile lui din p\u0103trate ro\u0219ii, galbene \u0219i albastre?", "Which country was Piet Mondrian, painter of red, yellow and blue squares, from?"],
    ["Din ce \u021Bar\u0103 este forma\u021Bia Vengaboys, cu piesa \u201EBoom, Boom, Boom, Boom!!\u201D?", "Which country is the band Vengaboys, known for \u201CBoom, Boom, Boom, Boom!!\u201D, from?"],
    ["Din ce \u021Bar\u0103 este iepura\u0219a Miffy, din c\u0103r\u021Bile pentru copii?", "Which country is Miffy, the little rabbit from the children\u2019s books, from?"],
    ["Din ce \u021Bar\u0103 provin poffertjes, cl\u0103titele mici \u0219i pufoase cu zah\u0103r pudr\u0103?", "Which country do poffertjes, small fluffy pancakes with icing sugar, come from?"],
    ["Ce \u021Bar\u0103 folosea guldenul \xEEnainte de euro?", "Which country used the guilder before the euro?"]
  ],
  BE: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Atomium, cl\u0103direa \xEEn form\u0103 de atom?", "In which country is the Atomium, the atom-shaped building?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 statuia Manneken Pis?", "In which country is the Manneken Pis statue?"],
    ["Din ce \u021Bar\u0103 sunt benzile desenate cu Tintin?", "Which country do the Tintin comics come from?"],
    ["Din ce \u021Bar\u0103 sunt \u0218trumpfii, personajele albastre de desene animate?", "Which country do the Smurfs, the little blue cartoon characters, come from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 pia\u021Ba Grand-Place?", "In which country is the Grand-Place square?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 sediul NATO \u0219i cel al Comisiei Europene?", "In which country are the headquarters of NATO and of the European Commission?"],
    ["Din ce \u021Bar\u0103 provin vafele de Li\xE8ge?", "Which country do Li\xE8ge waffles come from?"],
    ["\xCEn ce \u021Bar\u0103 a avut loc ultima b\u0103t\u0103lie a lui Napoleon, din 1815?", "In which country did Napoleon\u2019s last battle, in 1815, take place?"],
    ["Din ce \u021Bar\u0103 este detectivul Hercule Poirot, din c\u0103r\u021Bile Agathei Christie?", "Which country is the detective Hercule Poirot, from Agatha Christie\u2019s books, from?"],
    ["Din ce \u021Bar\u0103 este actorul Jean-Claude Van Damme?", "Which country is the actor Jean-Claude Van Damme from?"],
    ["Din ce \u021Bar\u0103 sunt ciocolatele Godiva \u0219i Leonidas?", "Which country are Godiva and Leonidas chocolates from?"],
    ["Din ce \u021Bar\u0103 este c\xE2nt\u0103re\u021Bul Stromae?", "Which country is the singer Stromae from?"],
    ["Din ce \u021Bar\u0103 provine m\xE2ncarea de midii cu cartofi pr\u0103ji\u021Bi, \u201Emoules-frites\u201D?", "Which country does \u201Cmoules-frites\u201D, mussels with fries, come from?"],
    ["Ce \u021Bar\u0103 are trei limbi oficiale: neerlandeza, franceza \u0219i germana?", "Which country has three official languages: Dutch, French and German?"],
    ["\xCEn ce \u021Bar\u0103 are loc festivalul de muzic\u0103 electronic\u0103 Tomorrowland?", "In which country is the main Tomorrowland electronic music festival held?"],
    ["Din ce \u021Bar\u0103 era Morris, desenatorul care l-a creat pe Lucky Luke?", "Which country was Morris, the cartoonist who created Lucky Luke, from?"],
    ["Din ce \u021Bar\u0103 este berea Stella Artois?", "Which country is Stella Artois beer from?"],
    ["Din ce \u021Bar\u0103 este berea Leffe, numit\u0103 dup\u0103 o m\u0103n\u0103stire?", "Which country is Leffe beer, named after an abbey, from?"]
  ],
  PT: [
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut Cristiano Ronaldo?", "In which country was Cristiano Ronaldo born?"],
    ["Din ce \u021Bar\u0103 era navigatorul Vasco da Gama, primul care a ajuns pe mare \xEEn India?", "Which country was the navigator Vasco da Gama, the first to reach India by sea, from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Turnul Bel\xE9m?", "In which country is Bel\xE9m Tower?"],
    ["Din ce \u021Bar\u0103 provine muzica fado?", "Which country does fado music come from?"],
    ["Din ce \u021Bar\u0103 face parte insula Madeira?", "Which country does the island of Madeira belong to?"],
    ["Din ce \u021Bar\u0103 fac parte Insulele Azore?", "Which country do the Azores islands belong to?"],
    ["Din ce \u021Bar\u0103 provin pr\u0103jiturile pastel de nata?", "Which country do pastel de nata custard tarts come from?"],
    ["Din ce \u021Bar\u0103 este antrenorul Jos\xE9 Mourinho?", "Which country is the football manager Jos\xE9 Mourinho from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 regiunea Algarve, cu plajele \u0219i st\xE2ncile ei?", "In which country is the Algarve, with its beaches and cliffs?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut navigatorul Magellan?", "In which country was the navigator Magellan born?"],
    ["Din ce \u021Bar\u0103 este fotbalistul Lu\xEDs Figo?", "Which country is the footballer Lu\xEDs Figo from?"],
    ["Din ce \u021Bar\u0103 provine sandvi\u0219ul francesinha?", "Which country does the francesinha sandwich come from?"],
    ["Brazilia a fost colonia c\u0103rei \u021B\u0103ri?", "Brazil was a colony of which country?"],
    ["Ce \u021Bar\u0103 are grani\u021B\u0103 doar cu Spania?", "Which country shares a land border only with Spain?"],
    ["Un coco\u0219 negru, pictat cu inimi \u0219i flori, e simbolul c\u0103rei \u021B\u0103ri?", "A black rooster painted with hearts and flowers is a symbol of which country?"],
    ["\xCEn ce \u021Bar\u0103 a avut loc \xEEn 1974 Revolu\u021Bia Garoafelor?", "In which country did the Carnation Revolution take place in 1974?"],
    ["\xCEn ce \u021Bar\u0103 sunt cl\u0103dirile decorate cu azulejos, pl\u0103cile de faian\u021B\u0103 albastre cu alb?", "Which country is famous for buildings decorated with azulejos, blue-and-white tiles?"],
    ["Din ce \u021Bar\u0103 provine vinul t\xE2n\u0103r \u201Evinho verde\u201D?", "Which country does the young wine \u201Cvinho verde\u201D come from?"],
    ["Despre buc\u0103t\u0103ria c\u0103rei \u021B\u0103ri se spune c\u0103 are c\xE2te o re\u021Bet\u0103 de cod (bacalhau) pentru fiecare zi din an?", "Which country\u2019s cuisine is said to have a salt cod (bacalhau) recipe for every day of the year?"],
    ["Din ce \u021Bar\u0103 era Jos\xE9 Saramago, autorul romanului \u201EEseu despre orbire\u201D?", "Which country was Jos\xE9 Saramago, author of the novel \u201CBlindness\u201D, from?"],
    ["Din ce \u021Bar\u0103 provine caldo verde, supa de cartofi cu varz\u0103 verde?", "Which country does caldo verde, potato and kale soup, come from?"]
  ],
  IE: [
    ["Sf\xE2ntul Patrick este sf\xE2ntul patron al c\u0103rei \u021B\u0103ri?", "Saint Patrick is the patron saint of which country?"],
    ["Din ce \u021Bar\u0103 este berea neagr\u0103 Guinness?", "Which country is Guinness stout from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 St\xE2ncile Moher?", "In which country are the Cliffs of Moher?"],
    ["Din ce \u021Bar\u0103 este forma\u021Bia U2?", "Which country is the band U2 from?"],
    ["Trifoiul (shamrock) e simbolul c\u0103rei \u021B\u0103ri?", "The shamrock is the symbol of which country?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut Bram Stoker, autorul romanului \u201EDracula\u201D?", "In which country was Bram Stoker, author of \u201CDracula\u201D, born?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut scriitorul Oscar Wilde?", "In which country was the writer Oscar Wilde born?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut James Joyce, autorul romanului \u201EUlise\u201D?", "In which country was James Joyce, author of \u201CUlysses\u201D, born?"],
    ["Din ce \u021Bar\u0103 este forma\u021Bia The Cranberries?", "Which country is the band The Cranberries from?"],
    ["Din ce \u021Bar\u0103 este forma\u021Bia Westlife?", "Which country is the band Westlife from?"],
    ["Care \u021Bar\u0103 e supranumit\u0103 \u201EInsula de Smarald\u201D?", "Which country is nicknamed \u201Cthe Emerald Isle\u201D?"],
    ["Din ce \u021Bar\u0103 este compania aerian\u0103 low-cost Ryanair?", "Which country is the low-cost airline Ryanair from?"],
    ["Din legendele c\u0103rei \u021B\u0103ri vin spiridu\u0219ii leprechaun, cu oala lor cu aur?", "Which country\u2019s legends do leprechauns, with their pots of gold, come from?"],
    ["Ce \u021Bar\u0103 are ca simbol oficial o harp\u0103?", "Which country has a harp as its official emblem?"],
    ["Din ce \u021Bar\u0103 este lichiorul Baileys?", "Which country is Baileys liqueur from?"],
    ["Din ce \u021Bar\u0103 este whiskey-ul Jameson?", "Which country is Jameson whiskey from?"],
    ["Din ce \u021Bar\u0103 este c\xE2nt\u0103rea\u021Ba Enya?", "Which country is the singer Enya from?"],
    ["Din ce \u021Bar\u0103 era c\xE2nt\u0103rea\u021Ba Sin\xE9ad O\u2019Connor, cu piesa \u201ENothing Compares 2 U\u201D?", "Which country was Sin\xE9ad O\u2019Connor, the singer of \u201CNothing Compares 2 U\u201D, from?"],
    ["Din ce \u021Bar\u0103 este actorul Cillian Murphy, din \u201EOppenheimer\u201D \u0219i \u201EPeaky Blinders\u201D?", "Which country is Cillian Murphy, the actor from \u201COppenheimer\u201D and \u201CPeaky Blinders\u201D, from?"],
    ["Din ce \u021Bar\u0103 este c\xE2nt\u0103re\u021Bul Hozier, cu piesa \u201ETake Me to Church\u201D?", "Which country is Hozier, the singer of \u201CTake Me to Church\u201D, from?"],
    ["Din ce \u021Bar\u0103 era Jonathan Swift, autorul \u201EC\u0103l\u0103toriilor lui Gulliver\u201D?", "Which country was Jonathan Swift, author of \u201CGulliver\u2019s Travels\u201D, from?"],
    ["Din ce \u021Bar\u0103 au plecat peste un milion de oameni \xEEn anii 1840, din cauza foametei cartofilor?", "Which country did over a million people leave in the 1840s because of the potato famine?"]
  ],
  SE: [
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut Alfred Nobel, cel care a creat Premiile Nobel?", "In which country was Alfred Nobel, founder of the Nobel Prizes, born?"],
    ["Din ce \u021Bar\u0103 este forma\u021Bia ABBA?", "Which country is the band ABBA from?"],
    ["Din ce \u021Bar\u0103 este firma de mobil\u0103 IKEA?", "Which country is the furniture company IKEA from?"],
    ["Din ce \u021Bar\u0103 este marca de ma\u0219ini Volvo?", "Which country is the Volvo car brand from?"],
    ["Din ce \u021Bar\u0103 era Astrid Lindgren, autoarea c\u0103r\u021Bilor cu Pippi \u0218ose\u021Bica?", "Which country was Astrid Lindgren, author of the Pippi Longstocking books, from?"],
    ["Din ce \u021Bar\u0103 este fotbalistul Zlatan Ibrahimovi\u0107?", "Which country is the footballer Zlatan Ibrahimovi\u0107 from?"],
    ["Din ce \u021Bar\u0103 este activista pentru clim\u0103 Greta Thunberg?", "Which country is the climate activist Greta Thunberg from?"],
    ["Din ce \u021Bar\u0103 este aplica\u021Bia de muzic\u0103 Spotify?", "Which country is the Spotify music app from?"],
    ["Din ce \u021Bar\u0103 este tenismanul Bj\xF6rn Borg?", "Which country is the tennis player Bj\xF6rn Borg from?"],
    ["Din ce \u021Bar\u0103 era astronomul Anders Celsius, dup\u0103 care e numit\u0103 scara de temperatur\u0103?", "Which country was the astronomer Anders Celsius, after whom the temperature scale is named, from?"],
    ["Din ce \u021Bar\u0103 este firma de haine H&M?", "Which country is the clothing company H&M from?"],
    ["Din ce \u021Bar\u0103 era DJ-ul Avicii?", "Which country was the DJ Avicii from?"],
    ["\xCEn ce \u021Bar\u0103 a fost creat jocul Minecraft?", "In which country was the game Minecraft created?"],
    ["Din ce \u021Bar\u0103 este firma de telecomunica\u021Bii Ericsson?", "Which country is the telecommunications company Ericsson from?"],
    ["Din ce \u021Bar\u0103 este forma\u021Bia Roxette?", "Which country is the band Roxette from?"],
    ["Din ce \u021Bar\u0103 provin chiftelele k\xF6ttbullar, servite cu gem de meri\u0219oare?", "Which country do k\xF6ttbullar meatballs, served with lingonberry jam, come from?"],
    ["Din ce \u021Bar\u0103 provine heringul fermentat surstr\xF6mming, cu miros foarte puternic?", "Which country does surstr\xF6mming, the very smelly fermented herring, come from?"],
    ["Din ce \u021Bar\u0103 provin melcii cu scor\u021Bi\u0219oar\u0103 kanelbullar?", "Which country do kanelbullar cinnamon buns come from?"],
    ["Din ce \u021Bar\u0103 este forma\u021Bia Europe, cu piesa \u201EThe Final Countdown\u201D?", "Which country is Europe, the band behind \u201CThe Final Countdown\u201D, from?"],
    ["Din ce \u021Bar\u0103 este forma\u021Bia Ace of Base, cu piesa \u201EAll That She Wants\u201D?", "Which country is Ace of Base, the band behind \u201CAll That She Wants\u201D, from?"],
    ["Din ce \u021Bar\u0103 era actri\u021Ba Greta Garbo?", "Which country was the actress Greta Garbo from?"],
    ["Din ce \u021Bar\u0103 era Selma Lagerl\xF6f, autoarea c\u0103r\u021Bii despre Nils Holgersson, b\u0103iatul care zboar\u0103 cu g\xE2\u0219tele?", "Which country was Selma Lagerl\xF6f, author of the book about Nils Holgersson, the boy who flies with the geese, from?"],
    ["\xCEn ce \u021Bar\u0103 a fost creat jocul \u201ECandy Crush Saga\u201D?", "In which country was King, the company behind \u201CCandy Crush Saga\u201D, founded?"],
    ["Din ce \u021Bar\u0103 sunt camioanele Scania?", "Which country are Scania trucks from?"],
    ["Din ce \u021Bar\u0103 este vodca Absolut?", "Which country is Absolut vodka from?"],
    ["\xCEn ce \u021Bar\u0103 s-a \xEEnfiin\u021Bat firma Tetra Pak, care face cutiile de carton pentru lapte \u0219i suc?", "In which country was Tetra Pak, the maker of milk and juice cartons, founded?"],
    ["\xCEn ce \u021Bar\u0103 s-a \xEEnfiin\u021Bat firma de cosmetice Oriflame?", "In which country was the cosmetics company Oriflame founded?"],
    ["Din ce \u021Bar\u0103 este marca de electrocasnice Electrolux?", "Which country is the appliance brand Electrolux from?"],
    ["Din ce \u021Bar\u0103 vine \u201Efika\u201D, pauza de cafea cu ceva dulce?", "Which country does \u201Cfika\u201D, the coffee break with something sweet, come from?"]
  ],
  NO: [
    ["Din ce \u021Bar\u0103 era Edvard Munch, pictorul tabloului \u201E\u021Aip\u0103tul\u201D?", "Which country was Edvard Munch, painter of \u201CThe Scream\u201D, from?"],
    ["Din ce \u021Bar\u0103 era Roald Amundsen, primul om care a ajuns la Polul Sud?", "Which country was Roald Amundsen, the first person to reach the South Pole, from?"],
    ["Din ce \u021Bar\u0103 este fotbalistul Erling Haaland?", "Which country is the footballer Erling Haaland from?"],
    ["\xCEn ce \u021Bar\u0103 se decerneaz\u0103 Premiul Nobel pentru Pace?", "In which country is the Nobel Peace Prize awarded?"],
    ["Din ce \u021Bar\u0103 face parte arhipelagul Svalbard, cu ur\u0219ii polari?", "Which country does the Svalbard archipelago, with its polar bears, belong to?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Nordkapp, pe care \xEEl viziteaz\u0103 turi\u0219tii ca \u201Ecel mai nordic punct al Europei\u201D?", "In which country is Nordkapp, visited as \u201Cthe northernmost point of Europe\u201D?"],
    ["Din ce \u021Bar\u0103 este forma\u021Bia a-ha, cu piesa \u201ETake On Me\u201D?", "Which country is the band a-ha, of \u201CTake On Me\u201D, from?"],
    ["Din ce \u021Bar\u0103 provine br\xE2nza maro brunost, cu gust de caramel?", "Which country does brunost, the brown cheese that tastes of caramel, come from?"],
    ["Care \u021Bar\u0103 e cea mai cunoscut\u0103 pentru fiordurile ei?", "Which country is best known for its fjords?"],
    ["Care \u021Bar\u0103 scandinav\u0103 nu face parte din Uniunea European\u0103?", "Which Scandinavian country is not in the European Union?"],
    ["Care \u021Bar\u0103 e cel mai mare produc\u0103tor de somon de cresc\u0103torie din lume?", "Which country is the world\u2019s largest producer of farmed salmon?"],
    ["Din ce \u021Bar\u0103 este Jostein Gaarder, autorul c\u0103r\u021Bii \u201ELumea Sofiei\u201D?", "Which country is Jostein Gaarder, author of \u201CSophie\u2019s World\u201D, from?"],
    ["Din ce \u021Bar\u0103 este Jo Nesb\xF8, autorul romanelor poli\u021Biste cu Harry Hole?", "Which country is Jo Nesb\xF8, author of the Harry Hole crime novels, from?"],
    ["Din ce \u021Bar\u0103 este duo-ul Ylvis, cu piesa \u201EThe Fox (What Does the Fox Say?)\u201D?", "Which country is Ylvis, the duo behind \u201CThe Fox (What Does the Fox Say?)\u201D, from?"],
    ["Din ce \u021Bar\u0103 este DJ-ul Kygo?", "Which country is the DJ Kygo from?"]
  ],
  DK: [
    ["\xCEn ce \u021Bar\u0103 au fost inventate juc\u0103riile LEGO?", "In which country were LEGO toys invented?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut Hans Christian Andersen, autorul \u201EMicii sirene\u201D?", "In which country was Hans Christian Andersen, author of \u201CThe Little Mermaid\u201D, born?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 statuia Micii Sirene?", "In which country is the Little Mermaid statue?"],
    ["Din ce \u021Bar\u0103 face parte Groenlanda, cea mai mare insul\u0103 din lume?", "Which country does Greenland, the largest island in the world, belong to?"],
    ["Hamlet, personajul lui Shakespeare, este prin\u021Bul c\u0103rei \u021B\u0103ri?", "Hamlet, Shakespeare\u2019s character, is prince of which country?"],
    ["Din ce \u021Bar\u0103 este berea Carlsberg?", "Which country is Carlsberg beer from?"],
    ["\xCEn ce \u021Bar\u0103 s-a deschis primul parc Legoland?", "In which country did the first Legoland park open?"],
    ["Din ce \u021Bar\u0103 este firma de bijuterii Pandora?", "Which country is the Pandora jewellery company from?"],
    ["Din ce \u021Bar\u0103 vine cuv\xE2ntul \u201Ehygge\u201D, pentru starea de confort \u0219i lini\u0219te?", "Which country does the word \u201Chygge\u201D, for cosiness and contentment, come from?"],
    ["Din ce \u021Bar\u0103 fac parte Insulele Feroe?", "Which country do the Faroe Islands belong to?"],
    ["Din ce \u021Bar\u0103 provin sandvi\u0219urile deschise sm\xF8rrebr\xF8d?", "Which country do open sandwiches called sm\xF8rrebr\xF8d come from?"],
    ["Din ce \u021Bar\u0103 sunt magazinele JYSK?", "Which country are the JYSK stores from?"],
    ["Din ce \u021Bar\u0103 provin fursecurile cu unt v\xE2ndute \xEEn cutii rotunde, albastre, de metal?", "Which country do the butter cookies sold in round blue tins come from?"],
    ["Regele viking Harald Dinte-Albastru, dup\u0103 care e numit Bluetooth, a domnit \xEEn ce \u021Bar\u0103?", "The Viking king Harald Bluetooth, after whom the technology is named, ruled which country?"],
    ["Podul \xD8resund leag\u0103 Suedia de ce \u021Bar\u0103?", "The \xD8resund Bridge links Sweden to which country?"],
    ["\xCEn ce \u021Bar\u0103 s-a format trupa Aqua, cu piesa \u201EBarbie Girl\u201D?", "In which country was the band Aqua, known for \u201CBarbie Girl\u201D, formed?"],
    ["Din ce \u021Bar\u0103 este firma de pantofi ECCO?", "Which country is the shoe company ECCO from?"],
    ["Din ce \u021Bar\u0103 este firma Novo Nordisk, care produce Ozempic?", "Which country is Novo Nordisk, the maker of Ozempic, from?"]
  ],
  FI: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Rovaniemi, \u201Eora\u0219ul lui Mo\u0219 Cr\u0103ciun\u201D?", "In which country is Rovaniemi, \u201Cthe home town of Santa Claus\u201D?"],
    ["Din ce \u021Bar\u0103 este firma de telefoane Nokia?", "Which country is the Nokia phone company from?"],
    ["Care \u021Bar\u0103 e numit\u0103 \u201E\u021Bara celor o mie de lacuri\u201D?", "Which country is called \u201Cthe land of a thousand lakes\u201D?"],
    ["Din ce \u021Bar\u0103 este jocul \u201EAngry Birds\u201D?", "Which country is the game \u201CAngry Birds\u201D from?"],
    ["Din ce \u021Bar\u0103 sunt personajele Mumini?", "Which country are the Moomins from?"],
    ["\xCEn ce \u021Bar\u0103 sunt peste trei milioane de saune, la doar cinci milioane \u0219i jum\u0103tate de locuitori?", "Which country has over three million saunas for just five and a half million people?"],
    ["Din ce \u021Bar\u0103 este firma Supercell, care a creat jocul \u201EClash of Clans\u201D?", "Which country is Supercell, maker of \u201CClash of Clans\u201D, from?"],
    ["Din ce \u021Bar\u0103 este forma\u021Bia Nightwish?", "Which country is the band Nightwish from?"],
    ["Care \u021Bar\u0103 a fost declarat\u0103 cea mai fericit\u0103 din lume opt ani la r\xE2nd, \xEEncep\xE2nd din 2018?", "Which country was ranked the happiest in the world eight years in a row, starting in 2018?"],
    ["Din ce \u021Bar\u0103 sunt foarfecele cu m\xE2ner portocaliu Fiskars?", "Which country are the orange-handled Fiskars scissors from?"],
    ["\xCEn ce \u021Bar\u0103 a ap\u0103rut campionatul de alergat cu so\u021Bia \xEEn spate?", "In which country did the wife-carrying championship begin?"],
    ["Din ce \u021Bar\u0103 este forma\u021Bia The Rasmus, cu piesa \u201EIn the Shadows\u201D?", "Which country is The Rasmus, the band behind \u201CIn the Shadows\u201D, from?"],
    ["Din ce \u021Bar\u0103 sunt lifturile KONE?", "Which country are KONE elevators from?"],
    ["Din ce \u021Bar\u0103 provin karjalanpiirakka, pl\u0103cintele mici de secar\u0103 umplute cu orez?", "Which country do karjalanpiirakka, small rye pastries filled with rice, come from?"]
  ],
  IS: [
    ["Care \u021Bar\u0103 insular\u0103 e numit\u0103 \u201E\u021Bara ghe\u021Bii \u0219i a focului\u201D?", "Which island country is called \u201Cthe land of fire and ice\u201D?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Laguna Albastr\u0103, cu apa ei cald\u0103 de un albastru l\u0103ptos?", "In which country is the Blue Lagoon, with its warm milky-blue water?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Geysir, gheizerul dup\u0103 care sunt numite toate gheizerele?", "In which country is Geysir, the geyser after which all geysers are named?"],
    ["Din ce \u021Bar\u0103 este c\xE2nt\u0103rea\u021Ba Bj\xF6rk?", "Which country is the singer Bj\xF6rk from?"],
    ["Erup\u021Bia vulcanului Eyjafjallaj\xF6kull, care a oprit avioanele din Europa \xEEn 2010, a avut loc \xEEn ce \u021Bar\u0103?", "The eruption of Eyjafjallaj\xF6kull, which grounded planes across Europe in 2010, happened in which country?"],
    ["Echipa c\u0103rei \u021B\u0103ri a f\u0103cut faimos \u201Estrig\u0103tul viking\u201D la Campionatul European din 2016?", "Which country\u2019s team made the \u201CViking clap\u201D famous at Euro 2016?"],
    ["Din ce \u021Bar\u0103 provine iaurtul gros skyr?", "Which country does the thick yoghurt skyr come from?"],
    ["Din ce \u021Bar\u0103 provine carnea de rechin fermentat\u0103 h\xE1karl?", "Which country does h\xE1karl, fermented shark meat, come from?"],
    ["Ce \u021Bar\u0103 membr\u0103 NATO nu are armat\u0103 proprie?", "Which NATO member has no army of its own?"],
    ["\xCEn ce \u021Bar\u0103 s-au ocolit st\xE2nci la construc\u021Bia unor drumuri, ca s\u0103 nu fie deranja\u021Bi elfii?", "In which country have roads been routed around rocks so as not to disturb the elves?"]
  ],
  PL: [
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut compozitorul Fr\xE9d\xE9ric Chopin?", "In which country was the composer Fr\xE9d\xE9ric Chopin born?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut Marie Curie?", "In which country was Marie Curie born?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut astronomul Nicolaus Copernic?", "In which country was the astronomer Nicolaus Copernicus born?"],
    ["Din ce \u021Bar\u0103 era Papa Ioan Paul al II-lea?", "Which country was Pope John Paul II from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 fostul lag\u0103r nazist Auschwitz?", "In which country is the former Nazi camp of Auschwitz?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 salina Wieliczka?", "In which country is the Wieliczka salt mine?"],
    ["Din ce \u021Bar\u0103 este fotbalistul Robert Lewandowski?", "Which country is the footballer Robert Lewandowski from?"],
    ["Din ce \u021Bar\u0103 provin col\u021Buna\u0219ii pierogi?", "Which country do pierogi dumplings come from?"],
    ["Lech Wa\u0142\u0119sa, liderul sindicatului Solidaritatea, a fost pre\u0219edintele c\u0103rei \u021B\u0103ri?", "Lech Wa\u0142\u0119sa, leader of the Solidarity union, was president of which country?"],
    ["Din ce \u021Bar\u0103 este Andrzej Sapkowski, autorul c\u0103r\u021Bilor \u201EThe Witcher\u201D?", "Which country is Andrzej Sapkowski, author of \u201CThe Witcher\u201D books, from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 sta\u021Biunea montan\u0103 Zakopane?", "In which country is the mountain resort of Zakopane?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 zlotul?", "Which country\u2019s currency is the z\u0142oty?"],
    ["Din ce \u021Bar\u0103 provine supa acr\u0103 \u017Curek, servit\u0103 \xEEn p\xE2ine?", "Which country does \u017Curek, the sour soup served in bread, come from?"],
    ["Din ce \u021Bar\u0103 provine m\xE2ncarea de varz\u0103 cu carne bigos?", "Which country does bigos, the cabbage and meat stew, come from?"],
    ["Invadarea c\u0103rei \u021B\u0103ri, la 1 septembrie 1939, a declan\u0219at al Doilea R\u0103zboi Mondial?", "The invasion of which country, on 1 September 1939, started the Second World War?"],
    ["Din ce \u021Bar\u0103 sunt desenele animate \u201EBolek \u0219i Lolek\u201D?", "Which country is the cartoon \u201CBolek and Lolek\u201D from?"],
    ["\xCEn ce \u021Bar\u0103 se petrece filmul \u201EPianistul\u201D, cu Adrien Brody?", "In which country is the film \u201CThe Pianist\u201D, starring Adrien Brody, set?"],
    ["Din ce \u021Bar\u0103 era Henryk Sienkiewicz, autorul romanului \u201EQuo Vadis\u201D?", "Which country was Henryk Sienkiewicz, author of \u201CQuo Vadis\u201D, from?"],
    ["Din ce \u021Bar\u0103 sunt magazinele de haine Reserved \u0219i Sinsay?", "Which country are the Reserved and Sinsay clothing stores from?"],
    ["Din ce \u021Bar\u0103 sunt magazinele de \xEEnc\u0103l\u021B\u0103minte CCC?", "Which country are the CCC shoe stores from?"],
    ["Din ce \u021Bar\u0103 era Stanis\u0142aw Lem, autorul romanului SF \u201ESolaris\u201D?", "Which country was Stanis\u0142aw Lem, author of the sci-fi novel \u201CSolaris\u201D, from?"],
    ["Din ce \u021Bar\u0103 este vodca \u017Bubr\xF3wka, cu un fir de iarb\u0103 \xEEn sticl\u0103?", "Which country is \u017Bubr\xF3wka, the vodka with a blade of grass in the bottle, from?"]
  ],
  CZ: [
    ["Din ce \u021Bar\u0103 vine berea Pilsner?", "Which country does Pilsner beer come from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Podul Carol, cu cele 30 de statui ale lui?", "In which country is Charles Bridge, with its 30 statues?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 cel mai vechi orologiu astronomic care \xEEnc\u0103 func\u021Bioneaz\u0103?", "In which country is the oldest astronomical clock still working?"],
    ["Din ce \u021Bar\u0103 este marca de ma\u0219ini \u0160koda?", "Which country is the \u0160koda car brand from?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut scriitorul Franz Kafka?", "In which country was the writer Franz Kafka born?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 sta\u021Biunea balnear\u0103 Karlovy Vary?", "In which country is the spa town of Karlovy Vary?"],
    ["Din ce \u021Bar\u0103 este C\xE2rti\u021Ba (Krtek), personajul de desene animate?", "Which country is the Little Mole (Krtek) cartoon character from?"],
    ["Din ce \u021Bar\u0103 provine lichiorul de plante Becherovka?", "Which country does the herbal liqueur Becherovka come from?"],
    ["Din ce \u021Bar\u0103 provine sv\xED\u010Dkov\xE1, carnea de vit\u0103 cu sos de sm\xE2nt\xE2n\u0103 \u0219i g\u0103lu\u0219te?", "Which country does sv\xED\u010Dkov\xE1, beef with cream sauce and dumplings, come from?"],
    ["Care \u021Bar\u0103 bea cea mai mult\u0103 bere pe cap de locuitor din lume?", "Which country drinks the most beer per person in the world?"],
    ["Din ce \u021Bar\u0103 era Karel \u010Capek, scriitorul care a f\u0103cut cunoscut cuv\xE2ntul \u201Erobot\u201D?", "Which country was Karel \u010Capek, the writer who introduced the word \u201Crobot\u201D, from?"],
    ["Din ce \u021Bar\u0103 era Jaroslav Ha\u0161ek, autorul \u201EBravului soldat \u0160vejk\u201D?", "Which country was Jaroslav Ha\u0161ek, author of \u201CThe Good Soldier \u0160vejk\u201D, from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Boemia, regiunea renumit\u0103 pentru cristalul ei?", "In which country is Bohemia, the region famous for its crystal glass?"],
    ["Din ce \u021Bar\u0103 este berea Staropramen?", "Which country is Staropramen beer from?"],
    ["Scriitorul V\xE1clav Havel a fost primul pre\u0219edinte al c\u0103rei \u021B\u0103ri, din 1993?", "The writer V\xE1clav Havel became the first president of which country in 1993?"],
    ["\xCEn ce \u021Bar\u0103 de azi s-a \xEEnfiin\u021Bat firma de \xEEnc\u0103l\u021B\u0103minte Bata?", "In which present-day country was the Bata shoe company founded?"]
  ],
  SK: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Castelul Spi\u0161, unul dintre cele mai mari castele din Europa Central\u0103?", "In which country is Spi\u0161 Castle, one of the largest castles in Central Europe?"],
    ["Care \u021Bar\u0103 produce cele mai multe ma\u0219ini pe cap de locuitor din lume?", "Which country produces the most cars per person in the world?"],
    ["Din ce \u021Bar\u0103 provin bryndzov\xE9 halu\u0161ky, g\u0103lu\u0219tele cu br\xE2nz\u0103 de oaie?", "Which country does bryndzov\xE9 halu\u0161ky, dumplings with sheep\u2019s cheese, come from?"],
    ["Care \u021Bar\u0103 s-a desp\u0103r\u021Bit pa\u0219nic de Cehia \xEEn 1993?", "Which country split peacefully from the Czech Republic in 1993?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 cea mai mare parte a Mun\u021Bilor Tatra?", "In which country is the largest part of the Tatra Mountains?"],
    ["P\u0103rin\u021Bii artistului Andy Warhol s-au n\u0103scut \xEEntr-un sat aflat azi \xEEn ce \u021Bar\u0103?", "The artist Andy Warhol\u2019s parents were born in a village that is now in which country?"]
  ],
  HU: [
    ["\xCEn ce \u021Bar\u0103 a fost inventat cubul Rubik?", "In which country was the Rubik\u2019s Cube invented?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 cl\u0103direa Parlamentului \xEEn stil neogotic de pe malul Dun\u0103rii?", "In which country is the neo-Gothic Parliament building on the Danube?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Lacul Balaton?", "In which country is Lake Balaton?"],
    ["Din ce \u021Bar\u0103 provine m\xE2ncarea gula\u0219?", "Which country does goulash come from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 B\u0103ile Sz\xE9chenyi?", "In which country are the Sz\xE9chenyi Baths?"],
    ["Din ce \u021Bar\u0103 era fotbalistul Ferenc Pusk\xE1s?", "Which country was the footballer Ferenc Pusk\xE1s from?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut iluzionistul Harry Houdini?", "In which country was the escape artist Harry Houdini born?"],
    ["Din ce \u021Bar\u0103 era L\xE1szl\xF3 B\xEDr\xF3, inventatorul pixului?", "Which country was L\xE1szl\xF3 B\xEDr\xF3, inventor of the ballpoint pen, from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Bastionul Pescarilor?", "In which country is the Fisherman\u2019s Bastion?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Podul cu Lan\u021Buri, peste Dun\u0103re?", "In which country is the Chain Bridge over the Danube?"],
    ["Din ce \u021Bar\u0103 provine vinul de Tokaj?", "Which country does Tokaji wine come from?"],
    ["Din ce \u021Bar\u0103 provine l\xE1ngos, aluatul pr\u0103jit cu sm\xE2nt\xE2n\u0103 \u0219i br\xE2nz\u0103?", "Which country does l\xE1ngos, fried dough with sour cream and cheese, come from?"],
    ["Din ce \u021Bar\u0103 erau autobuzele Ikarus?", "Which country were Ikarus buses from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Lacul H\xE9v\xEDz, cel mai mare lac termal \xEEn care se poate \xEEnota?", "In which country is Lake H\xE9v\xEDz, the largest thermal lake you can swim in?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 forintul?", "Which country\u2019s currency is the forint?"],
    ["Din ce \u021Bar\u0103 provine tortul Dobos, cu caramel deasupra?", "Which country does Dobos torte, with its caramel top, come from?"],
    ["Din ce \u021Bar\u0103 provine puiul cu paprika (paprik\xE1s csirke)?", "Which country does chicken paprikash (paprik\xE1s csirke) come from?"],
    ["\xCEn ce \u021Bar\u0103 are loc festivalul de muzic\u0103 Sziget, pe o insul\u0103 din Dun\u0103re?", "In which country is the Sziget music festival held, on an island in the Danube?"],
    ["Din ce \u021Bar\u0103 este compania aerian\u0103 Wizz Air, cu avioane roz cu mov?", "Which country is Wizz Air, the airline with pink and purple planes, from?"],
    ["Din ce \u021Bar\u0103 este firma de petrol MOL, cu benzin\u0103rii \u0219i \xEEn Rom\xE2nia?", "Which country is the oil company MOL, with petrol stations in Romania too, from?"],
    ["Ce \u021Bar\u0103 are pe stem\u0103 o coroan\u0103 cu crucea str\xE2mb\u0103?", "Which country\u2019s coat of arms shows a crown with a crooked cross?"],
    ["\xCEn ce \u021Bar\u0103 a izbucnit \xEEn 1956 o revolu\u021Bie anticomunist\u0103, \xEEn\u0103bu\u0219it\u0103 de tancurile sovietice?", "In which country did an anti-communist revolution break out in 1956, crushed by Soviet tanks?"],
    ["Din ce \u021Bar\u0103 este salamul Pick?", "Which country is Pick salami from?"],
    ["Din ce \u021Bar\u0103 provine vinul ro\u0219u \u201ES\xE2nge de Taur\u201D (Bikav\xE9r)?", "Which country does the red wine \u201CBull\u2019s Blood\u201D (Bikav\xE9r) come from?"],
    ["Din ce \u021Bar\u0103 provine hal\xE1szl\xE9, supa ro\u0219ie de pe\u0219te cu boia?", "Which country does hal\xE1szl\xE9, the red fish soup with paprika, come from?"],
    ["Din ce \u021Bar\u0103 era K\xE1lm\xE1n Imre, compozitorul operetei \u201ESilvia\u201D?", "Which country was Emmerich K\xE1lm\xE1n, composer of the operetta \u201CThe Gypsy Princess\u201D (\u201CSilvia\u201D), from?"]
  ],
  RO: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Cetatea Alba Carolina, unde a avut loc Marea Unire din 1918?", "In which country is the Alba Carolina Citadel, where the Great Union of 1918 took place?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 M\u0103n\u0103stirea Curtea de Arge\u0219, din legenda Me\u0219terului Manole?", "In which country is the Curtea de Arge\u0219 Monastery, from the legend of Master Manole?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Castelul Bran, cunoscut drept \u201ECastelul lui Dracula\u201D?", "In which country is Bran Castle, known as \u201CDracula\u2019s Castle\u201D?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 cea mai mare parte a Deltei Dun\u0103rii?", "In which country is most of the Danube Delta?"],
    ["Din ce \u021Bar\u0103 este gimnasta Nadia Com\u0103neci, prima care a primit nota 10 la Olimpiad\u0103?", "Which country is the gymnast Nadia Com\u0103neci, the first to score a perfect 10 at the Olympics, from?"],
    ["Din ce \u021Bar\u0103 este fotbalistul Gheorghe Hagi?", "Which country is the footballer Gheorghe Hagi from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Palatul Parlamentului, una dintre cele mai mari cl\u0103diri din lume?", "In which country is the Palace of the Parliament, one of the largest buildings in the world?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Castelul Pele\u0219?", "In which country is Pele\u0219 Castle?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 drumul de munte Transf\u0103g\u0103r\u0103\u0219an?", "In which country is the Transf\u0103g\u0103r\u0103\u0219an mountain road?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut poetul Mihai Eminescu?", "In which country was the poet Mihai Eminescu born?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut sculptorul Constantin Br\xE2ncu\u0219i?", "In which country was the sculptor Constantin Br\xE2ncu\u0219i born?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut compozitorul George Enescu?", "In which country was the composer George Enescu born?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Cimitirul Vesel, cu cruci pictate \xEEn albastru?", "In which country is the Merry Cemetery, with its blue-painted crosses?"],
    ["Vlad \u021Aepe\u0219, care a inspirat personajul Dracula, a domnit \xEEn ce \u021Bar\u0103 de azi?", "Vlad the Impaler, who inspired the character Dracula, ruled in which present-day country?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 m\u0103n\u0103stirea Vorone\u021B, cu faimosul \u201Ealbastru de Vorone\u021B\u201D?", "In which country is Vorone\u021B Monastery, with its famous \u201CVorone\u021B blue\u201D?"],
    ["Din ce \u021Bar\u0103 este marca de ma\u0219ini Dacia?", "Which country is the Dacia car brand from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Cetatea R\xE2\u0219nov?", "In which country is R\xE2\u0219nov Fortress?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Salina Turda, cu roata mare \xEEn subteran?", "In which country is the Turda Salt Mine, with its underground Ferris wheel?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Barajul Vidraru?", "In which country is the Vidraru Dam?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 bisericile de lemn din Maramure\u0219?", "In which country are the wooden churches of Maramure\u0219?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut dramaturgul Eug\xE8ne Ionesco, autorul piesei \u201ERinocerii\u201D?", "In which country was the playwright Eug\xE8ne Ionesco, author of \u201CRhinoceros\u201D, born?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 cascada Big\u0103r?", "In which country is the Big\u0103r waterfall?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 chipul lui Decebal sculptat \xEEn st\xE2nc\u0103, la Cazanele Dun\u0103rii?", "In which country is the face of Decebalus carved in rock, at the Danube Gorges?"],
    ["Pe teritoriul c\u0103rei \u021B\u0103ri de azi se afla Dacia, regatul lui Decebal?", "On the territory of which present-day country was Dacia, the kingdom of Decebalus?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Muzeul Satului \u201EDimitrie Gusti\u201D?", "In which country is the \u201CDimitrie Gusti\u201D Village Museum?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Biserica Neagr\u0103, cea mai mare biseric\u0103 gotic\u0103 din sud-estul Europei?", "In which country is the Black Church, the largest Gothic church in south-eastern Europe?"],
    ["\xCEn ce \u021Bar\u0103 circul\u0103 trenule\u021Bul cu aburi Moc\u0103ni\u021Ba, pe Valea Vaserului?", "In which country does the Moc\u0103ni\u021Ba steam train run, through the Vaser Valley?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Sfinxul din Mun\u021Bii Bucegi?", "In which country is the Sphinx of the Bucegi Mountains?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Lacul Ro\u0219u, cu trunchiuri de copaci ie\u0219ind din ap\u0103?", "In which country is the Red Lake, with tree trunks rising from the water?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Castelul Corvinilor?", "In which country is Corvin Castle?"],
    ["Ce \u021Bar\u0103 din Uniunea European\u0103 are ca moned\u0103 na\u021Bional\u0103 leul?", "Which European Union country has the leu as its national currency?"],
    ["Ce \u021Bar\u0103 are pe bancnota de 500 de lei portretul poetului Mihai Eminescu?", "Which country has the poet Mihai Eminescu on its 500-lei banknote?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Ateneul, sala de concerte unde are loc Festivalul George Enescu?", "In which country is the Athenaeum, the concert hall of the George Enescu Festival?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Castelul Cantacuzino, unde s-a filmat serialul \u201EWednesday\u201D?", "In which country is Cantacuzino Castle, where the series \u201CWednesday\u201D was filmed?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Podul Minciunilor?", "In which country is the Bridge of Lies?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 m\u0103n\u0103stirea Sucevi\u021Ba, cu picturile exterioare?", "In which country is Sucevi\u021Ba Monastery, with its painted outer walls?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Cetatea Neam\u021Bului?", "In which country is Neam\u021B Citadel?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Sarmizegetusa Regia, capitala dacilor?", "In which country is Sarmizegetusa Regia, the capital of the Dacians?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Transalpina, drumul de munte care urc\u0103 la peste 2.100 de metri?", "In which country is the Transalpina, the mountain road that climbs above 2,100 metres?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Lacul Sf\xE2nta Ana, format \xEEn craterul unui vulcan?", "In which country is Lake Saint Anne, formed in a volcanic crater?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Pe\u0219tera Sc\u0103ri\u0219oara, cu un ghe\u021Bar subteran vechi de mii de ani?", "In which country is Sc\u0103ri\u0219oara Cave, with an underground glacier thousands of years old?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Cheile Bicazului?", "In which country is the Bicaz Gorge?"],
    ["\xCEn ce \u021Bar\u0103 tr\u0103ie\u0219te cea mai mare popula\u021Bie de ur\u0219i bruni din Uniunea European\u0103?", "Which country has the largest brown bear population in the European Union?"],
    ["Din ce \u021Bar\u0103 era Henri Coand\u0103, pionier al avia\u021Biei, cel dup\u0103 care e numit \u201Eefectul Coand\u0103\u201D?", "Which country was Henri Coand\u0103, the aviation pioneer after whom the \u201CCoand\u0103 effect\u201D is named, from?"],
    ["Din ce \u021Bar\u0103 era Aurel Vlaicu, pionier al avia\u021Biei?", "Which country was the aviation pioneer Aurel Vlaicu from?"],
    ["Din ce \u021Bar\u0103 este Gheorghe Zamfir, maestrul naiului?", "Which country is Gheorghe Zamfir, the master of the pan flute, from?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut actorul Sebastian Stan, din filmele Marvel?", "In which country was the actor Sebastian Stan, from the Marvel films, born?"],
    ["Din ce \u021Bar\u0103 provin papana\u0219ii?", "Which country do papana\u0219i, the doughnut dessert, come from?"],
    ["Din ce \u021Bar\u0103 provin micii (mititeii)?", "Which country do mici (mititei), the grilled minced-meat rolls, come from?"],
    ["Din ce \u021Bar\u0103 provine ciorba de burt\u0103?", "Which country does tripe soup \u201Cciorb\u0103 de burt\u0103\u201D come from?"],
    ["Care a fost singura \u021Bar\u0103 din Europa de Est \xEEn care comunismul a c\u0103zut printr-o revolu\u021Bie violent\u0103, \xEEn decembrie 1989?", "Which was the only Eastern European country where communism fell in a violent revolution, in December 1989?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut scriitorul Ion Creang\u0103, autorul \u201EAmintirilor din copil\u0103rie\u201D?", "In which country was the writer Ion Creang\u0103, author of \u201CChildhood Memories\u201D, born?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut dramaturgul Ion Luca Caragiale, autorul piesei \u201EO scrisoare pierdut\u0103\u201D?", "In which country was the playwright Ion Luca Caragiale, author of \u201CA Lost Letter\u201D, born?"],
    ["Nicolae Ceau\u0219escu a fost dictatorul c\u0103rei \u021B\u0103ri?", "Nicolae Ceau\u0219escu was the dictator of which country?"],
    ["\xCEn ce \u021Bar\u0103 are loc festivalul de muzic\u0103 Untold?", "In which country did the Untold music festival begin?"],
    ["Din ce \u021Bar\u0103 este antivirusul Bitdefender?", "Which country is the Bitdefender antivirus from?"],
    ["\xCEn ce \u021Bar\u0103 se s\u0103rb\u0103tore\u0219te Dragobetele, ziua \xEEndr\u0103gosti\u021Bilor, pe 24 februarie?", "In which country is Dragobete, a day for lovers, celebrated on 24 February?"],
    ["Din ce \u021Bar\u0103 era Petrache Poenaru, inventatorul unui stilou cu rezervor de cerneal\u0103?", "Which country was Petrache Poenaru, inventor of an early fountain pen, from?"],
    ["Din ce \u021Bar\u0103 este c\xE2nt\u0103rea\u021Ba Inna, cu piesa \u201EHot\u201D?", "Which country is Inna, the singer of \u201CHot\u201D, from?"],
    ["Din ce \u021Bar\u0103 este soprana Angela Gheorghiu?", "Which country is the soprano Angela Gheorghiu from?"]
  ],
  BG: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 M\u0103n\u0103stirea Rila?", "In which country is the Rila Monastery?"],
    ["Din ce \u021Bar\u0103 este fotbalistul Hristo Stoicikov?", "Which country is the footballer Hristo Stoichkov from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Valea Trandafirilor, de unde vine uleiul de trandafiri?", "In which country is the Valley of Roses, where rose oil comes from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 sta\u021Biunea Nisipurile de Aur?", "In which country is the Golden Sands resort?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Catedrala Alexandr Nevski, ridicat\u0103 \xEEn amintirea solda\u021Bilor ru\u0219i care au eliberat \u021Bara de sub otomani?", "In which country is the Alexander Nevsky Cathedral, built in memory of the Russian soldiers who freed the country from the Ottomans?"],
    ["Din ce \u021Bar\u0103 provine salata \u0219opska, cu br\xE2nz\u0103 alb\u0103 ras\u0103 deasupra?", "Which country does shopska salad, topped with grated white cheese, come from?"],
    ["Din ce \u021Bar\u0103 provine pl\u0103cinta bani\u021Ba?", "Which country does the pastry banitsa come from?"],
    ["Podul Prieteniei, peste Dun\u0103re, leag\u0103 Rom\xE2nia de ce \u021Bar\u0103?", "The Friendship Bridge over the Danube links Romania to which country?"],
    ["\xCEn ce \u021Bar\u0103 ajungi dac\u0103 treci grani\u021Ba la Vama Veche?", "Which country do you enter if you cross the border at Vama Veche, on Romania\u2019s Black Sea coast?"],
    ["Ce \u021Bar\u0103 a trecut de la leva la euro \xEEn 2026?", "Which country switched from the lev to the euro in 2026?"],
    ["\xCEn ce \u021Bar\u0103 se a\u0219teapt\u0103 prim\u0103vara cu \u201EBaba Marta\u201D \u0219i cu marteni\u021Be, \u0219nururi alb cu ro\u0219u?", "In which country is spring welcomed with \u201CBaba Marta\u201D and martenitsi, red-and-white threads?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut actri\u021Ba Nina Dobrev, din serialul \u201EJurnalele vampirilor\u201D?", "In which country was Nina Dobrev, the actress from \u201CThe Vampire Diaries\u201D, born?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 sta\u021Biunea Albena, la Marea Neagr\u0103?", "In which country is Albena, the resort on the Black Sea?"]
  ],
  RU: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Kremlinul?", "In which country is the Kremlin?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut scriitorul Lev Tolstoi?", "In which country was the writer Leo Tolstoy born?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Catedrala Sf\xE2ntul Vasile, cu cupolele colorate?", "In which country is Saint Basil\u2019s Cathedral, with its colourful domes?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Pia\u021Ba Ro\u0219ie?", "In which country is Red Square?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut scriitorul Fiodor Dostoievski?", "In which country was the writer Fyodor Dostoevsky born?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut Ceaikovski, compozitorul baletului \u201ELacul lebedelor\u201D?", "In which country was Tchaikovsky, composer of the ballet \u201CSwan Lake\u201D, born?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut Iuri Gagarin, primul om care a zburat \xEEn spa\u021Biu?", "In which country was Yuri Gagarin, the first person to fly into space, born?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Lacul Baikal, cel mai ad\xE2nc lac din lume?", "In which country is Lake Baikal, the deepest lake in the world?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 muzeul Ermitaj?", "In which country is the Hermitage Museum?"],
    ["Din ce \u021Bar\u0103 provin p\u0103pu\u0219ile matrio\u0219ka, puse una \xEEn alta?", "Which country do matryoshka dolls, nested one inside another, come from?"],
    ["Petru cel Mare a fost \u021Barul c\u0103rei \u021B\u0103ri?", "Peter the Great was tsar of which country?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Siberia?", "In which country is Siberia?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut poetul Aleksandr Pu\u0219kin?", "In which country was the poet Alexander Pushkin born?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 cea mai lung\u0103 cale ferat\u0103 din lume, Transsiberianul?", "In which country is the world\u2019s longest railway, the Trans-Siberian?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut chimistul Dmitri Mendeleev, care a creat tabelul periodic?", "In which country was the chemist Dmitri Mendeleev, creator of the periodic table, born?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Teatrul Bol\u0219oi?", "In which country is the Bolshoi Theatre?"],
    ["\xCEn ce \u021Bar\u0103 a fost inventat jocul Tetris?", "In which country was the game Tetris invented?"],
    ["Din ce \u021Bar\u0103 este tenismena Maria \u0218arapova?", "Which country is the tennis player Maria Sharapova from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 peninsula Kamceatka, cu vulcanii ei?", "In which country is the Kamchatka peninsula, with its volcanoes?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Muntele Elbrus, cel mai \xEEnalt munte din Europa?", "In which country is Mount Elbrus, the highest mountain in Europe?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Mausoleul lui Lenin?", "In which country is Lenin\u2019s Mausoleum?"],
    ["Din ce \u021Bar\u0103 era Valentina Tere\u0219kova, prima femeie care a zburat \xEEn spa\u021Biu?", "Which country was Valentina Tereshkova, the first woman in space, from?"],
    ["Pentru familia imperial\u0103 a c\u0103rei \u021B\u0103ri a f\u0103cut bijutierul Faberg\xE9 faimoasele ou\u0103 de aur?", "For which country\u2019s imperial family did the jeweller Faberg\xE9 make his famous golden eggs?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Palatul de Iarn\u0103?", "In which country is the Winter Palace?"],
    ["Din ce \u021Bar\u0103 era scriitorul Anton Cehov?", "Which country was the writer Anton Chekhov from?"],
    ["Din ce \u021Bar\u0103 era Ivan Pavlov, cel cu experimentul cu c\xE2inii \u0219i clopo\u021Belul?", "Which country was Ivan Pavlov, of the dog-and-bell experiment, from?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 rubla \u0219i e cea mai mare \u021Bar\u0103 din lume?", "Which country has the rouble as its currency and is the largest country in the world?"],
    ["Din ce \u021Bar\u0103 provine m\xE2ncarea de vit\u0103 Stroganoff?", "Which country does beef Stroganoff come from?"],
    ["Din ce \u021Bar\u0103 provin col\u021Buna\u0219ii cu carne pelmeni?", "Which country do pelmeni, the meat dumplings, come from?"],
    ["Din ce \u021Bar\u0103 sunt desenele animate \u201EMasha \u0219i Ursul\u201D?", "Which country is the cartoon \u201CMasha and the Bear\u201D from?"],
    ["Din ce \u021Bar\u0103 sunt ma\u0219inile Lada?", "Which country are Lada cars from?"],
    ["Ivan cel Groaznic a fost \u021Barul c\u0103rei \u021B\u0103ri?", "Ivan the Terrible was tsar of which country?"],
    ["Ecaterina cea Mare a fost \xEEmp\u0103r\u0103teasa c\u0103rei \u021B\u0103ri?", "Catherine the Great was empress of which country?"],
    ["La curtea imperial\u0103 a c\u0103rei \u021B\u0103ri a tr\u0103it misteriosul Rasputin?", "At which country\u2019s imperial court did the mysterious Rasputin live?"],
    ["Balalaica, instrumentul cu trei corzi \u0219i corp triunghiular, vine din ce \u021Bar\u0103?", "Which country does the balalaika, a three-stringed triangular instrument, come from?"],
    ["Care \u021Bar\u0103 se \xEEntinde pe 11 fusuri orare, din Europa p\xE2n\u0103 la Oceanul Pacific?", "Which country spans 11 time zones, from Europe to the Pacific Ocean?"],
    ["Din ce \u021Bar\u0103 este antivirusul Kaspersky?", "Which country is the Kaspersky antivirus from?"],
    ["Din ce \u021Bar\u0103 era duo-ul t.A.T.u., cu piesa \u201EAll the Things She Said\u201D?", "Which country was t.A.T.u., the duo behind \u201CAll the Things She Said\u201D, from?"],
    ["Din ce \u021Bar\u0103 provin blinele (blini), cl\u0103titele servite cu sm\xE2nt\xE2n\u0103 sau icre?", "Which country do blini, pancakes served with sour cream or caviar, come from?"],
    ["Ce \u021Bar\u0103 le-a v\xE2ndut americanilor Alaska, \xEEn 1867?", "Which country sold Alaska to the Americans in 1867?"]
  ],
  UA: [
    ["\xCEn ce \u021Bar\u0103 a avut loc cel mai grav accident nuclear din istorie, \xEEn 1986?", "In which country did the worst nuclear accident in history happen, in 1986?"],
    ["Din ce \u021Bar\u0103 este fotbalistul Andrii \u0218evcenko?", "Which country is the footballer Andriy Shevchenko from?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut actri\u021Ba Mila Kunis?", "In which country was the actress Mila Kunis born?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 hrivna?", "Which country\u2019s currency is the hryvnia?"],
    ["Tradi\u021Bia g\u0103titului c\u0103rei \u021B\u0103ri a fost recunoscut\u0103 de UNESCO pentru bor\u0219, \xEEn 2022?", "The cooking tradition of which country was recognised by UNESCO for borscht, in 2022?"],
    ["Care e cea mai mare \u021Bar\u0103 aflat\u0103 \xEEn \xEEntregime \xEEn Europa?", "Which is the largest country located entirely in Europe?"],
    ["Volodimir Zelenski, fost actor de comedie, a fost ales \xEEn 2019 pre\u0219edintele c\u0103rei \u021B\u0103ri?", "Volodymyr Zelensky, a former comedy actor, was elected president of which country in 2019?"],
    ["Din ce \u021Bar\u0103 era avionul An-225 \u201EMria\u201D, cel mai mare avion de transport din lume?", "Which country was the An-225 \u201CMriya\u201D, the world\u2019s largest cargo plane, from?"],
    ["Ce \u021Bar\u0103 are pe stem\u0103 un trident auriu?", "Which country\u2019s coat of arms shows a golden trident?"],
    ["Actri\u021Ba Milla Jovovich, din filmele \u201EResident Evil\u201D, s-a n\u0103scut \xEEn ce \u021Bar\u0103 de azi?", "Milla Jovovich, the actress from the \u201CResident Evil\u201D films, was born in which present-day country?"],
    ["Scriitorul Nikolai Gogol, autorul \u201ESufletelor moarte\u201D, s-a n\u0103scut \xEEn ce \u021Bar\u0103 de azi?", "Nikolai Gogol, author of \u201CDead Souls\u201D, was born in which present-day country?"],
    ["Din ce \u021Bar\u0103 provin varen\xEEk\xEE, col\u021Buna\u0219ii umplu\u021Bi cu cartofi, br\xE2nz\u0103 sau vi\u0219ine?", "Which country do varenyky, dumplings filled with potato, cheese or cherries, come from?"],
    ["Hopak, dansul c\u0103z\u0103cesc cu s\u0103rituri \xEEnalte, vine din ce \u021Bar\u0103?", "Which country does the hopak, the Cossack dance with high leaps, come from?"]
  ],
  HR: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul medieval Dubrovnik?", "In which country is the medieval city of Dubrovnik?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Parcul Na\u021Bional Lacurile Plitvice?", "In which country is Plitvice Lakes National Park?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Palatul lui Diocle\u021Bian, \xEEn care locuiesc \u0219i azi oameni?", "In which country is Diocletian\u2019s Palace, where people still live today?"],
    ["Din ce \u021Bar\u0103 este fotbalistul Luka Modri\u0107?", "Which country is the footballer Luka Modri\u0107 from?"],
    ["\xCEn ce \u021Bar\u0103 a fost inventat\u0103 cravata?", "In which country was the necktie invented?"],
    ["C\xE2inii dalma\u021Bieni \xEE\u0219i trag numele de la o regiune din ce \u021Bar\u0103?", "Dalmatian dogs are named after a region of which country?"],
    ["Din ce \u021Bar\u0103 face parte insula Hvar?", "Which country does the island of Hvar belong to?"],
    ["Ce \u021Bar\u0103 a ajuns \xEEn finala Campionatului Mondial de fotbal din 2018, cu Luka Modri\u0107?", "Which country reached the 2018 FIFA World Cup final, with Luka Modri\u0107?"],
    ["Inventatorul Nikola Tesla s-a n\u0103scut \xEEntr-un sat aflat azi \xEEn ce \u021Bar\u0103?", "The inventor Nikola Tesla was born in a village that is now in which country?"],
    ["\xCEn ce \u021Bar\u0103 s-au filmat cele mai multe scene din King\u2019s Landing, din \u201EUrzeala tronurilor\u201D?", "In which country were most of the King\u2019s Landing scenes in \u201CGame of Thrones\u201D filmed?"],
    ["Ce \u021Bar\u0103 a trecut de la kuna la euro \xEEn 2023?", "Which country switched from the kuna to the euro in 2023?"],
    ["Care \u021Bar\u0103 are peste o mie de insule \xEEn Marea Adriatic\u0103?", "Which country has more than a thousand islands in the Adriatic Sea?"],
    ["Din ce \u021Bar\u0103 este condimentul Vegeta?", "Which country is the Vegeta seasoning from?"]
  ],
  RS: [
    ["Din ce \u021Bar\u0103 este tenismanul Novak Djokovic?", "Which country is the tennis player Novak Djokovic from?"],
    ["\xCEn ce \u021Bar\u0103 are loc festivalul de muzic\u0103 EXIT, \xEEntr-o cetate de pe Dun\u0103re?", "In which country is the EXIT music festival held, in a fortress on the Danube?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Biserica Sf\xE2ntul Sava, una dintre cele mai mari biserici ortodoxe?", "In which country is the Church of Saint Sava, one of the largest Orthodox churches?"],
    ["Din ce \u021Bar\u0103 provine pljeskavica, chiftea mare la gr\u0103tar?", "Which country does pljeskavica, the big grilled meat patty, come from?"],
    ["Rom\xE2nia a construit barajul Por\u021Bile de Fier, pe Dun\u0103re, \xEEmpreun\u0103 cu Iugoslavia. Malul cel\u0103lalt e azi \xEEn ce \u021Bar\u0103?", "Romania and Yugoslavia built the Iron Gates dam on the Danube together. Which country is on the other bank today?"],
    ["Slobodan Milo\u0161evi\u0107 a fost pre\u0219edintele c\u0103rei \u021B\u0103ri?", "Slobodan Milo\u0161evi\u0107 was president of which present-day country?"],
    ["\xCEn ce \u021Bar\u0103 se \u021Bine cel mai mare festival de trompete \u0219i fanfare din Balcani?", "In which country is the biggest trumpet and brass band festival in the Balkans held?"],
    ["\xCEn ce \u021Bar\u0103 de azi se fabrica ma\u0219ina mic\u0103 Yugo?", "In which present-day country was the small Yugo car made?"],
    ["Din ce \u021Bar\u0103 este artista Marina Abramovi\u0107, cunoscut\u0103 pentru spectacolele ei de performance?", "Which country is Marina Abramovi\u0107, known for her performance art, from?"],
    ["Din ce \u021Bar\u0103 provine Kara\u0111or\u0111eva \u0161nicla, \u0219ni\u021Belul rulat umplut cu kajmak?", "Which country does Kara\u0111or\u0111eva \u0161nicla, a rolled schnitzel filled with kajmak, come from?"]
  ],
  SI: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Lacul Bled, cu bisericu\u021Ba de pe insul\u0103?", "In which country is Lake Bled, with the little church on its island?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Pe\u0219tera Postojna?", "In which country is the Postojna Cave?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Castelul Predjama, construit \xEEn gura unei pe\u0219teri?", "In which country is Predjama Castle, built into the mouth of a cave?"],
    ["Melania Trump s-a n\u0103scut \xEEn ce \u021Bar\u0103 de azi?", "Melania Trump was born in which present-day country?"],
    ["Din ce \u021Bar\u0103 este firma de electrocasnice Gorenje?", "Which country is the home appliance company Gorenje from?"],
    ["Care a fost prima \u021Bar\u0103 din fosta Iugoslavie care a intrat \xEEn Uniunea European\u0103, \xEEn 2004?", "Which was the first country of the former Yugoslavia to join the European Union, in 2004?"],
    ["Din ce \u021Bar\u0103 este filozoful Slavoj \u017Di\u017Eek?", "Which country is the philosopher Slavoj \u017Di\u017Eek from?"],
    ["Din ce \u021Bar\u0103 este firma de medicamente Krka?", "Which country is the medicines company Krka from?"],
    ["Din ce \u021Bar\u0103 provine potica, ruloul de cozonac cu nuc\u0103?", "Which country does potica, the rolled nut cake, come from?"]
  ],
  BA: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Podul Vechi, distrus \xEEn r\u0103zboi \xEEn 1993 \u0219i reconstruit?", "In which country is the Old Bridge, destroyed in the war in 1993 and rebuilt?"],
    ["\xCEn ce \u021Bar\u0103 a fost asasinat arhiducele Franz Ferdinand, \xEEn 1914?", "In which country was Archduke Franz Ferdinand assassinated, in 1914?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 marca convertibil\u0103?", "Which country\u2019s currency is the convertible mark?"],
    ["Ce \u021Bar\u0103 are o ie\u0219ire la mare de doar vreo 20 de kilometri, care taie \xEEn dou\u0103 coasta Croa\u021Biei?", "Which country has only about 20 kilometres of coastline, cutting Croatia\u2019s coast in two?"],
    ["Goran Bregovi\u0107, compozitorul muzicii din filmele lui Kusturica, s-a n\u0103scut \xEEn ce \u021Bar\u0103 de azi?", "Goran Bregovi\u0107, who wrote the music for Kusturica\u2019s films, was born in which present-day country?"]
  ],
  AL: [
    ["Skanderbeg este eroul na\u021Bional al c\u0103rei \u021B\u0103ri?", "Skanderbeg is the national hero of which country?"],
    ["Ce \u021Bar\u0103 are sute de mii de bunc\u0103re de beton, construite \xEEn timpul comunismului?", "Which country has hundreds of thousands of concrete bunkers, built under communism?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 izvorul \u201EOchiul Albastru\u201D (Syri i Kalt\xEBr)?", "In which country is the \u201CBlue Eye\u201D spring (Syri i Kalt\xEBr)?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 lekul?", "Which country\u2019s currency is the lek?"],
    ["Enver Hoxha a fost dictatorul comunist al c\u0103rei \u021B\u0103ri?", "Enver Hoxha was the communist dictator of which country?"],
    ["Din ce \u021Bar\u0103 provine tav\xEB kosi, m\xE2ncarea de miel copt cu iaurt?", "Which country does tav\xEB kosi, lamb baked with yogurt, come from?"]
  ],
  ME: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Golful Kotor?", "In which country is the Bay of Kotor?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 insula-hotel Sveti Stefan?", "In which country is the island hotel of Sveti Stefan?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 M\u0103n\u0103stirea Ostrog, construit\u0103 \xEEn peretele unei st\xE2nci?", "In which country is Ostrog Monastery, built into a cliff face?"],
    ["Care \u021Bar\u0103 s-a desp\u0103r\u021Bit de Serbia \xEEn 2006, prin referendum?", "Which country split from Serbia in 2006 after a referendum?"],
    ["\xCEn filmul \u201ECasino Royale\u201D din 2006, James Bond joac\u0103 poker \xEEntr-un cazinou din ce \u021Bar\u0103?", "In the 2006 film \u201CCasino Royale\u201D, James Bond plays poker at a casino in which country?"]
  ],
  MK: [
    ["Maica Tereza s-a n\u0103scut \xEEn ora\u0219ul care e azi capitala c\u0103rei \u021B\u0103ri?", "Mother Teresa was born in the city that is today the capital of which country?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 bisericu\u021Ba Sf\xE2ntul Ioan Kaneo, pe o st\xE2nc\u0103 deasupra Lacului Ohrid?", "In which country is the little church of Saint John at Kaneo, on a cliff above Lake Ohrid?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 denarul?", "Which country\u2019s currency is the denar?"],
    ["Care \u021Bar\u0103 \u0219i-a schimbat numele \xEEn 2019, ca s\u0103 \xEEncheie o disput\u0103 cu Grecia?", "Which country changed its name in 2019 to end a dispute with Greece?"],
    ["Din ce \u021Bar\u0103 provine tav\u010De grav\u010De, fasolea coapt\u0103 \xEEn vas de lut?", "Which country does tav\u010De grav\u010De, beans baked in a clay pot, come from?"]
  ],
  CY: [
    ["Pe insula c\u0103rei \u021B\u0103ri s-a n\u0103scut zei\u021Ba Afrodita, dup\u0103 legend\u0103?", "On which country\u2019s island was the goddess Aphrodite born, according to legend?"],
    ["Care \u021Bar\u0103 insular\u0103 e \xEEmp\u0103r\u021Bit\u0103 \xEEn dou\u0103 din 1974?", "Which island country has been divided in two since 1974?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 sta\u021Biunea Ayia Napa?", "In which country is the resort of Ayia Napa?"],
    ["Capitala c\u0103rei \u021B\u0103ri, Nicosia, este ultima capital\u0103 din lume \xEEmp\u0103r\u021Bit\u0103 \xEEn dou\u0103?", "The capital of which country, Nicosia, is the last divided capital in the world?"],
    ["Din ce \u021Bar\u0103 provine br\xE2nza halloumi, care se poate frige pe gr\u0103tar?", "Which country does halloumi, the cheese you can grill, come from?"],
    ["Care stat ocup\u0103 a treia insul\u0103 ca m\u0103rime din Marea Mediteran\u0103, dup\u0103 Sicilia \u0219i Sardinia?", "Which country is on the third-largest island in the Mediterranean, after Sicily and Sardinia?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 St\xE2nca Afroditei, unde zei\u021Ba ar fi ie\u0219it din spuma m\u0103rii?", "In which country is Aphrodite\u2019s Rock, where the goddess is said to have risen from the sea foam?"]
  ],
  MD: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Mile\u0219tii Mici, cea mai mare colec\u021Bie de vinuri din lume?", "In which country is Mile\u0219tii Mici, the largest wine collection in the world?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 complexul Orheiul Vechi, cu m\u0103n\u0103stirea s\u0103pat\u0103 \xEEn st\xE2nc\u0103?", "In which country is Old Orhei, with its monastery carved into the rock?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Cetatea Soroca, pe malul Nistrului?", "In which country is Soroca Fortress, on the banks of the Dniester?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 m\u0103n\u0103stirea Saharna, cu cascadele din apropiere?", "In which country is the Saharna Monastery, with its nearby waterfalls?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Gr\u0103dina Public\u0103 \u201E\u0218tefan cel Mare \u0219i Sf\xE2nt\u201D?", "In which country is the \u201CStephen the Great\u201D Public Garden?"],
    ["Ce \u021Bar\u0103 din afara Uniunii Europene are tot leul ca moned\u0103 na\u021Bional\u0103?", "Which country outside the European Union also has the leu as its national currency?"],
    ["Ce \u021Bar\u0103 se afl\u0103 \xEEntre Rom\xE2nia \u0219i Ucraina?", "Which country lies between Romania and Ukraine?"],
    ["Din ce \u021Bar\u0103 era trupa O-Zone, cu piesa \u201EDragostea din tei\u201D?", "Which country was O-Zone, the band behind \u201CDragostea din tei\u201D, from?"],
    ["Din ce \u021Bar\u0103 este proiectul muzical Carla\u2019s Dreams?", "Which country is the music project Carla\u2019s Dreams from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 regiunea separatist\u0103 Transnistria?", "In which country is the breakaway region of Transnistria?"],
    ["Maia Sandu a fost aleas\u0103 \xEEn 2020 pre\u0219edinta c\u0103rei \u021B\u0103ri?", "Maia Sandu was elected president of which country in 2020?"],
    ["Din ce \u021Bar\u0103 sunt vinurile Purcari?", "Which country are Purcari wines from?"],
    ["Din ce \u021Bar\u0103 era poetul Grigore Vieru?", "Which country was the poet Grigore Vieru from?"],
    ["Din ce \u021Bar\u0103 era compozitorul Eugen Doga, autorul valsului din filmul \u201EGinga\u0219a \u0219i tandra mea fiar\u0103\u201D?", "Which country was Eugen Doga, composer of the waltz from the film \u201CMy Sweet and Tender Beast\u201D, from?"],
    ["Din ce \u021Bar\u0103 este forma\u021Bia Zdob \u0219i Zdub?", "Which country is the band Zdob \u0219i Zdub from?"],
    ["Din ce \u021Bar\u0103 provine zeama, supa de g\u0103in\u0103 cu t\u0103i\u021Bei de cas\u0103?", "Which country does zeama, chicken soup with homemade noodles, come from?"]
  ],
  BY: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Cetatea Brest?", "In which country is the Brest Fortress?"],
    ["Pictorul Marc Chagall s-a n\u0103scut \xEEntr-un ora\u0219 care azi se afl\u0103 \xEEn ce \u021Bar\u0103?", "The painter Marc Chagall was born in a city that is today in which country?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Biblioteca Na\u021Bional\u0103 \xEEn form\u0103 de diamant?", "In which country is the diamond-shaped National Library?"],
    ["Aleksandr Luka\u0219enko a devenit \xEEn 1994 pre\u0219edintele c\u0103rei \u021B\u0103ri?", "Alexander Lukashenko became president of which country in 1994?"],
    ["Din ce \u021Bar\u0103 provin draniki, cl\u0103titele din cartofi ra\u0219i servite cu sm\xE2nt\xE2n\u0103?", "Which country do draniki, grated potato pancakes served with sour cream, come from?"]
  ],
  LT: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Dealul Crucilor, cu peste 100.000 de cruci?", "In which country is the Hill of Crosses, with over 100,000 crosses?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Castelul Trakai, pe o insul\u0103 dintr-un lac?", "In which country is Trakai Castle, on an island in a lake?"],
    ["Care a fost prima republic\u0103 sovietic\u0103 care \u0219i-a declarat independen\u021Ba, \xEEn 1990?", "Which was the first Soviet republic to declare independence, in 1990?"],
    ["Care este cea mai sudic\u0103 dintre cele trei \u021B\u0103ri baltice?", "Which is the southernmost of the three Baltic states?"],
    ["Din ce \u021Bar\u0103 este aplica\u021Bia de haine second-hand Vinted?", "Which country is Vinted, the second-hand clothes app, from?"],
    ["Din ce \u021Bar\u0103 provin cepelinai, g\u0103lu\u0219tele mari de cartofi \xEEn form\u0103 de zepelin?", "Which country do cepelinai, big potato dumplings shaped like zeppelins, come from?"],
    ["Din ce \u021Bar\u0103 provine \u0161altibar\u0161\u010Diai, supa rece de sfecl\u0103, de culoare roz aprins?", "Which country does \u0161altibar\u0161\u010Diai, the bright pink cold beetroot soup, come from?"]
  ],
  LV: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Casa Capetelor Negre?", "In which country is the House of the Blackheads?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Palatul Rund\u0101le, numit \u201EVersailles-ul Baltic\u201D?", "In which country is Rund\u0101le Palace, called \u201Cthe Versailles of the Baltics\u201D?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut balerinul Mihail Bar\xEE\u0219nikov?", "In which country was the dancer Mikhail Baryshnikov born?"],
    ["Ce \u021Bar\u0103 se afl\u0103 \xEEntre Estonia \u0219i Lituania?", "Which country lies between Estonia and Lithuania?"],
    ["Din ce \u021Bar\u0103 este compania aerian\u0103 airBaltic, cu avioane verzi?", "Which country is airBaltic, the airline with green planes, from?"]
  ],
  EE: [
    ["Programul Skype a fost creat de programatori din ce \u021Bar\u0103?", "Skype was created by programmers from which country?"],
    ["Ce \u021Bar\u0103 ofer\u0103 \u201Ereziden\u021B\u0103 electronic\u0103\u201D, ca oricine din lume s\u0103-\u0219i poat\u0103 deschide o firm\u0103 acolo online?", "Which country offers \u201Ce-Residency\u201D, so anyone in the world can open a company there online?"],
    ["Din ce \u021Bar\u0103 este aplica\u021Bia de transport Bolt?", "Which country is the ride-hailing app Bolt from?"],
    ["Care este cea mai nordic\u0103 dintre cele trei \u021B\u0103ri baltice?", "Which is the northernmost of the three Baltic states?"],
    ["Care a fost prima \u021Bar\u0103 din lume unde s-a putut vota pe internet la alegerile parlamentare, \xEEn 2007?", "Which was the first country in the world to allow internet voting in a parliamentary election, in 2007?"]
  ],
  CN: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Marele Zid?", "In which country is the Great Wall?"],
    ["\xCEn ce \u021Bar\u0103 tr\u0103iesc \xEEn s\u0103lb\u0103ticie ur\u0219ii panda uria\u0219i?", "In which country do giant pandas live in the wild?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Ora\u0219ul Interzis, palatul \xEEmp\u0103ra\u021Bilor?", "In which country is the Forbidden City, the emperors\u2019 palace?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Armata de Teracot\u0103, cu mii de solda\u021Bi din lut?", "In which country is the Terracotta Army, with its thousands of clay soldiers?"],
    ["\xCEn ce \u021Bar\u0103 a tr\u0103it filozoful Confucius?", "In which country did the philosopher Confucius live?"],
    ["\xCEn ce \u021Bar\u0103 au fost inventate h\xE2rtia, busola \u0219i praful de pu\u0219c\u0103?", "In which country were paper, the compass and gunpowder invented?"],
    ["Mao Zedong a condus ce \u021Bar\u0103?", "Which country did Mao Zedong lead?"],
    ["Ce \u021Bar\u0103 a g\u0103zduit Jocurile Olimpice de var\u0103 din 2008?", "Which country hosted the 2008 Summer Olympics?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 barajul celor Trei Defileuri, cea mai mare hidrocentral\u0103 din lume?", "In which country is the Three Gorges Dam, the largest hydroelectric plant in the world?"],
    ["\xCEn ce \u021Bar\u0103 curge fluviul Yangtze, cel mai lung din Asia?", "In which country does the Yangtze, the longest river in Asia, flow?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Templul Shaolin, faimos pentru kung fu?", "In which country is the Shaolin Temple, famous for kung fu?"],
    ["Din ce \u021Bar\u0103 este aplica\u021Bia TikTok?", "Which country is the TikTok app from?"],
    ["\xCEn ce \u021Bar\u0103 a fost inventat por\u021Belanul?", "In which country was porcelain invented?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 mun\u021Bii Zhangjiajie, care au inspirat mun\u021Bii plutitori din filmul \u201EAvatar\u201D?", "In which country are the Zhangjiajie mountains, which inspired the floating mountains in \u201CAvatar\u201D?"],
    ["Din ce \u021Bar\u0103 sunt firmele de telefoane Huawei \u0219i Xiaomi?", "Which country are the phone makers Huawei and Xiaomi from?"],
    ["Din ce \u021Bar\u0103 provine rasa de c\xE2ini pechinez?", "Which country does the Pekingese dog breed come from?"],
    ["Din ce \u021Bar\u0103 provine ra\u021Ba laqueat\u0103 \u201EPeking\u201D?", "Which country does Peking duck come from?"],
    ["Vazele din por\u021Belan Ming sunt din ce \u021Bar\u0103?", "Which country are Ming porcelain vases from?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 yuanul (renminbi)?", "Which country\u2019s currency is the yuan (renminbi)?"],
    ["Din ce \u021Bar\u0103 provin dim sum, gust\u0103rile mici servite \xEEn co\u0219ule\u021Be de bambus?", "Which country do dim sum, small bites served in bamboo baskets, come from?"],
    ["Din ce \u021Bar\u0103 provine tofu?", "Which country does tofu come from?"],
    ["Din ce \u021Bar\u0103 provine puiul Kung Pao, cu alune \u0219i ardei iu\u021Bi?", "Which country does Kung Pao chicken, with peanuts and chillies, come from?"]
  ],
  JP: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Muntele Fuji?", "In which country is Mount Fuji?"],
    ["Din ce \u021Bar\u0103 vine sushi?", "Which country does sushi come from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 turnul Skytree, cel mai \xEEnalt turn din lume?", "In which country is the Skytree, the tallest tower in the world?"],
    ["Asupra c\u0103rei \u021B\u0103ri au fost aruncate bombe atomice, \xEEn 1945?", "On which country were atomic bombs dropped, in 1945?"],
    ["\xCEn ce \u021Bar\u0103 circul\u0103 trenurile de mare vitez\u0103 Shinkansen?", "In which country do the Shinkansen bullet trains run?"],
    ["Din ce \u021Bar\u0103 provine luptele sumo?", "Which country does sumo wrestling come from?"],
    ["\xCEn ce \u021Bar\u0103 tr\u0103iau r\u0103zboinicii samurai?", "In which country did the samurai warriors live?"],
    ["Din ce \u021Bar\u0103 sunt jocurile Pok\xE9mon?", "Which country are the Pok\xE9mon games from?"],
    ["Din ce \u021Bar\u0103 este firma Nintendo, care a creat jocul Super Mario?", "Which country is Nintendo, creator of Super Mario, from?"],
    ["Din ce \u021Bar\u0103 sunt firmele Toyota, Honda \u0219i Sony?", "Which country are Toyota, Honda and Sony from?"],
    ["Din ce \u021Bar\u0103 provine origami, arta \xEEmp\u0103turirii h\xE2rtiei?", "Which country does origami, the art of paper folding, come from?"],
    ["Din ce \u021Bar\u0103 este personajul Hello Kitty?", "Which country is Hello Kitty from?"],
    ["Din ce \u021Bar\u0103 provine karate?", "Which country does karate come from?"],
    ["Din ce \u021Bar\u0103 provin poeziile scurte haiku?", "Which country do short haiku poems come from?"],
    ["Din ce \u021Bar\u0103 este studioul de anima\u021Bie Ghibli, al lui Hayao Miyazaki?", "Which country is Studio Ghibli, of Hayao Miyazaki, from?"],
    ["\xCEn ce \u021Bar\u0103 e o mare s\u0103rb\u0103toare \xEEnflorirea cire\u0219ilor, numit\u0103 \u201Esakura\u201D?", "In which country is cherry blossom season, called \u201Csakura\u201D, a great celebration?"],
    ["Care \u021Bar\u0103 e numit\u0103 \u201E\u021Aara Soarelui R\u0103sare\u201D?", "Which country is called \u201Cthe Land of the Rising Sun\u201D?"],
    ["Din ce \u021Bar\u0103 provine \xEEmbr\u0103c\u0103mintea tradi\u021Bional\u0103 numit\u0103 kimono?", "Which country does the traditional garment called the kimono come from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 intersec\u021Bia Shibuya, cea mai aglomerat\u0103 trecere de pietoni din lume?", "In which country is the Shibuya crossing, the busiest pedestrian crossing in the world?"],
    ["Din ce \u021Bar\u0103 este monstrul Godzilla, din filme?", "Which country is the film monster Godzilla from?"],
    ["Din ce \u021Bar\u0103 este juc\u0103ria Tamagotchi, animalul de companie electronic?", "Which country is the Tamagotchi, the electronic pet, from?"],
    ["Din ce \u021Bar\u0103 sunt seriile de benzi desenate manga \u201ENaruto\u201D \u0219i \u201EOne Piece\u201D?", "Which country are the manga series \u201CNaruto\u201D and \u201COne Piece\u201D from?"],
    ["Din ce \u021Bar\u0103 era Hachiko, c\xE2inele care \u0219i-a a\u0219teptat st\u0103p\xE2nul la gar\u0103 zece ani?", "Which country was Hachiko, the dog who waited for his owner at a station for ten years, from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 un parc unde c\u0103prioarele se plimb\u0103 libere \u0219i se \xEEnclin\u0103 pentru biscui\u021Bi?", "In which country is a park where deer roam freely and bow for crackers?"],
    ["Din ce \u021Bar\u0103 provine condimentul verde iute wasabi?", "Which country does the hot green condiment wasabi come from?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 yenul?", "Which country\u2019s currency is the yen?"],
    ["Din ce \u021Bar\u0103 provine tempura, legumele \u0219i creve\u021Bii pr\u0103ji\u021Bi \xEEn aluat u\u0219or?", "Which country does tempura, vegetables and prawns fried in light batter, come from?"],
    ["Din ce \u021Bar\u0103 provin pr\u0103jiturile din orez mochi?", "Which country do mochi rice cakes come from?"],
    ["Din ce \u021Bar\u0103 provine b\u0103utura din orez sake?", "Which country does the rice drink sake come from?"],
    ["Din ce \u021Bar\u0103 provine carnea de vit\u0103 Kobe?", "Which country does Kobe beef come from?"]
  ],
  IN: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Taj Mahal?", "In which country is the Taj Mahal?"],
    ["Mahatma Gandhi a luptat pentru independen\u021Ba c\u0103rei \u021B\u0103ri?", "Mahatma Gandhi fought for the independence of which country?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul sf\xE2nt Varanasi, pe malul Gangelui?", "In which country is the holy city of Varanasi, on the banks of the Ganges?"],
    ["\xCEn ce \u021Bar\u0103 se fac filmele de la Bollywood?", "In which country are Bollywood films made?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Templul de Aur al sikh\u0219ilor?", "In which country is the Golden Temple of the Sikhs?"],
    ["Din ce \u021Bar\u0103 provine yoga?", "Which country does yoga come from?"],
    ["\xCEn ce \u021Bar\u0103 a ajutat Maica Tereza s\u0103racii, zeci de ani?", "In which country did Mother Teresa help the poor for decades?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 regiunea Goa, cu plajele ei?", "In which country is the region of Goa, with its beaches?"],
    ["\xCEn ce \u021Bar\u0103 a fost inventat jocul de \u0219ah, \xEEn forma lui veche?", "In which country was chess invented, in its early form?"],
    ["Matematicienii c\u0103rei \u021B\u0103ri au folosit primii cifra zero ca num\u0103r?", "The mathematicians of which country first used zero as a number?"],
    ["Din ce \u021Bar\u0103 este actorul Shah Rukh Khan, \u201ERegele Bollywoodului\u201D?", "Which country is the actor Shah Rukh Khan, \u201Cthe King of Bollywood\u201D, from?"],
    ["Din ce \u021Bar\u0103 provine ceaiul Darjeeling?", "Which country does Darjeeling tea come from?"],
    ["\xCEn ce \u021Bar\u0103 e s\u0103rb\u0103torit cel mai mult Holi, festivalul \xEEn care oamenii se stropesc cu pudre colorate?", "In which country is Holi, the festival where people throw coloured powder, most widely celebrated?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 rupia, cu chipul lui Mahatma Gandhi pe toate bancnotele?", "Which country\u2019s currency is the rupee, with Mahatma Gandhi on every banknote?"],
    ["Din ce \u021Bar\u0103 provine butter chicken, puiul cu sos cremos de ro\u0219ii?", "Which country does butter chicken, in creamy tomato sauce, come from?"],
    ["Din ce \u021Bar\u0103 provine ceaiul cu condimente masala chai?", "Which country does spiced masala chai come from?"]
  ],
  TR: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Hagia Sofia?", "In which country is the Hagia Sophia?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ruinele cet\u0103\u021Bii Troia?", "In which country are the ruins of Troy?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Moscheea Albastr\u0103?", "In which country is the Blue Mosque?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Cappadocia, cu baloanele cu aer cald?", "In which country is Cappadocia, with its hot-air balloons?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Pamukkale, cu terasele albe de calcar?", "In which country is Pamukkale, with its white limestone terraces?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ruinele ora\u0219ului antic Efes?", "In which country are the ruins of the ancient city of Ephesus?"],
    ["Ce \u021Bar\u0103 e \xEEmp\u0103r\u021Bit\u0103 de str\xE2mtoarea Bosfor \xEEntre Europa \u0219i Asia?", "Which country is split between Europe and Asia by the Bosphorus strait?"],
    ["Atat\xFCrk este fondatorul c\u0103rei \u021B\u0103ri moderne?", "Atat\xFCrk is the founder of which modern country?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Marele Bazar, una dintre cele mai vechi pie\u021Be acoperite din lume?", "In which country is the Grand Bazaar, one of the oldest covered markets in the world?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Muntele Ararat, unde ar fi ajuns Arca lui Noe?", "In which country is Mount Ararat, where Noah\u2019s Ark is said to have landed?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Palatul Topkap\u0131, al sultanilor?", "In which country is the Topkap\u0131 Palace of the sultans?"],
    ["Din ce \u021Bar\u0103 provine rahatul (lokum)?", "Which country does lokum, the jelly sweet dusted with sugar, come from?"],
    ["Nastratin Hogea, personajul glumelor, este din ce \u021Bar\u0103?", "Nasreddin Hodja, the character of many jokes, is from which country?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Turnul Galata?", "In which country is the Galata Tower?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 lira \u0219i se \xEEntinde pe dou\u0103 continente, Europa \u0219i Asia?", "Which country has the lira as its currency and spans two continents, Europe and Asia?"],
    ["Din ce \u021Bar\u0103 provine d\xF6ner kebab?", "Which country does d\xF6ner kebab come from?"]
  ],
  KR: [
    ["Din ce \u021Bar\u0103 este forma\u021Bia K-pop BTS?", "Which country is the K-pop band BTS from?"],
    ["Din ce \u021Bar\u0103 sunt firmele Samsung, Hyundai \u0219i LG?", "Which country are Samsung, Hyundai and LG from?"],
    ["Din ce \u021Bar\u0103 este serialul \u201ESquid Game\u201D?", "Which country is the series \u201CSquid Game\u201D from?"],
    ["Din ce \u021Bar\u0103 este c\xE2nt\u0103re\u021Bul PSY, cu piesa \u201EGangnam Style\u201D?", "Which country is the singer PSY, of \u201CGangnam Style\u201D, from?"],
    ["Din ce \u021Bar\u0103 provine taekwondo?", "Which country does taekwondo come from?"],
    ["Ce \u021Bar\u0103 a g\u0103zduit Jocurile Olimpice de iarn\u0103 din 2018?", "Which country hosted the 2018 Winter Olympics?"],
    ["Din ce \u021Bar\u0103 face parte insula vulcanic\u0103 Jeju?", "Which country does the volcanic island of Jeju belong to?"],
    ["Din ce \u021Bar\u0103 este filmul \u201EParasite\u201D, primul film \xEEntr-o limb\u0103 str\u0103in\u0103 care a c\xE2\u0219tigat Oscarul pentru cel mai bun film?", "Which country is the film \u201CParasite\u201D, the first non-English film to win the Oscar for Best Picture, from?"],
    ["Din ce \u021Bar\u0103 este forma\u021Bia K-pop Blackpink?", "Which country is the K-pop group Blackpink from?"]
  ],
  KP: [
    ["Ce \u021Bar\u0103 conduce Kim Jong-un?", "Which country does Kim Jong-un lead?"],
    ["Kim Il-sung a fost fondatorul c\u0103rei \u021B\u0103ri?", "Kim Il-sung was the founder of which country?"]
  ],
  MN: [
    ["\xCEn ce \u021Bar\u0103 de azi s-a n\u0103scut Ginghis Han?", "In which present-day country was Genghis Khan born?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 cea mai rece capital\u0103 din lume, Ulan Bator?", "In which country is the coldest capital in the world, Ulaanbaatar?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 tugrikul?", "Which country\u2019s currency is the t\xF6gr\xF6g (tugrik)?"]
  ],
  TH: [
    ["Ce \u021Bar\u0103 se numea \xEEn trecut Siam?", "Which country used to be called Siam?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 insula Phuket?", "In which country is the island of Phuket?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Insulele Phi Phi?", "In which country are the Phi Phi Islands?"],
    ["Care e singura \u021Bar\u0103 din Asia de Sud-Est care n-a fost niciodat\u0103 colonie european\u0103?", "Which is the only country in Southeast Asia that was never a European colony?"],
    ["Din ce \u021Bar\u0103 provine supa iute tom yum?", "Which country does the spicy tom yum soup come from?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 bahtul?", "Which country\u2019s currency is the baht?"],
    ["Din ce \u021Bar\u0103 provine desertul cu orez lipicios \u0219i mango?", "Which country does mango sticky rice come from?"],
    ["Din ce \u021Bar\u0103 provine curry-ul verde cu lapte de cocos?", "Which country does green curry with coconut milk come from?"]
  ],
  VN: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Golful Ha Long?", "In which country is Ha Long Bay?"],
    ["Din ce \u021Bar\u0103 provine supa pho?", "Which country does pho soup come from?"],
    ["Ho Chi Minh a fost liderul c\u0103rei \u021B\u0103ri?", "Ho Chi Minh was the leader of which country?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 dongul?", "Which country\u2019s currency is the dong?"],
    ["Din ce \u021Bar\u0103 provine sandvi\u0219ul b\xE1nh m\xEC?", "Which country does the b\xE1nh m\xEC sandwich come from?"]
  ],
  KH: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 templul Angkor Wat?", "In which country is the Angkor Wat temple?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 rielul?", "Which country\u2019s currency is the riel?"]
  ],
  ID: [
    ["Din ce \u021Bar\u0103 face parte insula Bali?", "Which country is the island of Bali part of?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 templul budist Borobudur?", "In which country is the Borobudur Buddhist temple?"],
    ["\xCEn ce \u021Bar\u0103 tr\u0103iesc dragonii de Komodo?", "In which country do Komodo dragons live?"],
    ["Din ce \u021Bar\u0103 face parte insula Java?", "Which country is the island of Java part of?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 vulcanul Krakatoa?", "In which country is the Krakatoa volcano?"],
    ["Care e \u021Bara cu cei mai mul\u021Bi musulmani din lume?", "Which country has the most Muslims in the world?"],
    ["Din ce \u021Bar\u0103 face parte insula Sumatra?", "Which country is the island of Sumatra part of?"],
    ["Din ce \u021Bar\u0103 provine tempeh, f\u0103cut din boabe de soia fermentate?", "Which country does tempeh, made from fermented soybeans, come from?"]
  ],
  MY: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Turnurile Petronas?", "In which country are the Petronas Towers?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 ringgitul?", "Which country\u2019s currency is the ringgit?"],
    ["Din ce \u021Bar\u0103 provine nasi lemak, orezul g\u0103tit \xEEn lapte de cocos, m\xE2ncarea na\u021Bional\u0103?", "Which country does nasi lemak, rice cooked in coconut milk, the national dish, come from?"]
  ],
  PH: [
    ["\xCEn ce \u021Bar\u0103 a murit navigatorul Magellan, \xEEn 1521?", "In which country did the navigator Magellan die, in 1521?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 insula Boracay, cu plaja alb\u0103?", "In which country is the island of Boracay, with its white beach?"],
    ["Din ce \u021Bar\u0103 provine adobo, carnea g\u0103tit\u0103 \xEEn o\u021Bet \u0219i sos de soia?", "Which country does adobo, meat cooked in vinegar and soy sauce, come from?"],
    ["Din ce \u021Bar\u0103 provine desertul halo-halo, cu ghea\u021B\u0103 ras\u0103 \u0219i fructe?", "Which country does halo-halo, the shaved ice dessert with fruit, come from?"]
  ],
  AE: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Burj Khalifa, cea mai \xEEnalt\u0103 cl\u0103dire din lume?", "In which country is the Burj Khalifa, the tallest building in the world?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 insula artificial\u0103 Palm Jumeirah, \xEEn form\u0103 de palmier?", "In which country is Palm Jumeirah, the artificial island shaped like a palm tree?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 hotelul Burj Al Arab, \xEEn form\u0103 de vel\u0103?", "In which country is the Burj Al Arab hotel, shaped like a sail?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 singurul muzeu Luvru din afara Fran\u021Bei?", "In which country is the only Louvre museum outside France?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 parcul de distrac\u021Bii Ferrari World, pe insula Yas?", "In which country is the Ferrari World theme park, on Yas Island?"]
  ],
  SA: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 cel mai sf\xE2nt ora\u0219 al islamului, spre care se roag\u0103 musulmanii?", "In which country is the holiest city of Islam, which Muslims face when they pray?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Kaaba, cel mai sf\xE2nt loc al islamului?", "In which country is the Kaaba, the holiest site in Islam?"],
    ["\xCEn ce \u021Bar\u0103 este \xEEnmorm\xE2ntat profetul Mahomed?", "In which country is the Prophet Muhammad buried?"]
  ],
  JO: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul antic Petra, s\u0103pat \xEEn st\xE2nc\u0103?", "In which country is Petra, the ancient city carved into rock?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 de\u0219ertul Wadi Rum, unde s-au filmat scene de pe Marte?", "In which country is the Wadi Rum desert, where scenes set on Mars were filmed?"]
  ],
  IL: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 fort\u0103rea\u021Ba Masada, pe v\xE2rful unei st\xE2nci din de\u0219ert?", "In which country is the Masada fortress, on top of a desert rock?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 shekelul?", "Which country\u2019s currency is the shekel?"]
  ],
  IR: [
    ["Ce \u021Bar\u0103 se numea \xEEn trecut Persia?", "Which country used to be called Persia?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ruinele ora\u0219ului Persepolis?", "In which country are the ruins of Persepolis?"],
    ["Care \u021Bar\u0103 produce cel mai mult \u0219ofran din lume?", "Which country produces the most saffron in the world?"]
  ],
  IQ: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ruinele Babilonului?", "In which country are the ruins of Babylon?"],
    ["\xCEn ce \u021Bar\u0103 se aflau Gr\u0103dinile Suspendate ale Babilonului, una dintre cele 7 minuni ale lumii antice?", "In which country were the Hanging Gardens of Babylon, one of the 7 wonders of the ancient world?"],
    ["\xCEntre r\xE2urile Tigru \u0219i Eufrat se afla Mesopotamia. \xCEn ce \u021Bar\u0103 e azi cea mai mare parte a ei?", "Mesopotamia lay between the Tigris and Euphrates rivers. In which country is most of it today?"]
  ],
  LK: [
    ["Ce \u021Bar\u0103, faimoas\u0103 pentru ceai, se numea \xEEn trecut Ceylon?", "Which country, famous for its tea, used to be called Ceylon?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Sigiriya, fort\u0103rea\u021Ba de pe v\xE2rful unei st\xE2nci uria\u0219e?", "In which country is Sigiriya, the fortress on top of a giant rock?"]
  ],
  QA: [
    ["Ce \u021Bar\u0103 a g\u0103zduit Campionatul Mondial de fotbal din 2022?", "Which country hosted the 2022 FIFA World Cup?"],
    ["Din ce \u021Bar\u0103 este televiziunea de \u0219tiri Al Jazeera?", "Which country is the Al Jazeera news channel from?"]
  ],
  KZ: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 cosmodromul Baikonur, de unde a zburat Iuri Gagarin?", "In which country is the Baikonur Cosmodrome, where Yuri Gagarin launched from?"],
    ["Care e cea mai mare \u021Bar\u0103 din lume f\u0103r\u0103 ie\u0219ire la ocean?", "Which is the largest landlocked country in the world?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 tenge?", "Which country\u2019s currency is the tenge?"]
  ],
  UZ: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 pia\u021Ba Registan, cu cele trei \u0219coli cu mozaicuri albastre?", "In which country is Registan Square, with its three blue-tiled schools?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul vechi Buhara?", "In which country is the old city of Bukhara?"]
  ],
  LB: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul antic Byblos, unul dintre cele mai vechi din lume?", "In which country is the ancient city of Byblos, one of the oldest in the world?"]
  ],
  TW: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 zg\xE2rie-norul cu 101 etaje care a fost cel mai \xEEnalt din lume \xEEntre 2004 \u0219i 2010?", "In which country is the 101-storey skyscraper that was the world\u2019s tallest from 2004 to 2010?"],
    ["\xCEn ce \u021Bar\u0103 a fost inventat ceaiul cu perle de tapioca (bubble tea)?", "In which country was bubble tea invented?"],
    ["Ce insul\u0103-\u021Bar\u0103 era numit\u0103 de navigatorii portughezi \u201EFormosa\u201D?", "Which island country did Portuguese sailors call \u201CFormosa\u201D?"]
  ],
  NP: [
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut Buddha?", "In which country was Buddha born?"],
    ["Din ce \u021Bar\u0103 provin solda\u021Bii gurkha?", "Which country do the Gurkha soldiers come from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 muntele Annapurna?", "In which country is Mount Annapurna?"]
  ],
  BT: [
    ["Ce \u021Bar\u0103 mic\u0103 din Himalaya m\u0103soar\u0103 \u201EFericirea Na\u021Bional\u0103 Brut\u0103\u201D \xEEn loc de bog\u0103\u021Bie?", "Which small Himalayan country measures \u201CGross National Happiness\u201D instead of wealth?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 m\u0103n\u0103stirea Cuibul Tigrului, ag\u0103\u021Bat\u0103 de o st\xE2nc\u0103?", "In which country is the Tiger\u2019s Nest monastery, clinging to a cliff?"]
  ],
  PK: [
    ["Din ce \u021Bar\u0103 este Malala Yousafzai, cea mai t\xE2n\u0103r\u0103 laureat\u0103 a Premiului Nobel?", "Which country is Malala Yousafzai, the youngest Nobel Prize laureate, from?"]
  ],
  BD: [
    ["Din ce \u021Bar\u0103 este Muhammad Yunus, laureatul Nobel care a inventat microcreditele pentru s\u0103raci?", "Which country is Muhammad Yunus, the Nobel laureate who pioneered microloans for the poor, from?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 taka?", "Which country\u2019s currency is the taka?"]
  ],
  AF: [
    ["\xCEn ce \u021Bar\u0103 se aflau statuile uria\u0219e ale lui Buddha de la Bamiyan, distruse \xEEn 2001?", "In which country were the giant Buddhas of Bamiyan, destroyed in 2001?"]
  ],
  GE: [
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut Stalin?", "In which country was Stalin born?"],
    ["\xCEn ce \u021Bar\u0103 se face vin de 8.000 de ani, \xEEn vase de lut \xEEngropate, numite qvevri?", "In which country has wine been made for 8,000 years in buried clay jars called qvevri?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 lari?", "Which country\u2019s currency is the lari?"],
    ["Din ce \u021Bar\u0103 provine khachapuri, p\xE2inea \xEEn form\u0103 de barc\u0103 cu br\xE2nz\u0103 \u0219i ou?", "Which country does khachapuri, the boat-shaped bread with cheese and egg, come from?"]
  ],
  AM: [
    ["Care \u021Bar\u0103 a fost prima din lume care a adoptat cre\u0219tinismul ca religie de stat, \xEEn anul 301?", "Which country was the first in the world to adopt Christianity as a state religion, in the year 301?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 dramul?", "Which country\u2019s currency is the dram?"]
  ],
  AZ: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Flame Towers, trei zg\xE2rie-nori \xEEn form\u0103 de fl\u0103c\u0103ri?", "In which country are the Flame Towers, three flame-shaped skyscrapers?"]
  ],
  SY: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ruinele ora\u0219ului antic Palmira?", "In which country are the ruins of the ancient city of Palmyra?"]
  ],
  YE: [
    ["Cafeaua mocha \xEE\u0219i trage numele de la un port din ce \u021Bar\u0103?", "Mocha coffee is named after a port in which country?"]
  ],
  OM: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Marea Moschee a Sultanului Qaboos?", "In which country is the Sultan Qaboos Grand Mosque?"]
  ],
  MM: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Pagoda Shwedagon, acoperit\u0103 cu aur?", "In which country is the Shwedagon Pagoda, covered in gold?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 kyatul?", "Which country\u2019s currency is the kyat?"]
  ],
  LA: [
    ["Ce \u021Bar\u0103 are ca moned\u0103 kipul?", "Which country\u2019s currency is the kip?"]
  ],
  TM: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 \u201EPoarta Iadului\u201D, un crater de gaz care arde din 1971?", "In which country is the \u201CGate to Hell\u201D, a gas crater that has been burning since 1971?"]
  ],
  KG: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Lacul Iss\xEEk-Kul, \xEEnconjurat de mun\u021Bi?", "In which country is Lake Issyk-Kul, surrounded by mountains?"]
  ],
  AU: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 opera cu acoperi\u0219ul \xEEn form\u0103 de p\xE2nze de corabie?", "In which country is the opera house with a roof shaped like sails?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 st\xE2nca uria\u0219\u0103 Uluru?", "In which country is the giant rock Uluru?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Marea Barier\u0103 de Corali?", "In which country is the Great Barrier Reef?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 podul de o\u021Bel Harbour Bridge, poreclit \u201EUmera\u0219ul\u201D?", "In which country is the steel Harbour Bridge, nicknamed \u201Cthe Coathanger\u201D?"],
    ["\xCEn ce \u021Bar\u0103 tr\u0103iesc \xEEn s\u0103lb\u0103ticie koala?", "In which country do koalas live in the wild?"],
    ["Din ce \u021Bar\u0103 provine bumerangul?", "Which country does the boomerang come from?"],
    ["\xCEn ce \u021Bar\u0103 tr\u0103ie\u0219te ornitorincul, mamiferul cu cioc de ra\u021B\u0103 care face ou\u0103?", "In which country does the platypus, the duck-billed mammal that lays eggs, live?"],
    ["Din ce \u021Bar\u0103 este actorul Hugh Jackman?", "Which country is the actor Hugh Jackman from?"],
    ["Din ce \u021Bar\u0103 este forma\u021Bia rock AC/DC?", "Which country is the rock band AC/DC from?"],
    ["Din ce \u021Bar\u0103 face parte insula Tasmania?", "Which country does the island of Tasmania belong to?"],
    ["Ce \u021Bar\u0103 a g\u0103zduit Jocurile Olimpice de var\u0103 din 2000?", "Which country hosted the 2000 Summer Olympics?"],
    ["Din ce \u021Bar\u0103 este c\xE2nt\u0103rea\u021Ba Kylie Minogue?", "Which country is the singer Kylie Minogue from?"],
    ["Din ce \u021Bar\u0103 provine pasta tartinabil\u0103 Vegemite?", "Which country does Vegemite spread come from?"],
    ["\xCEn ce \u021Bar\u0103 tr\u0103ie\u0219te c\xE2inele s\u0103lbatic dingo?", "In which country does the wild dog called the dingo live?"],
    ["Din ce \u021Bar\u0103 provine pr\u0103jitura lamington, cu ciocolat\u0103 \u0219i nuc\u0103 de cocos?", "Which country does the lamington cake, with chocolate and coconut, come from?"]
  ],
  NZ: [
    ["\xCEn ce \u021Bar\u0103 au fost filmate filmele \u201ESt\u0103p\xE2nul Inelelor\u201D?", "In which country were \u201CThe Lord of the Rings\u201D films shot?"],
    ["Pas\u0103rea kiwi este simbolul c\u0103rei \u021B\u0103ri?", "The kiwi bird is the symbol of which country?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 satul hobbi\u021Bilor, Hobbiton, din filme?", "In which country is Hobbiton, the hobbit village from the films?"],
    ["Din ce \u021Bar\u0103 este echipa de rugby All Blacks, care danseaz\u0103 haka?", "Which country are the All Blacks, the rugby team that performs the haka, from?"],
    ["Din ce \u021Bar\u0103 era Edmund Hillary, unul dintre primii doi oameni care au urcat pe Everest?", "Which country was Edmund Hillary, one of the first two people to climb Everest, from?"],
    ["Care a fost prima \u021Bar\u0103 din lume \xEEn care femeile au putut vota, \xEEn 1893?", "Which was the first country in the world where women could vote, in 1893?"],
    ["\xCEn ce \u021Bar\u0103 a ap\u0103rut primul centru comercial de bungee jumping?", "In which country did the first commercial bungee jumping site open?"],
    ["Maorii sunt poporul b\u0103\u0219tina\u0219 al c\u0103rei \u021B\u0103ri?", "The M\u0101ori are the native people of which country?"],
    ["Din ce \u021Bar\u0103 este c\xE2nt\u0103rea\u021Ba Lorde?", "Which country is the singer Lorde from?"]
  ],
  PG: [
    ["\xCEn ce \u021Bar\u0103 se vorbesc cele mai multe limbi din lume, peste 800?", "In which country are the most languages in the world spoken, over 800?"]
  ],
  FJ: [
    ["Ce \u021Bar\u0103 insular\u0103 din Pacific a c\xE2\u0219tigat primul ei aur olimpic la rugby \xEEn 7, \xEEn 2016?", "Which Pacific island country won its first Olympic gold in rugby sevens, in 2016?"]
  ],
  VU: [
    ["Pe insula Pentecost a c\u0103rei \u021B\u0103ri sar oamenii de pe turnuri lega\u021Bi cu liane, str\u0103mo\u0219ul bungee jumping-ului?", "On the island of Pentecost in which country do men jump from towers tied with vines, the ancestor of bungee jumping?"]
  ],
  SB: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 insula Guadalcanal, unde a avut loc o b\u0103t\u0103lie celebr\u0103 \xEEn 1942?", "In which country is the island of Guadalcanal, scene of a famous 1942 battle?"]
  ],
  EG: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Marea Piramid\u0103 a lui Keops?", "In which country is the Great Pyramid of Khufu?"],
    ["Faraonul Tutankhamon a domnit \xEEn ce \u021Bar\u0103?", "In which country did the pharaoh Tutankhamun rule?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Marele Sfinx?", "In which country is the Great Sphinx?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Canalul Suez?", "In which country is the Suez Canal?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 templele de la Abu Simbel?", "In which country are the temples of Abu Simbel?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Valea Regilor, cu mormintele faraonilor?", "In which country is the Valley of the Kings, with the pharaohs\u2019 tombs?"],
    ["Cleopatra a fost regina c\u0103rei \u021B\u0103ri?", "Cleopatra was queen of which country?"],
    ["Din ce \u021Bar\u0103 este fotbalistul Mohamed Salah?", "Which country is the footballer Mohamed Salah from?"],
    ["\xCEn ce \u021Bar\u0103 se afla cea mai faimoas\u0103 bibliotec\u0103 a Antichit\u0103\u021Bii, fondat\u0103 de Ptolemei?", "In which country was the most famous library of antiquity, founded by the Ptolemies?"],
    ["\xCEn ce \u021Bar\u0103 se afla faimosul far antic, una dintre cele 7 minuni ale lumii antice?", "In which country was the famous ancient lighthouse, one of the 7 wonders of the ancient world?"],
    ["Hieroglifele erau scrierea c\u0103rei \u021B\u0103ri antice?", "Hieroglyphs were the writing of which ancient country?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Muntele Sinai, unde Moise ar fi primit cele Zece Porunci?", "In which country is Mount Sinai, where Moses is said to have received the Ten Commandments?"],
    ["Ramses al II-lea a fost faraonul c\u0103rei \u021B\u0103ri?", "Ramesses II was pharaoh of which country?"],
    ["Zei\u021Ba-pisic\u0103 Bastet era venerat\u0103 \xEEn ce \u021Bar\u0103 antic\u0103?", "In which ancient country was the cat goddess Bastet worshipped?"],
    ["Din ce \u021Bar\u0103 provine koshari, amestecul de orez, linte \u0219i paste?", "Which country does koshari, the mix of rice, lentils and pasta, come from?"]
  ],
  ZA: [
    ["Nelson Mandela a fost pre\u0219edintele c\u0103rei \u021B\u0103ri?", "Nelson Mandela was president of which country?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Capul Bunei Speran\u021Be?", "In which country is the Cape of Good Hope?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Muntele Mas\u0103, cu v\xE2rful plat?", "In which country is Table Mountain, with its flat top?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Parcul Na\u021Bional Kruger?", "In which country is Kruger National Park?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 insula Robben, unde a fost \xEEnchis Nelson Mandela?", "In which country is Robben Island, where Nelson Mandela was imprisoned?"],
    ["Ce \u021Bar\u0103 a g\u0103zduit Campionatul Mondial de fotbal din 2010, primul din Africa?", "Which country hosted the 2010 FIFA World Cup, the first in Africa?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut Elon Musk?", "In which country was Elon Musk born?"],
    ["Din ce \u021Bar\u0103 este actri\u021Ba Charlize Theron?", "Which country is the actress Charlize Theron from?"],
    ["\xCEn ce \u021Bar\u0103 a existat apartheidul, separarea oamenilor dup\u0103 culoarea pielii, p\xE2n\u0103 \xEEn 1994?", "In which country did apartheid, the separation of people by skin colour, exist until 1994?"],
    ["Ce \u021Bar\u0103 are trei capitale?", "Which country has three capitals?"],
    ["Din ce \u021Bar\u0103 este comediantul Trevor Noah?", "Which country is the comedian Trevor Noah from?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 randul?", "Which country\u2019s currency is the rand?"],
    ["Din ce \u021Bar\u0103 provine biltong, carnea uscat\u0103 condimentat\u0103?", "Which country does biltong, the spiced dried meat, come from?"],
    ["Din ce \u021Bar\u0103 provine ceaiul ro\u0219u rooibos?", "Which country does red rooibos tea come from?"]
  ],
  KE: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 rezerva\u021Bia Masai Mara, faimoas\u0103 pentru safari?", "In which country is the Maasai Mara reserve, famous for safaris?"],
    ["Tat\u0103l lui Barack Obama era din ce \u021Bar\u0103?", "Which country was Barack Obama\u2019s father from?"]
  ],
  TZ: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Muntele Kilimanjaro, cel mai \xEEnalt din Africa?", "In which country is Mount Kilimanjaro, the highest in Africa?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Parcul Na\u021Bional Serengeti?", "In which country is Serengeti National Park?"],
    ["Din ce \u021Bar\u0103 face parte insula Zanzibar?", "Which country does the island of Zanzibar belong to?"],
    ["Freddie Mercury, solistul forma\u021Biei Queen, s-a n\u0103scut \xEEn Zanzibar. Din ce \u021Bar\u0103 face parte azi?", "Freddie Mercury, lead singer of Queen, was born in Zanzibar. Which country is it part of today?"]
  ],
  MA: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Moscheea Hassan al II-lea, construit\u0103 par\u021Bial deasupra oceanului?", "In which country is the Hassan II Mosque, built partly over the ocean?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Chefchaouen, ora\u0219ul cu toate casele vopsite \xEEn albastru?", "In which country is Chefchaouen, the town with all its houses painted blue?"],
    ["Care a fost prima echip\u0103 din Africa care a ajuns \xEEn semifinalele Campionatului Mondial de fotbal, \xEEn 2022?", "Which was the first African team to reach the semi-finals of the FIFA World Cup, in 2022?"],
    ["Din ce \u021Bar\u0103 provine uleiul de argan?", "Which country does argan oil come from?"]
  ],
  TN: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ruinele Cartaginei?", "In which country are the ruins of Carthage?"],
    ["\xCEn ce \u021Bar\u0103 au fost filmate scenele de pe planeta Tatooine din \u201ER\u0103zboiul stelelor\u201D?", "In which country were the planet Tatooine scenes from \u201CStar Wars\u201D filmed?"],
    ["Din ce \u021Bar\u0103 face parte insula Djerba?", "Which country does the island of Djerba belong to?"]
  ],
  DZ: [
    ["Care e cea mai mare \u021Bar\u0103 din Africa ca suprafa\u021B\u0103?", "Which is the largest country in Africa by area?"]
  ],
  NG: [
    ["Care e cea mai populat\u0103 \u021Bar\u0103 din Africa?", "Which is the most populous country in Africa?"],
    ["\xCEn ce \u021Bar\u0103 se fac filmele de la \u201ENollywood\u201D?", "In which country are \u201CNollywood\u201D films made?"],
    ["Din ce \u021Bar\u0103 este c\xE2nt\u0103re\u021Bul Burna Boy?", "Which country is the singer Burna Boy from?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 naira?", "Which country\u2019s currency is the naira?"]
  ],
  ET: [
    ["\xCEn ce \u021Bar\u0103 \xEE\u0219i are originea cafeaua?", "In which country did coffee originate?"],
    ["Ce \u021Bar\u0103 se numea \xEEn trecut Abisinia?", "Which country used to be called Abyssinia?"],
    ["\xCEn ce \u021Bar\u0103 a fost g\u0103sit scheletul \u201ELucy\u201D, unul dintre cei mai vechi str\u0103mo\u0219i ai omului?", "In which country was \u201CLucy\u201D, one of the oldest human ancestors, found?"],
    ["Haile Selassie a fost \xEEmp\u0103ratul c\u0103rei \u021B\u0103ri?", "Haile Selassie was emperor of which country?"],
    ["Ce \u021Bar\u0103 folose\u0219te un calendar cu 13 luni?", "Which country uses a calendar with 13 months?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 birrul?", "Which country\u2019s currency is the birr?"]
  ],
  MG: [
    ["Pe ce insul\u0103-\u021Bar\u0103 tr\u0103iesc lemurii \xEEn s\u0103lb\u0103ticie?", "On which island country do lemurs live in the wild?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Aleea Baobabilor?", "In which country is the Avenue of the Baobabs?"],
    ["Care \u021Bar\u0103 e cel mai mare produc\u0103tor de vanilie din lume?", "Which country is the world\u2019s largest producer of vanilla?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 ariary?", "Which country\u2019s currency is the ariary?"]
  ],
  GH: [
    ["Ce \u021Bar\u0103 african\u0103 se numea \xEEn trecut Coasta de Aur?", "Which African country used to be called the Gold Coast?"],
    ["Din ce \u021Bar\u0103 era Kofi Annan, fost secretar general al ONU?", "Which country was Kofi Annan, former UN Secretary-General, from?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 cedi?", "Which country\u2019s currency is the cedi?"]
  ],
  SN: [
    ["\xCEn ce \u021Bar\u0103 se termina, p\xE2n\u0103 \xEEn 2007, cel mai faimos raliu din lume, care pornea din Europa?", "In which country did the world\u2019s most famous rally, which started in Europe, finish until 2007?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Lacul Roz (Retba), cu apa colorat\u0103 \xEEn roz?", "In which country is the Pink Lake (Retba), with its pink-coloured water?"]
  ],
  CD: [
    ["Ce \u021Bar\u0103 se numea \xEEn trecut Zair?", "Which country used to be called Zaire?"],
    ["\xCEn ce \u021Bar\u0103 a avut loc meciul de box \u201ERumble in the Jungle\u201D dintre Muhammad Ali \u0219i George Foreman, \xEEn 1974?", "In which country did the \u201CRumble in the Jungle\u201D boxing match between Muhammad Ali and George Foreman take place, in 1974?"]
  ],
  LY: [
    ["Ce \u021Bar\u0103 a condus Muammar Gaddafi?", "Which country did Muammar Gaddafi rule?"]
  ],
  SD: [
    ["\xCEn ce \u021Bar\u0103 se unesc Nilul Alb \u0219i Nilul Albastru?", "In which country do the White Nile and the Blue Nile meet?"]
  ],
  CM: [
    ["Din ce \u021Bar\u0103 este fotbalistul Samuel Eto\u2019o?", "Which country is the footballer Samuel Eto\u2019o from?"]
  ],
  CI: [
    ["Din ce \u021Bar\u0103 este fotbalistul Didier Drogba?", "Which country is the footballer Didier Drogba from?"]
  ],
  BW: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Delta Okavango?", "In which country is the Okavango Delta?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 pula?", "Which country\u2019s currency is the pula?"]
  ],
  ML: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul legendar Timbuktu?", "In which country is the legendary city of Timbuktu?"],
    ["Mansa Musa, considerat cel mai bogat om din istorie, a fost regele unui imperiu cu acela\u0219i nume ca ce \u021Bar\u0103 de azi?", "Mansa Musa, considered the richest person in history, ruled an empire with the same name as which present-day country?"]
  ],
  SO: [
    ["Care \u021Bar\u0103 are cel mai lung \u021B\u0103rm de pe continentul african?", "Which country has the longest coastline on mainland Africa?"]
  ],
  NA: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Sossusvlei, cu dunele ro\u0219ii uria\u0219e?", "In which country is Sossusvlei, with its giant red dunes?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Coasta Scheletelor, plin\u0103 de epave?", "In which country is the Skeleton Coast, full of shipwrecks?"]
  ],
  UG: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 P\u0103durea Bwindi, casa gorilelor de munte?", "In which country is the Bwindi Forest, home of the mountain gorillas?"],
    ["\xCEn ce \u021Bar\u0103 porne\u0219te Nilul din Lacul Victoria?", "In which country does the Nile leave Lake Victoria?"]
  ],
  RW: [
    ["Ce \u021Bar\u0103 african\u0103 e numit\u0103 \u201E\u021Bara celor o mie de dealuri\u201D?", "Which African country is called \u201Cthe land of a thousand hills\u201D?"]
  ],
  LS: [
    ["Ce \u021Bar\u0103 e \xEEnconjurat\u0103 \xEEn \xEEntregime de Africa de Sud?", "Which country is entirely surrounded by South Africa?"]
  ],
  LR: [
    ["Ce \u021Bar\u0103 african\u0103 a fost fondat\u0103 de fo\u0219ti sclavi elibera\u021Bi din Statele Unite?", "Which African country was founded by freed former slaves from the United States?"],
    ["Din ce \u021Bar\u0103 este George Weah, fotbalist c\xE2\u0219tig\u0103tor al Balonului de Aur, devenit apoi pre\u0219edinte?", "Which country is George Weah, Ballon d\u2019Or-winning footballer who later became president, from?"]
  ],
  SS: [
    ["Care e cea mai nou\u0103 \u021Bar\u0103 din lume, independent\u0103 din 2011?", "Which is the world\u2019s newest country, independent since 2011?"]
  ],
  MR: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 \u201EOchiul Saharei\u201D, un cerc uria\u0219 de roci care se vede din spa\u021Biu?", "In which country is the \u201CEye of the Sahara\u201D, a giant rock circle visible from space?"]
  ],
  US: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Statuia Libert\u0103\u021Bii?", "In which country is the Statue of Liberty?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Muntele Rushmore, cu fe\u021Bele a patru pre\u0219edin\u021Bi sculptate \xEEn st\xE2nc\u0103?", "In which country is Mount Rushmore, with four presidents\u2019 faces carved in rock?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 podul Golden Gate?", "In which country is the Golden Gate Bridge?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Casa Alb\u0103?", "In which country is the White House?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Marele Canion?", "In which country is the Grand Canyon?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 zg\xE2rie-norul Empire State Building?", "In which country is the Empire State Building?"],
    ["\xCEn ce \u021Bar\u0103 s-a deschis primul Disneyland, \xEEn 1955?", "In which country did the first Disneyland open, in 1955?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Parcul Na\u021Bional Yellowstone?", "In which country is Yellowstone National Park?"],
    ["Din ce \u021Bar\u0103 era c\xE2nt\u0103re\u021Bul Michael Jackson?", "Which country was the singer Michael Jackson from?"],
    ["Din ce \u021Bar\u0103 era Elvis Presley, \u201ERegele rock and roll-ului\u201D?", "Which country was Elvis Presley, \u201Cthe King of Rock and Roll\u201D, from?"],
    ["Ce \u021Bar\u0103 a trimis primii oameni pe Lun\u0103, \xEEn 1969?", "Which country sent the first people to the Moon, in 1969?"],
    ["Abraham Lincoln a fost pre\u0219edintele c\u0103rei \u021B\u0103ri?", "Abraham Lincoln was president of which country?"],
    ["Din ce \u021Bar\u0103 sunt firmele Apple, Microsoft \u0219i Google?", "Which country are Apple, Microsoft and Google from?"],
    ["Din ce \u021Bar\u0103 sunt Coca-Cola \u0219i McDonald\u2019s?", "Which country are Coca-Cola and McDonald\u2019s from?"],
    ["\xCEn ce \u021Bar\u0103 se joac\u0103 Super Bowl, finala ligii NFL?", "In which country is the Super Bowl, the NFL final, played?"],
    ["Din ce \u021Bar\u0103 fac parte Alaska \u0219i Hawaii?", "Which country do Alaska and Hawaii belong to?"],
    ["\xCEn ce \u021Bar\u0103 au zburat fra\u021Bii Wright cu primul avion, \xEEn 1903?", "In which country did the Wright brothers fly the first aeroplane, in 1903?"],
    ["Martin Luther King a luptat pentru drepturile civile \xEEn ce \u021Bar\u0103?", "In which country did Martin Luther King fight for civil rights?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 pia\u021Ba Times Square?", "In which country is Times Square?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 parcul Central Park?", "In which country is Central Park?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 fosta \xEEnchisoare de pe insula Alcatraz?", "In which country is the former prison on Alcatraz Island?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 barajul Hoover?", "In which country is the Hoover Dam?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Capitoliul, cl\u0103direa Congresului?", "In which country is the Capitol, the building of Congress?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Pentagonul?", "In which country is the Pentagon?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Walk of Fame, aleea cu stele ale vedetelor?", "In which country is the Walk of Fame, the sidewalk with stars of celebrities?"],
    ["Din ce \u021Bar\u0103 este c\xE2nt\u0103rea\u021Ba Beyonc\xE9?", "Which country is the singer Beyonc\xE9 from?"],
    ["Din ce \u021Bar\u0103 este c\xE2nt\u0103rea\u021Ba Taylor Swift?", "Which country is the singer Taylor Swift from?"],
    ["Din ce \u021Bar\u0103 este baschetbalistul Michael Jordan?", "Which country is the basketball player Michael Jordan from?"],
    ["Din ce \u021Bar\u0103 este tenismena Serena Williams?", "Which country is the tennis player Serena Williams from?"],
    ["Din ce \u021Bar\u0103 era inventatorul Thomas Edison?", "Which country was the inventor Thomas Edison from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Route 66, drumul legendar de aproape 4.000 km?", "In which country is Route 66, the legendary road almost 4,000 km long?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Silicon Valley, \u201Evalea\u201D firmelor de tehnologie?", "In which country is Silicon Valley, home of the tech companies?"],
    ["George Washington a fost primul pre\u0219edinte al c\u0103rei \u021B\u0103ri?", "George Washington was the first president of which country?"],
    ["Pe bancnota de un dolar a c\u0103rei \u021B\u0103ri apare George Washington?", "On which country\u2019s one-dollar bill does George Washington appear?"],
    ["Din ce \u021Bar\u0103 provin pr\u0103jiturile de ciocolat\u0103 brownies?", "Which country do chocolate brownies come from?"],
    ["Din ce \u021Bar\u0103 provine whisky-ul bourbon, din Kentucky?", "Which country does bourbon whiskey, from Kentucky, come from?"]
  ],
  CA: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Turnul CN?", "In which country is the CN Tower?"],
    ["Din ce \u021Bar\u0103 este c\xE2nt\u0103rea\u021Ba C\xE9line Dion?", "Which country is the singer C\xE9line Dion from?"],
    ["Din ce \u021Bar\u0103 este c\xE2nt\u0103re\u021Bul Justin Bieber?", "Which country is the singer Justin Bieber from?"],
    ["Din ce \u021Bar\u0103 este hocheistul Wayne Gretzky, \u201EMarele\u201D?", "Which country is the hockey player Wayne Gretzky, \u201CThe Great One\u201D, from?"],
    ["\xCEn ce \u021Bar\u0103 patruleaz\u0103 poli\u021Bi\u0219tii c\u0103lare \xEEn uniforme ro\u0219ii, numi\u021Bi \u201EMounties\u201D?", "In which country do the red-coated mounted police called \u201CMounties\u201D patrol?"],
    ["Din ce \u021Bar\u0103 provine siropul de ar\u021Bar?", "Which country does maple syrup come from?"],
    ["Din ce \u021Bar\u0103 este actorul Ryan Reynolds?", "Which country is the actor Ryan Reynolds from?"],
    ["Din ce \u021Bar\u0103 este c\xE2nt\u0103re\u021Bul Drake?", "Which country is the singer Drake from?"],
    ["Din ce \u021Bar\u0103 provine m\xE2ncarea poutine, cartofi pr\u0103ji\u021Bi cu br\xE2nz\u0103 \u0219i sos?", "Which country does poutine, fries with cheese curds and gravy, come from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 provincia Qu\xE9bec, unde se vorbe\u0219te franceza?", "In which country is the province of Quebec, where French is spoken?"]
  ],
  MX: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 piramida maya\u0219\u0103 Chich\xE9n Itz\xE1?", "In which country is the Mayan pyramid of Chich\xE9n Itz\xE1?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Piramida Soarelui de la Teotihuacan?", "In which country is the Pyramid of the Sun at Teotihuacan?"],
    ["Din ce \u021Bar\u0103 provin tacos?", "Which country do tacos come from?"],
    ["Din ce \u021Bar\u0103 provine muzica mariachi?", "Which country does mariachi music come from?"],
    ["Din ce \u021Bar\u0103 era pictori\u021Ba Frida Kahlo?", "Which country was the painter Frida Kahlo from?"],
    ["\xCEn ce \u021Bar\u0103 se s\u0103rb\u0103tore\u0219te Ziua Mor\u021Bilor, cu cranii colorate \u0219i flori portocalii?", "In which country is the Day of the Dead celebrated, with colourful skulls and orange flowers?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 sta\u021Biunea Canc\xFAn?", "In which country is the resort of Canc\xFAn?"],
    ["\xCEn ce \u021Bar\u0103 de azi se afla Tenochtitlan, capitala aztecilor?", "In which present-day country was Tenochtitlan, the Aztec capital?"],
    ["Din ce \u021Bar\u0103 provine tequila?", "Which country does tequila come from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 sta\u021Biunea Acapulco?", "In which country is the resort of Acapulco?"],
    ["Din ce \u021Bar\u0103 provine lupta \u201Elucha libre\u201D, cu lupt\u0103tori masca\u021Bi?", "Which country does \u201Clucha libre\u201D, wrestling with masked fighters, come from?"],
    ["Din ce \u021Bar\u0103 este regizorul Guillermo del Toro?", "Which country is the director Guillermo del Toro from?"],
    ["Din ce \u021Bar\u0103 provine guacamole?", "Which country does guacamole come from?"],
    ["Din ce \u021Bar\u0103 provine burrito?", "Which country does the burrito come from?"],
    ["Din ce \u021Bar\u0103 provin nachos?", "Which country do nachos come from?"]
  ],
  CU: [
    ["Ce \u021Bar\u0103 a condus Fidel Castro?", "Which country did Fidel Castro lead?"],
    ["\xCEn ce \u021Bar\u0103 circul\u0103 pe str\u0103zi multe ma\u0219ini americane vechi, din anii \u201950?", "In which country do many 1950s American cars still drive the streets?"],
    ["Din ce \u021Bar\u0103 sunt cele mai faimoase trabucuri din lume?", "Which country are the world\u2019s most famous cigars from?"],
    ["\xCEn ce \u021Bar\u0103 a avut loc invazia e\u0219uat\u0103 din Golful Porcilor, \xEEn 1961?", "In which country did the failed Bay of Pigs invasion take place, in 1961?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 plaja Varadero?", "In which country is Varadero beach?"],
    ["Din ce \u021Bar\u0103 provine cocktailul mojito?", "Which country does the mojito cocktail come from?"]
  ],
  JM: [
    ["Din ce \u021Bar\u0103 era muzicianul Bob Marley?", "Which country was the musician Bob Marley from?"],
    ["Din ce \u021Bar\u0103 este sprinterul Usain Bolt?", "Which country is the sprinter Usain Bolt from?"],
    ["Din ce \u021Bar\u0103 provine muzica reggae?", "Which country does reggae music come from?"],
    ["Ce \u021Bar\u0103 tropical\u0103 a avut o echip\u0103 de bob la Olimpiada de iarn\u0103 din 1988, cea din filmul \u201ECool Runnings\u201D?", "Which tropical country had a bobsleigh team at the 1988 Winter Olympics, the one from the film \u201CCool Runnings\u201D?"],
    ["Din ce \u021Bar\u0103 provine puiul condimentat \u201Ejerk chicken\u201D?", "Which country does spicy \u201Cjerk chicken\u201D come from?"]
  ],
  PA: [
    ["Prin ce \u021Bar\u0103 trece canalul care leag\u0103 Oceanul Atlantic de Oceanul Pacific?", "Which country does the canal linking the Atlantic and Pacific Oceans cross?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 balboa, al\u0103turi de dolarul american?", "Which country\u2019s currency is the balboa, alongside the US dollar?"]
  ],
  HT: [
    ["Care \u021Bar\u0103 a devenit, \xEEn 1804, prima republic\u0103 condus\u0103 de fo\u0219ti sclavi?", "Which country became, in 1804, the first republic led by former slaves?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 gourde?", "Which country\u2019s currency is the gourde?"]
  ],
  DO: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 sta\u021Biunea Punta Cana?", "In which country is the Punta Cana resort?"]
  ],
  CR: [
    ["Care \u021Bar\u0103 din America Central\u0103 nu mai are armat\u0103 din 1948?", "Which Central American country has had no army since 1948?"],
    ["\xCEn ce \u021Bar\u0103 \xEE\u0219i spun oamenii \u201EPura vida!\u201D ca salut?", "In which country do people say \u201CPura vida!\u201D as a greeting?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 col\xF3nul?", "Which country\u2019s currency is the col\xF3n?"]
  ],
  GT: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ruinele maya\u0219e de la Tikal?", "In which country are the Mayan ruins of Tikal?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 quetzalul, numit dup\u0103 o pas\u0103re?", "Which country\u2019s currency is the quetzal, named after a bird?"]
  ],
  BZ: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Marea Gaur\u0103 Albastr\u0103, o groap\u0103 uria\u0219\u0103 \xEEn mare?", "In which country is the Great Blue Hole, a giant sinkhole in the sea?"]
  ],
  BS: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 plaja cu porcii care \xEEnoat\u0103, \xEEn insulele Exuma?", "In which country is the beach with swimming pigs, in the Exuma islands?"]
  ],
  HN: [
    ["Ce \u021Bar\u0103 are ca moned\u0103 lempira?", "Which country\u2019s currency is the lempira?"]
  ],
  NI: [
    ["Ce \u021Bar\u0103 are ca moned\u0103 c\xF3rdoba?", "Which country\u2019s currency is the c\xF3rdoba?"]
  ],
  SV: [
    ["Care e cea mai mic\u0103 \u021Bar\u0103 ca suprafa\u021B\u0103 din America Central\u0103 continental\u0103?", "Which is the smallest country by area in mainland Central America?"]
  ],
  BR: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 statuia lui Hristos M\xE2ntuitorul, cu bra\u021Bele deschise?", "In which country is the open-armed statue of Christ the Redeemer?"],
    ["Din ce \u021Bar\u0103 era fotbalistul Pel\xE9?", "Which country was the footballer Pel\xE9 from?"],
    ["\xCEn ce \u021Bar\u0103 are loc cel mai mare carnaval din lume, cu \u0219coli de samba?", "In which country is the world\u2019s biggest carnival, with its samba schools, held?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 plaja Copacabana?", "In which country is Copacabana Beach?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 cea mai mare parte a p\u0103durii amazoniene?", "In which country is most of the Amazon rainforest?"],
    ["Din ce \u021Bar\u0103 este fotbalistul Neymar?", "Which country is the footballer Neymar from?"],
    ["Din ce \u021Bar\u0103 este fotbalistul Ronaldinho?", "Which country is the footballer Ronaldinho from?"],
    ["Din ce \u021Bar\u0103 provine dansul samba?", "Which country does the samba dance come from?"],
    ["Care e singura \u021Bar\u0103 din America de Sud unde se vorbe\u0219te portugheza?", "Which is the only country in South America where Portuguese is spoken?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 muntele C\u0103p\u0103\u021B\xE2na de Zah\u0103r?", "In which country is Sugarloaf Mountain?"],
    ["Din ce \u021Bar\u0103 era pilotul de Formula 1 Ayrton Senna?", "Which country was the Formula 1 driver Ayrton Senna from?"],
    ["Care \u021Bar\u0103 e cel mai mare produc\u0103tor de cafea din lume?", "Which country is the world\u2019s largest coffee producer?"],
    ["Din ce \u021Bar\u0103 este fotbalistul Kak\xE1?", "Which country is the footballer Kak\xE1 from?"],
    ["Din ce \u021Bar\u0103 este fotomodelul Gisele B\xFCndchen?", "Which country is the model Gisele B\xFCndchen from?"],
    ["Din ce \u021Bar\u0103 este scriitorul Paulo Coelho, autorul c\u0103r\u021Bii \u201EAlchimistul\u201D?", "Which country is the writer Paulo Coelho, author of \u201CThe Alchemist\u201D, from?"],
    ["Din ce \u021Bar\u0103 provine capoeira, un amestec de lupt\u0103 \u0219i dans?", "Which country does capoeira, a mix of martial art and dance, come from?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 realul?", "Which country\u2019s currency is the real?"],
    ["Din ce \u021Bar\u0103 provine cocktailul caipirinha?", "Which country does the caipirinha cocktail come from?"],
    ["Din ce \u021Bar\u0103 provine feijoada, toc\u0103ni\u021Ba de fasole neagr\u0103?", "Which country does feijoada, the black bean stew, come from?"],
    ["Din ce \u021Bar\u0103 provin chiflele cu br\xE2nz\u0103 p\xE3o de queijo?", "Which country do p\xE3o de queijo cheese buns come from?"],
    ["Din ce \u021Bar\u0103 provin bomboanele de ciocolat\u0103 brigadeiro?", "Which country do brigadeiro chocolate sweets come from?"]
  ],
  AR: [
    ["Din ce \u021Bar\u0103 este fotbalistul Lionel Messi?", "Which country is the footballer Lionel Messi from?"],
    ["Din ce \u021Bar\u0103 era fotbalistul Diego Maradona?", "Which country was the footballer Diego Maradona from?"],
    ["Din ce \u021Bar\u0103 era Papa Francisc?", "Which country was Pope Francis from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ghe\u021Barul Perito Moreno?", "In which country is the Perito Moreno Glacier?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut revolu\u021Bionarul Che Guevara?", "In which country was the revolutionary Che Guevara born?"],
    ["Eva Per\xF3n, \u201EEvita\u201D, a fost prima doamn\u0103 a c\u0103rei \u021B\u0103ri?", "Eva Per\xF3n, \u201CEvita\u201D, was first lady of which country?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Ushuaia, numit \u201Eora\u0219ul de la cap\u0103tul lumii\u201D?", "In which country is Ushuaia, called \u201Cthe city at the end of the world\u201D?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Aconcagua, cel mai \xEEnalt munte din America?", "In which country is Aconcagua, the highest mountain in the Americas?"],
    ["Din ce \u021Bar\u0103 vine cel mai cunoscut vin Malbec, din regiunea Mendoza?", "Which country does the best-known Malbec wine, from the Mendoza region, come from?"]
  ],
  PE: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Machu Picchu?", "In which country is Machu Picchu?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Liniile Nazca, desene uria\u0219e \xEEn de\u0219ert?", "In which country are the Nazca Lines, giant drawings in the desert?"],
    ["\xCEn ce \u021Bar\u0103 se afla capitala Imperiului Inca?", "In which country was the capital of the Inca Empire?"],
    ["Din ce \u021Bar\u0103 vine ursule\u021Bul Paddington, potrivit pove\u0219tii?", "Which country does Paddington Bear come from, according to the story?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 solul?", "Which country\u2019s currency is the sol?"],
    ["Ceviche, pe\u0219tele marinat \xEEn suc de l\u0103m\xE2ie, e considerat m\xE2ncarea na\u021Bional\u0103 a c\u0103rei \u021B\u0103ri?", "Ceviche, fish marinated in lime juice, is considered the national dish of which country?"]
  ],
  CL: [
    ["Din ce \u021Bar\u0103 face parte Insula Pa\u0219telui, cu statuile Moai?", "Which country does Easter Island, with its Moai statues, belong to?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 de\u0219ertul Atacama, unul dintre cele mai uscate locuri de pe P\u0103m\xE2nt?", "In which country is the Atacama Desert, one of the driest places on Earth?"],
    ["Din ce \u021Bar\u0103 era poetul Pablo Neruda?", "Which country was the poet Pablo Neruda from?"],
    ["Care e cea mai lung\u0103 \u0219i \xEEngust\u0103 \u021Bar\u0103 din lume?", "Which is the longest and narrowest country in the world?"]
  ],
  CO: [
    ["Din ce \u021Bar\u0103 este c\xE2nt\u0103rea\u021Ba Shakira?", "Which country is the singer Shakira from?"],
    ["Din ce \u021Bar\u0103 era scriitorul Gabriel Garc\xEDa M\xE1rquez, autorul romanului \u201EUn veac de singur\u0103tate\u201D?", "Which country was the writer Gabriel Garc\xEDa M\xE1rquez, author of \u201COne Hundred Years of Solitude\u201D, from?"],
    ["Juan Valdez, cu cat\xE2rul lui, e simbolul cafelei din ce \u021Bar\u0103?", "Juan Valdez, with his mule, is the symbol of coffee from which country?"],
    ["Din ce \u021Bar\u0103 era pictorul Fernando Botero, cu personajele lui rotunjoare?", "Which country was the painter Fernando Botero, with his plump figures, from?"],
    ["Din ce \u021Bar\u0103 este c\xE2nt\u0103re\u021Bul J Balvin?", "Which country is the singer J Balvin from?"]
  ],
  VE: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Salto \xC1ngel, cea mai \xEEnalt\u0103 cascad\u0103 din lume?", "In which country is Angel Falls, the highest waterfall in the world?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut Sim\xF3n Bol\xEDvar, eliberatorul Americii de Sud?", "In which country was Sim\xF3n Bol\xEDvar, the liberator of South America, born?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 bol\xEDvarul?", "Which country\u2019s currency is the bol\xEDvar?"]
  ],
  EC: [
    ["Din ce \u021Bar\u0103 fac parte Insulele Gal\xE1pagos?", "Which country do the Gal\xE1pagos Islands belong to?"],
    ["\xCEn ce \u021Bar\u0103 se fac de fapt p\u0103l\u0103riile Panama?", "In which country are Panama hats actually made?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 monumentul Mitad del Mundo, \u201EMijlocul Lumii\u201D?", "In which country is the Mitad del Mundo monument, \u201Cthe Middle of the World\u201D?"]
  ],
  BO: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Salar de Uyuni, cel mai mare de\u0219ert de sare din lume?", "In which country is the Salar de Uyuni, the largest salt flat in the world?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 La Paz, cel mai \xEEnalt ora\u0219-capital\u0103 din lume?", "In which country is La Paz, the highest capital city in the world?"]
  ],
  UY: [
    ["Din ce \u021Bar\u0103 este atacantul Luis Su\xE1rez?", "Which country is the striker Luis Su\xE1rez from?"]
  ],
  GY: [
    ["Care e singura \u021Bar\u0103 din America de Sud cu limba oficial\u0103 engleza?", "Which is the only country in South America with English as its official language?"]
  ],
  SR: [
    ["Care \u021Bar\u0103 din America de Sud are ca limb\u0103 oficial\u0103 neerlandeza?", "Which South American country has Dutch as its official language?"]
  ],
  PY: [
    ["Care \u021Bar\u0103 din America de Sud nu are ie\u0219ire la mare, \xEEn afar\u0103 de Bolivia?", "Apart from Bolivia, which South American country is landlocked?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 guaran\xEDul?", "Which country\u2019s currency is the guaran\xED?"]
  ],
  BJ: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Ganvi\xE9, satul construit pe piloni deasupra unui lac?", "In which country is Ganvi\xE9, the village built on stilts above a lake?"]
  ],
  AO: [
    ["Ce \u021Bar\u0103 are ca moned\u0103 kwanza?", "Which country\u2019s currency is the kwanza?"]
  ],
  MZ: [
    ["Ce \u021Bar\u0103 are ca moned\u0103 meticalul?", "Which country\u2019s currency is the metical?"]
  ]
};

// src/moderation.js
var SUBSTRINGS = [
  // engleză
  "fuck",
  "fuk",
  "fck",
  "fvck",
  "shit",
  "bitch",
  "biatch",
  "nigger",
  "nigga",
  "faggot",
  "whore",
  "slut",
  "pussy",
  "asshole",
  "arsehole",
  "bastard",
  "motherf",
  "wank",
  "twat",
  "retard",
  "blowjob",
  "handjob",
  "dildo",
  "jizz",
  "pornhub",
  "penis",
  "vagina",
  "hitler",
  "rapist",
  "kkk",
  "cocksuck",
  "dickhead",
  "bollock",
  "shithead",
  "douche",
  // română
  "pula",
  "pizd",
  "futai",
  "futut",
  "futem",
  "futumi",
  "futuma",
  "futui",
  "muist",
  "muiec",
  "coaie",
  "curvel",
  "curvar",
  "curvasar",
  "tarfa",
  "sloboz",
  "labagi",
  "gaoaz",
  "bulang",
  "poponar",
  "homalau",
  "cacat",
  "jidan",
  "bozgor",
  "mortiimati",
  "mortiimatii",
  "dumnezeiimati"
], WORDS = [
  // engleză
  "ass",
  "arse",
  "cunt",
  "cunts",
  "dick",
  "dicks",
  "cock",
  "cocks",
  "cum",
  "sex",
  "sexy",
  "tits",
  "boob",
  "boobs",
  "fag",
  "fags",
  "nazi",
  "nazis",
  "rape",
  "piss",
  "hoe",
  "hoes",
  "anal",
  "scum",
  "chink",
  "kike",
  "coon",
  "porn",
  "porno",
  "kk",
  // română
  "fut",
  "futu",
  "futi",
  "futa",
  "fute",
  "muie",
  "muia",
  "coi",
  "coaiele",
  "cur",
  "curu",
  "curul",
  "curva",
  "curve",
  "curvo",
  "laba",
  "labe",
  "sugi",
  "suge",
  "suga",
  "pisat",
  "pis",
  "rahat",
  "cioara",
  "cioroi",
  "mortii",
  "bulan",
  "bou",
  "boule",
  "tampit",
  "tampita",
  "dobitoc",
  "idiot",
  "idioata",
  "handicapat",
  "handicapata",
  "retardat",
  "retardata"
], ALLOWED = ["shiitake", "copula", "scapula", "populara", "populare", "spulber", "scunthorpe", "assassin"], LEET = { 0: "o", 1: "i", 2: "z", 3: "e", 4: "a", 5: "s", 6: "g", 7: "t", 8: "b", 9: "g", "@": "a", $: "s", "!": "i", "|": "i", "\u20AC": "e", "\xA3": "l" };
function simplify(text) {
  return String(text).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[0-9@$!|€£]/g, (ch) => LEET[ch] ?? ch).replace(/(.)\1{2,}/g, "$1$1");
}
var WORD_SET = new Set(WORDS), hasSubstring = (s) => SUBSTRINGS.some((w) => s.includes(w)), squeeze = (s) => s.replace(/(.)\1+/g, "$1");
function isInappropriateName(name) {
  let s = simplify(name);
  for (let w of ALLOWED) s = s.split(w).join(" ");
  let tokens = s.split(/[^a-z]+/).filter(Boolean), joined = tokens.join("");
  if (hasSubstring(s) || hasSubstring(joined) || hasSubstring(squeeze(joined))) return !0;
  for (let t of tokens)
    if (WORD_SET.has(t) || WORD_SET.has(squeeze(t))) return !0;
  let run = "";
  for (let t of [...tokens, ""]) {
    if (t.length === 1) {
      run += t;
      continue;
    }
    if (run.length >= 2 && (WORD_SET.has(run) || hasSubstring(run))) return !0;
    run = "";
  }
  return !1;
}

// src/validation.js
var TRIVIA_CODES = new Set(Object.keys(trivia_default).filter((code) => trivia_default[code]?.length)), POOLS = Object.fromEntries(Object.keys(REGIONS).map((r) => [r, poolFor(countries_default, r)])), POOLS_BY_MODE = Object.fromEntries(
  Object.keys(MODES).map((m) => [m, Object.fromEntries(Object.keys(REGIONS).map((r) => [r, poolFor(countries_default, r, m, TRIVIA_CODES)]))])
), poolOf = (region, mode = "countries") => POOLS_BY_MODE[mode]?.[region] ?? POOLS[region], isRegion = (r) => typeof r == "string" && Object.hasOwn(REGIONS, r), MIN_SECONDS_PER_QUESTION = 0.5, MIN_ANSWER_SECONDS = 0.25, MAX_ANSWER_SECONDS = 3600, CLOCK_TOLERANCE = 0.9, fail = (error, status = 400) => ({ ok: !1, error, status }), INVISIBLE = /[\u0000-\u001f\u007f-\u009f­​-‏‪-‮⁠-⁩﻿]/g;
function cleanName(raw) {
  return typeof raw != "string" ? "" : raw.normalize("NFC").replace(INVISIBLE, "").replace(/\s+/g, " ").trim();
}
function validateName(raw) {
  let name = cleanName(raw);
  return name ? [...name].length > NAME_MAX_LENGTH ? fail(`Numele poate avea cel mult ${NAME_MAX_LENGTH} caractere.`) : /[<>]/.test(name) ? fail("Numele con\u021Bine caractere nepermise.") : isInappropriateName(name) ? fail("Numele nu este potrivit pentru clasament. Alege alt nume.") : { ok: !0, name } : fail("Scrie un nume pentru clasament.");
}
function validateSubmission(body, game, nowMs = Date.now()) {
  if (!body || typeof body != "object") return fail("Date lips\u0103.");
  if (!game) return fail("Sesiunea de joc a expirat sau a fost deja salvat\u0103. Joac\u0103 din nou.", 410);
  let n = validateName(body.name);
  if (!n.ok) return n;
  let { answers, score } = body;
  if (!Number.isInteger(score) || score < 0) return fail("Scor invalid.");
  if (!Array.isArray(answers) || answers.length !== game.codes.length) return fail("Sesiunea de joc nu este complet\u0103.");
  let total = 0, correct = 0, declaredSeconds = 0, declaredMs = 0;
  for (let i = 0; i < answers.length; i++) {
    let a = answers[i];
    if (!a || typeof a != "object" || a.code !== game.codes[i] || typeof a.found != "boolean" || !Number.isInteger(a.wrong) || a.wrong < 0 || a.wrong > MAX_WRONG) return fail("R\u0103spuns invalid.");
    if (a.ms !== void 0) {
      if (!Number.isInteger(a.ms) || a.ms < 0 || a.ms > MAX_ANSWER_SECONDS * 1e3) return fail("R\u0103spuns invalid.");
      declaredMs += a.ms;
    }
    if (!a.found) continue;
    if (a.wrong >= MAX_WRONG) return fail("R\u0103spuns invalid.");
    let t = a.seconds;
    if (typeof t != "number" || !Number.isFinite(t) || t < MIN_ANSWER_SECONDS || t > MAX_ANSWER_SECONDS || a.ms !== void 0 && a.ms + 10 < t * 1e3) return fail("R\u0103spuns invalid.");
    total += pointsFor(t, a.wrong), declaredSeconds += t, correct++;
  }
  if (total !== score) return fail("Scorul nu corespunde r\u0103spunsurilor.");
  let realSeconds = (nowMs - game.startedAt) / 1e3;
  if (realSeconds < answers.length * MIN_SECONDS_PER_QUESTION) return fail("Jocul a fost terminat prea repede.");
  if (Math.max(declaredSeconds, declaredMs / 1e3) * CLOCK_TOLERANCE > realSeconds) return fail("Timpii r\u0103spunsurilor nu corespund sesiunii.");
  let board = boardKey(game.mode, game.region), timeMs = totalTimeMs(answers);
  return {
    ok: !0,
    entry: { name: n.name, score, correct, total: answers.length, ...timeMs === void 0 ? {} : { timeMs }, region: game.region, board }
  };
}

// worker/src/index.js
var DEFAULTS = {
  GITHUB_REPO: "alexandrustoian/country-founder-clasament",
  GITHUB_BRANCH: "main",
  LEADERBOARD_PATH: "clasament.json",
  STATS_PATH: "statistici.json",
  ALLOWED_ORIGINS: "https://pauzadejoc.ro,https://www.pauzadejoc.ro,https://alexandrustoian.github.io"
}, SESSION_TTL_MS = 7200 * 1e3, MAX_PER_REGION = 200, TOP_DEFAULT = 10, TOP_MAX = 50, setting = (env, key) => env && env[key] || DEFAULTS[key], enc = new TextEncoder(), dec = new TextDecoder();
function b64urlEncode(bytes) {
  let bin = "";
  for (let b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function b64urlDecode(str) {
  let bin = atob(str.replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
}
function base64ToUtf8(b64) {
  let bin = atob(b64.replace(/\s/g, ""));
  return dec.decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
}
function bytesToBase64(bytes) {
  let bin = "";
  for (let i = 0; i < bytes.length; i += 32768) bin += String.fromCharCode(...bytes.subarray(i, i + 32768));
  return btoa(bin);
}
var HttpError = class extends Error {
  constructor(status, message) {
    super(message), this.status = status;
  }
};
async function sessionKey(env) {
  let raw = enc.encode(`country-founder-session:${env.SESSION_SECRET || env.GITHUB_TOKEN}`);
  return crypto.subtle.importKey("raw", raw, { name: "HMAC", hash: "SHA-256" }, !1, ["sign", "verify"]);
}
async function signSession(env, payload) {
  let body = enc.encode(JSON.stringify(payload)), sig = new Uint8Array(await crypto.subtle.sign("HMAC", await sessionKey(env), body));
  return `${b64urlEncode(body)}.${b64urlEncode(sig)}`;
}
async function verifySession(env, token, now = Date.now()) {
  if (typeof token != "string" || token.length > 4e3 || !token.includes(".")) return null;
  try {
    let [b, s] = token.split("."), body = b64urlDecode(b);
    if (!await crypto.subtle.verify("HMAC", await sessionKey(env), b64urlDecode(s), body)) return null;
    let p = JSON.parse(dec.decode(body));
    return !isRegion(p.r) || !Array.isArray(p.c) || !Number.isFinite(p.t) || p.m !== void 0 && !isMode(p.m) || now - p.t > SESSION_TTL_MS || p.t > now + 6e4 ? null : { id: p.id, region: p.r, mode: p.m ?? DEFAULT_MODE, codes: p.c, startedAt: p.t };
  } catch {
    return null;
  }
}
function shuffledCodes(pool, count) {
  let codes = pool.map((c) => c.code), rnd = new Uint32Array(codes.length);
  crypto.getRandomValues(rnd);
  for (let i = codes.length - 1; i > 0; i--) {
    let j = rnd[i] % (i + 1);
    [codes[i], codes[j]] = [codes[j], codes[i]];
  }
  return codes.slice(0, count);
}
var githubRemaining = 1 / 0, STATS_MIN_REMAINING = 1500, STATS_MAX_PER_MINUTE = 60, statsWrites = [];
async function githubRequest(env, method, query = "", body, file = setting(env, "LEADERBOARD_PATH")) {
  let repo = setting(env, "GITHUB_REPO");
  if (!/^[\w.-]+\/[\w.-]+$/.test(repo)) throw new Error("GITHUB_REPO invalid");
  let path = file.split("/").map(encodeURIComponent).join("/"), res = await fetch(`https://api.github.com/repos/${repo}/contents/${path}${query}`, {
    method,
    headers: {
      Authorization: `Bearer ${env.GITHUB_TOKEN}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "country-founder-leaderboard",
      ...body ? { "Content-Type": "application/json" } : {}
    },
    body: body ? JSON.stringify(body) : void 0
  }), left = Number.parseInt(res.headers?.get?.("x-ratelimit-remaining"), 10);
  return Number.isFinite(left) && (githubRemaining = left), res;
}
function statsAllowed() {
  if (githubRemaining < STATS_MIN_REMAINING) return !1;
  let now = Date.now();
  return statsWrites = statsWrites.filter((t) => now - t < 6e4), statsWrites.length >= STATS_MAX_PER_MINUTE ? !1 : (statsWrites.push(now), !0);
}
function normalize(data) {
  let board = {};
  for (let r of Object.keys(BOARDS)) {
    let rows = Array.isArray(data?.[r]) ? data[r] : [];
    board[r] = rows.filter((x) => x && typeof x.name == "string" && Number.isFinite(x.score)).sort(compareScores);
  }
  return board;
}
async function readBoard(env) {
  let branch = encodeURIComponent(setting(env, "GITHUB_BRANCH")), res = await githubRequest(env, "GET", `?ref=${branch}`);
  if (res.status === 404) return { board: normalize({}), sha: null };
  if (!res.ok) throw new HttpError(502, "Clasamentul nu poate fi citit acum.");
  let file = await res.json(), data = {};
  try {
    data = JSON.parse(base64ToUtf8(file.content || ""));
  } catch {
    throw new HttpError(502, "Fi\u0219ierul de clasament nu este un JSON valid.");
  }
  return { board: normalize(data), sha: file.sha };
}
async function writeBoard(env, board, sha, message) {
  let content = bytesToBase64(enc.encode(`${JSON.stringify(board, null, 2)}
`)), res = await githubRequest(env, "PUT", "", {
    message,
    content,
    branch: setting(env, "GITHUB_BRANCH"),
    ...sha ? { sha } : {}
  });
  if (res.status === 409 || res.status === 422) return !1;
  if (!res.ok) throw new HttpError(502, "Scorul nu a putut fi salvat acum. \xCEncearc\u0103 din nou.");
  return !0;
}
var publicRow = ({ id, name, score, correct, total, timeMs, date }) => ({ id, name, score, correct, total, timeMs, date }), STAT_FIELDS = ["\xEEncepute", "terminate", "salvate"], RECENT_FINISHED = 500;
function normalizeStats(data) {
  let zero = () => Object.fromEntries(STAT_FIELDS.map((f) => [f, 0])), fix = (o) => Object.fromEntries(STAT_FIELDS.map((f) => [f, Number.isInteger(o?.[f]) ? o[f] : 0])), byRegion = {};
  for (let r of Object.values(BOARDS)) byRegion[r.label] = fix(data?.["pe continente"]?.[r.label] ?? zero());
  let recent = data?.["_intern (nu modifica)"]?.terminate;
  return {
    actualizat: data?.actualizat ?? null,
    total: fix(data?.total ?? zero()),
    "pe continente": byRegion,
    "_intern (nu modifica)": { terminate: Array.isArray(recent) ? recent.slice(-RECENT_FINISHED) : [] }
  };
}
async function readStats(env) {
  let branch = encodeURIComponent(setting(env, "GITHUB_BRANCH")), res = await githubRequest(env, "GET", `?ref=${branch}`, void 0, setting(env, "STATS_PATH"));
  if (res.status === 404) return { stats: normalizeStats({}), sha: void 0 };
  if (!res.ok) throw new Error(`statistici: citire e\u0219uat\u0103 (${res.status})`);
  let f = await res.json(), data = {};
  try {
    data = JSON.parse(base64ToUtf8(f.content || ""));
  } catch {
    data = {};
  }
  return { stats: normalizeStats(data), sha: f.sha };
}
async function savedCount(env, key, fallback) {
  try {
    let { stats } = await readStats(env);
    return Math.max(stats["pe continente"][BOARDS[key].label].salvate, fallback);
  } catch {
    return fallback;
  }
}
async function bumpStats(env, key, field, gameId) {
  if (!statsAllowed()) return;
  let file = setting(env, "STATS_PATH");
  for (let attempt = 0; attempt < 6; attempt++) {
    let { stats, sha } = await readStats(env);
    if (gameId) {
      let seen = stats["_intern (nu modifica)"].terminate;
      if (seen.includes(gameId)) return;
      seen.push(gameId), seen.length > RECENT_FINISHED && seen.splice(0, seen.length - RECENT_FINISHED);
    }
    let label = BOARDS[key].label;
    stats.total[field]++, stats["pe continente"][label][field]++, stats.actualizat = (/* @__PURE__ */ new Date()).toISOString();
    let put = await githubRequest(
      env,
      "PUT",
      "",
      {
        message: `Statistici: joc ${field.replace(/e$/, "")} \u2013 ${label}`,
        content: bytesToBase64(enc.encode(`${JSON.stringify(stats, null, 2)}
`)),
        branch: setting(env, "GITHUB_BRANCH"),
        ...sha ? { sha } : {}
      },
      file
    );
    if (put.ok) return;
    if (put.status !== 409 && put.status !== 422) throw new Error(`statistici: scriere e\u0219uat\u0103 (${put.status})`);
    await new Promise((r) => setTimeout(r, 200 + Math.random() * 500));
  }
}
function inBackground(ctx, promise) {
  let safe = promise.catch((err) => console.error(err));
  if (ctx?.waitUntil) ctx.waitUntil(safe);
  else return safe;
}
var hits = /* @__PURE__ */ new Map();
function rateLimited(ip, bucket, max) {
  let key = `${bucket}:${ip}`, now = Date.now(), list = (hits.get(key) || []).filter((t) => now - t < 6e4);
  return list.length >= max ? !0 : (list.push(now), hits.set(key, list), hits.size > 1e4 && hits.clear(), !1);
}
async function createGame(env, body, ctx) {
  if (!isRegion(body?.region)) throw new HttpError(400, "Continent necunoscut.");
  let mode = body.mode ?? DEFAULT_MODE;
  if (!isMode(mode)) throw new HttpError(400, "Mod de joc necunoscut.");
  let pool = poolOf(body.region, mode), codes = shuffledCodes(pool, questionsFor(body.region, pool.length)), payload = { id: crypto.randomUUID(), r: body.region, c: codes, t: Date.now() };
  mode !== DEFAULT_MODE && (payload.m = mode);
  let id = await signSession(env, payload);
  return await inBackground(ctx, bumpStats(env, boardKey(mode, body.region), "\xEEncepute")), { status: 201, body: { id, region: body.region, mode, codes } };
}
async function finishGame(env, body, ctx) {
  let game = await verifySession(env, body?.gameId);
  if (!game) throw new HttpError(410, "Sesiune necunoscut\u0103 sau expirat\u0103.");
  return await inBackground(ctx, bumpStats(env, boardKey(game.mode, game.region), "terminate", game.id)), { status: 202, body: { ok: !0 } };
}
async function submitScore(env, body, url, ctx) {
  let game = await verifySession(env, body?.gameId), result = validateSubmission(body, game);
  if (!result.ok) throw new HttpError(result.status, result.error);
  let { region: _region, board: key, ...entry } = result.entry, limit = limitOf(url);
  for (let attempt = 0; attempt < 5; attempt++) {
    let { board, sha } = await readBoard(env);
    if (Object.values(board).some((rows2) => rows2.some((r) => r.id === game.id)))
      throw new HttpError(410, "Scorul acestui joc a fost deja salvat.");
    let row = { ...entry, date: (/* @__PURE__ */ new Date()).toISOString(), id: game.id }, rows = [...board[key], row].sort(compareScores), rank = rows.indexOf(row) + 1;
    board[key] = rows.slice(0, MAX_PER_REGION);
    let label = `${BOARDS[key].label}: ${entry.name} \u2013 ${entry.score} puncte`;
    if (await writeBoard(env, board, sha, `Clasament: ${label}`)) {
      let saved = await savedCount(env, key, board[key].length - 1) + 1;
      return await clearBoardCache(key), await inBackground(ctx, bumpStats(env, key, "salvate")), {
        status: 201,
        body: { id: row.id, rank, total: Math.max(saved, board[key].length), top: board[key].slice(0, limit).map(publicRow) }
      };
    }
    await new Promise((r) => setTimeout(r, 150 + Math.random() * 350));
  }
  throw new HttpError(503, "Prea multe scoruri salvate \xEEn acela\u0219i timp. \xCEncearc\u0103 din nou.");
}
var BOARD_CACHE_SECONDS = 20, boardCacheKey = (key, limit) => `https://cache.country-founder/leaderboard?region=${encodeURIComponent(key)}&limit=${limit}`, edgeCache = () => typeof caches < "u" && caches.default || null;
async function leaderboard(env, url) {
  let region = url.searchParams.get("region") ?? "world", mode = url.searchParams.get("mode") ?? DEFAULT_MODE;
  if (!isRegion(region)) throw new HttpError(400, "Continent necunoscut.");
  if (!isMode(mode)) throw new HttpError(400, "Mod de joc necunoscut.");
  let board = boardKey(mode, region), limit = limitOf(url), cache = edgeCache(), cacheKey = boardCacheKey(board, limit), hit = cache && await cache.match(cacheKey);
  if (hit) return { status: 200, body: await hit.json() };
  let { board: all } = await readBoard(env), total = await savedCount(env, board, all[board].length), body = { top: all[board].slice(0, limit).map(publicRow), total, mode };
  if (cache) {
    let stored = new Response(JSON.stringify(body), {
      headers: { "Content-Type": "application/json", "Cache-Control": `max-age=${BOARD_CACHE_SECONDS}` }
    });
    await cache.put(cacheKey, stored).catch(() => {
    });
  }
  return { status: 200, body };
}
async function clearBoardCache(key) {
  let cache = edgeCache();
  cache && await Promise.all([TOP_DEFAULT, 20, TOP_MAX].map((n) => cache.delete(boardCacheKey(key, n)).catch(() => {
  })));
}
var limitOf = (url) => Math.min(TOP_MAX, Math.max(1, Number.parseInt(url.searchParams.get("limit"), 10) || TOP_DEFAULT));
function corsHeaders(env, origin) {
  let allowed = setting(env, "ALLOWED_ORIGINS").split(",").map((s) => s.trim().replace(/\/$/, "")).filter(Boolean), ok = !!origin && allowed.includes(origin);
  return {
    ok,
    headers: ok ? {
      "Access-Control-Allow-Origin": origin,
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Max-Age": "86400",
      Vary: "Origin"
    } : { Vary: "Origin" }
  };
}
var json = (status, body, extra = {}) => new Response(JSON.stringify(body), {
  status,
  headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...extra }
}), index_default = {
  async fetch(request, env, ctx) {
    let url = new URL(request.url), cors = corsHeaders(env, request.headers.get("Origin"));
    if (request.method === "OPTIONS") return new Response(null, { status: cors.ok ? 204 : 403, headers: cors.headers });
    if (url.pathname === "/" && request.method === "GET")
      return json(200, { ok: !0, service: "Country Founder \u2013 clasament", configured: !!env.GITHUB_TOKEN }, cors.headers);
    if (!url.pathname.startsWith("/api/")) return json(404, { error: "Rut\u0103 inexistent\u0103." }, cors.headers);
    if (!env.GITHUB_TOKEN) return json(500, { error: "Worker-ul nu are setat secretul GITHUB_TOKEN." }, cors.headers);
    if (request.method === "POST" && !cors.ok) return json(403, { error: "Origine nepermis\u0103." }, cors.headers);
    if (request.method === "POST" && !(request.headers.get("Content-Type") || "").startsWith("application/json"))
      return json(415, { error: "Cererea trebuie trimis\u0103 ca JSON." }, cors.headers);
    let ip = request.headers.get("CF-Connecting-IP") || "necunoscut";
    try {
      let out;
      if (request.method === "GET" && url.pathname === "/api/leaderboard") {
        if (rateLimited(ip, "board", 120)) throw new HttpError(429, "Prea multe cereri. \xCEncearc\u0103 peste un minut.");
        out = await leaderboard(env, url);
      } else if (request.method === "POST" && ["/api/games", "/api/games/finish", "/api/scores"].includes(url.pathname)) {
        let kind = url.pathname.split("/").pop(), max = { games: 30, finish: 30, scores: 10 }[kind];
        if (rateLimited(ip, kind, max)) throw new HttpError(429, "Prea multe cereri. \xCEncearc\u0103 peste un minut.");
        let text = await request.text();
        if (text.length > 2e4) throw new HttpError(413, "Cerere prea mare.");
        let body;
        try {
          body = JSON.parse(text || "{}");
        } catch {
          throw new HttpError(400, "Cerere invalid\u0103.");
        }
        kind === "games" ? out = await createGame(env, body, ctx) : kind === "finish" ? out = await finishGame(env, body, ctx) : out = await submitScore(env, body, url, ctx);
      } else
        throw new HttpError(404, "Rut\u0103 inexistent\u0103.");
      return json(out.status, out.body, cors.headers);
    } catch (err) {
      return err instanceof HttpError ? json(err.status, { error: err.message }, cors.headers) : (console.error(err), json(500, { error: "Eroare intern\u0103." }, cors.headers));
    }
  }
}, _internal = { signSession, verifySession, base64ToUtf8 };
export {
  _internal,
  index_default as default
};
