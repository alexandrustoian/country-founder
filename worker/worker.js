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
var NAME_MAX_LENGTH = 20, REGIONS = {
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
), poolFor = (countries, regionId, mode = DEFAULT_MODE, triviaCodes = /* @__PURE__ */ new Set()) => countries.filter(
  (c) => (regionId === "world" ? !c.tinyOnWorld : c.region === regionId && !c.tinyOnContinent) && (mode !== "capitals" || !!CAPITALS[c.code]) && (mode !== "trivia" || triviaCodes.has(c.code))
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
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Catedrala Notre-Dame din Paris?", "In which country is Notre-Dame Cathedral in Paris?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 aba\u021Bia Mont-Saint-Michel, pe o insul\u0103 din mare?", "In which country is Mont-Saint-Michel, the abbey on an island in the sea?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Palatul Versailles?", "In which country is the Palace of Versailles?"],
    ["Napoleon Bonaparte a fost \xEEmp\u0103ratul c\u0103rei \u021B\u0103ri?", "Napoleon Bonaparte was emperor of which country?"],
    ["Ioana d\u2019Arc este eroina na\u021Bional\u0103 a c\u0103rei \u021B\u0103ri?", "Joan of Arc is the national heroine of which country?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 castelele de pe Valea Loarei?", "In which country are the ch\xE2teaux of the Loire Valley?"],
    ["\xCEn ce \u021Bar\u0103 are loc Festivalul de film de la Cannes?", "In which country is the Cannes Film Festival held?"],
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
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 apeductul roman Pont du Gard?", "In which country is the Roman aqueduct Pont du Gard?"],
    ["Din ce \u021Bar\u0103 provine br\xE2nza Camembert?", "Which country does Camembert cheese come from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul Nisa, de pe Coasta de Azur?", "In which country is the city of Nice, on the C\xF4te d\u2019Azur?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 castelul Chambord, de pe Valea Loarei?", "In which country is the Ch\xE2teau de Chambord, in the Loire Valley?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 muzeul d\u2019Orsay, \xEEntr-o fost\u0103 gar\u0103?", "In which country is the Mus\xE9e d\u2019Orsay, in a former railway station?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Centrul Pompidou, cl\u0103direa cu \u021Bevile colorate la exterior?", "In which country is the Centre Pompidou, the building with colourful pipes on the outside?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 cabaretul Moulin Rouge, cu moara ro\u0219ie?", "In which country is the Moulin Rouge cabaret, with its red windmill?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Bazilica Sacr\xE9-C\u0153ur, pe dealul Montmartre?", "In which country is the Sacr\xE9-C\u0153ur Basilica, on the hill of Montmartre?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 cetatea medieval\u0103 Carcassonne?", "In which country is the medieval walled city of Carcassonne?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut Jules Verne, autorul c\u0103r\u021Bii \u201EOcolul P\u0103m\xE2ntului \xEEn 80 de zile\u201D?", "In which country was Jules Verne, author of \u201CAround the World in 80 Days\u201D, born?"],
    ["Din ce \u021Bar\u0103 era Antoine de Saint-Exup\xE9ry, autorul c\u0103r\u021Bii \u201EMicul Prin\u021B\u201D?", "Which country was Antoine de Saint-Exup\xE9ry, author of \u201CThe Little Prince\u201D, from?"],
    ["Ludovic al XIV-lea, \u201ERegele Soare\u201D, a fost regele c\u0103rei \u021B\u0103ri?", "Louis XIV, \u201Cthe Sun King\u201D, was king of which country?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 c\xE2mpurile de lev\u0103n\u021Bic\u0103 din Provence?", "In which country are the lavender fields of Provence?"],
    ["Din ce \u021Bar\u0103 sunt m\u0103rcile de ma\u0219ini Peugeot, Renault \u0219i Citro\xEBn?", "Which country are the Peugeot, Renault and Citro\xEBn car brands from?"],
    ["Din ce \u021Bar\u0103 este fotbalistul Thierry Henry?", "Which country is the footballer Thierry Henry from?"],
    ["Din ce \u021Bar\u0103 era dramaturgul Moli\xE8re?", "Which country was the playwright Moli\xE8re from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Viaductul Millau, cel mai \xEEnalt pod din lume?", "In which country is the Millau Viaduct, the tallest bridge in the world?"],
    ["\xCEn ce \u021Bar\u0103 se \u021Bine cursa auto de 24 de ore de la Le Mans?", "In which country is the 24 Hours of Le Mans car race held?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul de pelerinaj Lourdes?", "In which country is the pilgrimage town of Lourdes?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Parlamentul European de la Strasbourg?", "In which country is the European Parliament in Strasbourg?"],
    ["Marie Antoinette a fost regina c\u0103rei \u021B\u0103ri?", "Marie Antoinette was queen of which country?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Panteonul din Paris, unde sunt \xEEnmorm\xE2nta\u021Bi oameni celebri?", "In which country is the Panth\xE9on in Paris, where famous people are buried?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Opera Garnier, unde se petrece \u201EFantoma de la Oper\u0103\u201D?", "In which country is the Op\xE9ra Garnier, where \u201CThe Phantom of the Opera\u201D is set?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 sta\u021Biunea Saint-Tropez?", "In which country is the resort of Saint-Tropez?"],
    ["Din ce \u021Bar\u0103 provine coniacul (Cognac)?", "Which country does Cognac come from?"],
    ["Din ce \u021Bar\u0103 provine br\xE2nza cu mucegai Roquefort?", "Which country does Roquefort blue cheese come from?"],
    ["Din ce \u021Bar\u0103 sunt vinurile de Bordeaux?", "Which country are Bordeaux wines from?"],
    ["Ce \u021Bar\u0103 a c\xE2\u0219tigat Campionatul Mondial de fotbal \xEEn 1998 \u0219i \xEEn 2018?", "Which country won the FIFA World Cup in 1998 and 2018?"],
    ["Charles de Gaulle a fost pre\u0219edintele c\u0103rei \u021B\u0103ri?", "Charles de Gaulle was president of which country?"],
    ["Din ce \u021Bar\u0103 era Louis Braille, inventatorul alfabetului pentru nev\u0103z\u0103tori?", "Which country was Louis Braille, inventor of the alphabet for the blind, from?"],
    ["Din ce \u021Bar\u0103 erau fra\u021Bii Lumi\xE8re, inventatorii cinematografului?", "Which country were the Lumi\xE8re brothers, inventors of cinema, from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 universitatea Sorbona?", "In which country is the Sorbonne university?"],
    ["Pe plajele din Normandia ale c\u0103rei \u021B\u0103ri a avut loc debarcarea Alia\u021Bilor din 1944?", "On the Normandy beaches of which country did the Allied landings of 1944 take place?"],
    ["Din ce \u021Bar\u0103 este casa de mod\u0103 Louis Vuitton?", "Which country is the Louis Vuitton fashion house from?"],
    ["Din ce \u021Bar\u0103 este firma Michelin, cu anvelopele \u0219i ghidul restaurantelor?", "Which country is Michelin, of tyres and restaurant guides, from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 pe\u0219tera Lascaux, cu picturi preistorice?", "In which country is Lascaux Cave, with its prehistoric paintings?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul Annecy, cu canalele \u0219i lacul lui?", "In which country is Annecy, with its canals and lake?"]
  ],
  IT: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Colosseumul?", "In which country is the Colosseum?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Turnul \xEEnclinat din Pisa?", "In which country is the Leaning Tower of Pisa?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul Vene\u021Bia, cu gondolele lui?", "In which country is Venice, with its gondolas?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 F\xE2nt\xE2na Trevi?", "In which country is the Trevi Fountain?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Domul din Milano?", "In which country is Milan Cathedral?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 vulcanul Vezuviu \u0219i ruinele ora\u0219ului Pompei?", "In which country are Mount Vesuvius and the ruins of Pompeii?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 vulcanul Etna?", "In which country is Mount Etna?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut Leonardo da Vinci?", "In which country was Leonardo da Vinci born?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut Michelangelo, cel care a pictat Capela Sixtin\u0103?", "In which country was Michelangelo, painter of the Sistine Chapel, born?"],
    ["\xCEn ce \u021Bar\u0103 a fost inventat\u0103 pizza, \xEEn ora\u0219ul Napoli?", "In which country was pizza invented, in the city of Naples?"],
    ["Din ce \u021Bar\u0103 este marca de ma\u0219ini Ferrari?", "Which country is the Ferrari car brand from?"],
    ["Din ce \u021Bar\u0103 este marca de ma\u0219ini Lamborghini?", "Which country is the Lamborghini car brand from?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut astronomul Galileo Galilei?", "In which country was the astronomer Galileo Galilei born?"],
    ["\xCEn ce \u021Bar\u0103 de azi se afla Roma, centrul Imperiului Roman?", "In which present-day country was Rome, the centre of the Roman Empire?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut Dante, autorul \u201EDivinei Comedii\u201D?", "In which country was Dante, author of the \u201CDivine Comedy\u201D, born?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut compozitorul Giuseppe Verdi, autorul operei \u201EAida\u201D?", "In which country was the composer Giuseppe Verdi, author of the opera \u201CAida\u201D, born?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut c\u0103l\u0103torul Marco Polo?", "In which country was the traveller Marco Polo born?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Coasta Amalfi?", "In which country is the Amalfi Coast?"],
    ["Din ce \u021Bar\u0103 face parte insula Sicilia?", "Which country does the island of Sicily belong to?"],
    ["Din ce \u021Bar\u0103 face parte insula Sardinia?", "Which country does the island of Sardinia belong to?"],
    ["Din ce \u021Bar\u0103 provine br\xE2nza Parmigiano (parmezan)?", "Which country does Parmigiano (Parmesan) cheese come from?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut Cristofor Columb, \xEEn ora\u0219ul Genova?", "In which country was Christopher Columbus born, in the city of Genoa?"],
    ["Din ce \u021Bar\u0103 este tenorul Andrea Bocelli?", "Which country is the tenor Andrea Bocelli from?"],
    ["Din ce \u021Bar\u0103 sunt echipele de fotbal Juventus, AC Milan \u0219i Inter?", "Which country are the football clubs Juventus, AC Milan and Inter from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Lacul Como?", "In which country is Lake Como?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Pia\u021Ba San Marco, din Vene\u021Bia?", "In which country is St Mark\u2019s Square, in Venice?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 podul Rialto?", "In which country is the Rialto Bridge?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 podul Ponte Vecchio, cu magazine pe el, din Floren\u021Ba?", "In which country is the Ponte Vecchio, the bridge with shops on it, in Florence?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Domul din Floren\u021Ba, cu cupola lui Brunelleschi?", "In which country is Florence Cathedral, with Brunelleschi\u2019s dome?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 teatrul de oper\u0103 La Scala, din Milano?", "In which country is the La Scala opera house, in Milan?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Panteonul, templul roman cu o gaur\u0103 \xEEn cupol\u0103?", "In which country is the Pantheon, the Roman temple with a hole in its dome?"],
    ["Din ce \u021Bar\u0103 provine desertul tiramisu?", "Which country does tiramisu come from?"],
    ["Din ce \u021Bar\u0103 este motociclistul Valentino Rossi?", "Which country is the motorcycle racer Valentino Rossi from?"],
    ["Din ce \u021Bar\u0103 este scuterul Vespa?", "Which country is the Vespa scooter from?"],
    ["Din ce \u021Bar\u0103 este marca de ma\u0219ini Fiat?", "Which country is the Fiat car brand from?"],
    ["Din ce \u021Bar\u0103 era Carlo Collodi, autorul lui \u201EPinocchio\u201D?", "Which country was Carlo Collodi, author of \u201CPinocchio\u201D, from?"],
    ["Povestea lui Romeo \u0219i Julieta se petrece la Verona. \xCEn ce \u021Bar\u0103?", "Romeo and Juliet is set in Verona. In which country?"],
    ["Din ce \u021Bar\u0103 era Antonio Vivaldi, compozitorul \u201EAnotimpurilor\u201D?", "Which country was Antonio Vivaldi, composer of \u201CThe Four Seasons\u201D, from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Arena din Verona, un amfiteatru roman unde se c\xE2nt\u0103 oper\u0103?", "In which country is the Verona Arena, a Roman amphitheatre where opera is performed?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 casele trulli de la Alberobello, cu acoperi\u0219uri conice?", "In which country are the trulli houses of Alberobello, with their conical roofs?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 mun\u021Bii Dolomi\u021Bi?", "In which country are the Dolomite mountains?"],
    ["Ce \u021Bar\u0103 a c\xE2\u0219tigat Campionatul Mondial de fotbal din 2006, \xEEn Germania?", "Which country won the 2006 FIFA World Cup, in Germany?"],
    ["Din ce \u021Bar\u0103 era compozitorul Giacomo Puccini, autorul operei \u201ETosca\u201D?", "Which country was the composer Giacomo Puccini, author of the opera \u201CTosca\u201D, from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Lacul Garda?", "In which country is Lake Garda?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Grota Albastr\u0103, de pe insula Capri?", "In which country is the Blue Grotto, on the island of Capri?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 cele cinci sate colorate Cinque Terre?", "In which country are the five colourful villages of Cinque Terre?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Galeria Uffizi, din Floren\u021Ba?", "In which country is the Uffizi Gallery, in Florence?"],
    ["Din ce \u021Bar\u0103 provine br\xE2nza mozzarella di bufala?", "Which country does buffalo mozzarella come from?"],
    ["Din ce \u021Bar\u0103 provine vinul spumant Prosecco?", "Which country does Prosecco sparkling wine come from?"],
    ["Din ce \u021Bar\u0103 este firma Ferrero, care face Nutella?", "Which country is Ferrero, maker of Nutella, from?"],
    ["Din ce \u021Bar\u0103 sunt casele de mod\u0103 Gucci, Prada \u0219i Armani?", "Which country are the fashion houses Gucci, Prada and Armani from?"],
    ["Din ce \u021Bar\u0103 sunt motocicletele Ducati?", "Which country are Ducati motorcycles from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 circuitul de Formula 1 de la Monza?", "In which country is the Monza Formula 1 circuit?"],
    ["Din ce \u021Bar\u0103 era tenorul Luciano Pavarotti?", "Which country was the tenor Luciano Pavarotti from?"],
    ["Din ce \u021Bar\u0103 este actri\u021Ba Sophia Loren?", "Which country is the actress Sophia Loren from?"],
    ["Din ce \u021Bar\u0103 este fotbalistul Roberto Baggio?", "Which country is the footballer Roberto Baggio from?"],
    ["Din ce \u021Bar\u0103 era regizorul Federico Fellini?", "Which country was the director Federico Fellini from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 San Gimignano, or\u0103\u0219elul cu turnuri medievale?", "In which country is San Gimignano, the little town of medieval towers?"],
    ["\xCEn ce \u021Bar\u0103 se \u021Bine Palio, cursa de cai din pia\u021Ba ora\u0219ului Siena?", "In which country is the Palio, the horse race in the main square of Siena, held?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Matera, ora\u0219ul cu case s\u0103pate \xEEn st\xE2nc\u0103?", "In which country is Matera, the city with houses carved into the rock?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 fresca \u201ECina cea de Tain\u0103\u201D a lui Leonardo, la Milano?", "In which country is Leonardo\u2019s fresco \u201CThe Last Supper\u201D, in Milan?"],
    ["Din ce \u021Bar\u0103 era Alessandro Volta, inventatorul bateriei electrice?", "Which country was Alessandro Volta, inventor of the electric battery, from?"],
    ["Din ce \u021Bar\u0103 era Guglielmo Marconi, unul dintre inventatorii radioului?", "Which country was Guglielmo Marconi, one of the inventors of radio, from?"],
    ["\xCEn ce \u021Bar\u0103 se poart\u0103 m\u0103\u0219tile celebre de la Carnavalul de la Vene\u021Bia?", "In which country are the famous masks of the Venice Carnival worn?"]
  ],
  ES: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 biserica Sagrada Fam\xEDlia?", "In which country is the Sagrada Fam\xEDlia church?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 palatul Alhambra?", "In which country is the Alhambra palace?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Parcul G\xFCell, creat de arhitectul Gaud\xED?", "In which country is Park G\xFCell, created by the architect Gaud\xED?"],
    ["Din ce \u021Bar\u0103 sunt echipele de fotbal Real Madrid \u0219i FC Barcelona?", "Which country are the football clubs Real Madrid and FC Barcelona from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 muzeul Prado?", "In which country is the Prado Museum?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut Pablo Picasso?", "In which country was Pablo Picasso born?"],
    ["Din ce \u021Bar\u0103 era pictorul Salvador Dal\xED?", "Which country was the painter Salvador Dal\xED from?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut Miguel de Cervantes, autorul lui \u201EDon Quijote\u201D?", "In which country was Miguel de Cervantes, author of \u201CDon Quixote\u201D, born?"],
    ["Din ce \u021Bar\u0103 provine m\xE2ncarea paella?", "Which country does paella come from?"],
    ["Din ce \u021Bar\u0103 provine dansul flamenco?", "Which country does flamenco dancing come from?"],
    ["Din ce \u021Bar\u0103 fac parte insulele Mallorca \u0219i Ibiza?", "Which country do the islands of Mallorca and Ibiza belong to?"],
    ["Din ce \u021Bar\u0103 fac parte Insulele Canare, cu Tenerife?", "Which country do the Canary Islands, including Tenerife, belong to?"],
    ["\xCEn ce \u021Bar\u0103 are loc La Tomatina, festivalul \xEEn care oamenii se bat cu ro\u0219ii?", "In which country is La Tomatina, the festival where people throw tomatoes at each other, held?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul Pamplona, cu faimoasa alergare a taurilor?", "In which country is Pamplona, with its famous running of the bulls?"],
    ["Din ce \u021Bar\u0103 este tenismanul Rafael Nadal?", "Which country is the tennis player Rafael Nadal from?"],
    ["\xCEn ce \u021Bar\u0103 se termin\u0103 pelerinajul Camino de Santiago?", "In which country does the Camino de Santiago pilgrimage end?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Muzeul Guggenheim din Bilbao?", "In which country is the Guggenheim Museum in Bilbao?"],
    ["Din ce \u021Bar\u0103 este actorul Antonio Banderas?", "Which country is the actor Antonio Banderas from?"],
    ["Regii c\u0103rei \u021B\u0103ri au pl\u0103tit c\u0103l\u0103toria lui Cristofor Columb din 1492?", "The monarchs of which country paid for Christopher Columbus\u2019s 1492 voyage?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Palatul Regal din Madrid?", "In which country is the Royal Palace of Madrid?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Catedrala din Sevilla, cu turnul Giralda?", "In which country is Seville Cathedral, with its Giralda tower?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Moscheea-Catedral\u0103 din C\xF3rdoba?", "In which country is the Mosque-Cathedral of C\xF3rdoba?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 apeductul roman din Segovia?", "In which country is the Roman aqueduct of Segovia?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 bulevardul La Rambla, din Barcelona?", "In which country is La Rambla, the boulevard in Barcelona?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Casa Batll\xF3, cl\u0103direa lui Gaud\xED care seam\u0103n\u0103 cu un dragon?", "In which country is Casa Batll\xF3, Gaud\xED\u2019s building that looks like a dragon?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Ora\u0219ul Artelor \u0219i \u0218tiin\u021Belor din Valencia?", "In which country is the City of Arts and Sciences in Valencia?"],
    ["Din ce \u021Bar\u0103 provin tapas, gust\u0103rile mici servite la bar?", "Which country do tapas, the small bar snacks, come from?"],
    ["Din ce \u021Bar\u0103 provine supa rece gazpacho?", "Which country does the cold soup gazpacho come from?"],
    ["Din ce \u021Bar\u0103 este actri\u021Ba Pen\xE9lope Cruz?", "Which country is the actress Pen\xE9lope Cruz from?"],
    ["Din ce \u021Bar\u0103 este c\xE2nt\u0103re\u021Bul Enrique Iglesias?", "Which country is the singer Enrique Iglesias from?"],
    ["Din ce \u021Bar\u0103 este pilotul de Formula 1 Fernando Alonso?", "Which country is the Formula 1 driver Fernando Alonso from?"],
    ["Ce \u021Bar\u0103 a c\xE2\u0219tigat Campionatul Mondial de fotbal din 2010?", "Which country won the 2010 FIFA World Cup?"],
    ["Din ce \u021Bar\u0103 era pictorul Francisco Goya?", "Which country was the painter Francisco Goya from?"],
    ["Din ce \u021Bar\u0103 era pictorul Diego Vel\xE1zquez, autorul tabloului \u201ELas Meninas\u201D?", "Which country was the painter Diego Vel\xE1zquez, author of \u201CLas Meninas\u201D, from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul medieval Toledo, pe un deal \xEEnconjurat de r\xE2u?", "In which country is the medieval city of Toledo, on a hill encircled by a river?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul Ronda, cu podul peste o pr\u0103pastie ad\xE2nc\u0103?", "In which country is Ronda, with its bridge over a deep gorge?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 vulcanul Teide, de pe Tenerife?", "In which country is Mount Teide, on Tenerife?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 m\u0103n\u0103stirea Montserrat, printre st\xE2nci, l\xE2ng\u0103 Barcelona?", "In which country is Montserrat Monastery, among the rocks near Barcelona?"],
    ["Din ce \u021Bar\u0103 provine b\u0103utura sangria?", "Which country does sangria come from?"],
    ["Din ce \u021Bar\u0103 provine \u0219unca jam\xF3n ib\xE9rico?", "Which country does jam\xF3n ib\xE9rico ham come from?"],
    ["Din ce \u021Bar\u0103 este tenorul Pl\xE1cido Domingo?", "Which country is the tenor Pl\xE1cido Domingo from?"],
    ["Din ce \u021Bar\u0103 este regizorul Pedro Almod\xF3var?", "Which country is the director Pedro Almod\xF3var from?"],
    ["Din ce \u021Bar\u0103 este portarul Iker Casillas?", "Which country is the goalkeeper Iker Casillas from?"],
    ["Din ce \u021Bar\u0103 este tenismanul Carlos Alcaraz?", "Which country is the tennis player Carlos Alcaraz from?"],
    ["Din ce \u021Bar\u0103 este fotbalistul Lamine Yamal?", "Which country is the footballer Lamine Yamal from?"],
    ["Din ce \u021Bar\u0103 este firma de haine Zara?", "Which country is the clothing company Zara from?"],
    ["Din ce \u021Bar\u0103 este marca de ma\u0219ini SEAT?", "Which country is the SEAT car brand from?"],
    ["Ce \u021Bar\u0103 a c\xE2\u0219tigat Campionatul European de fotbal \xEEn 2008, 2012 \u0219i 2024?", "Which country won the European Football Championship in 2008, 2012 and 2024?"],
    ["Din ce \u021Bar\u0103 era pictorul Joan Mir\xF3?", "Which country was the painter Joan Mir\xF3 from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul Cuenca, cu casele ag\u0103\u021Bate deasupra pr\u0103pastiei?", "In which country is Cuenca, with its houses hanging over a gorge?"]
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
    ["\xCEn ce \u021Bar\u0103 se joac\u0103 turneul de tenis de la Wimbledon?", "In which country is the Wimbledon tennis tournament played?"],
    ["Agentul secret James Bond lucreaz\u0103 pentru serviciul de spionaj al c\u0103rei \u021B\u0103ri?", "The secret agent James Bond works for which country\u2019s intelligence service?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Catedrala Sf\xE2ntul Paul?", "In which country is St Paul\u2019s Cathedral?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Castelul din Edinburgh?", "In which country is Edinburgh Castle?"],
    ["Din ce \u021Bar\u0103 era forma\u021Bia Queen, cu Freddie Mercury?", "Which country was the band Queen, with Freddie Mercury, from?"],
    ["Din ce \u021Bar\u0103 este fotbalistul David Beckham?", "Which country is the footballer David Beckham from?"],
    ["\xCEn ce \u021Bar\u0103 se joac\u0103 liga de fotbal Premier League?", "In which country is the Premier League football played?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Westminster Abbey, unde sunt \xEEncorona\u021Bi regii?", "In which country is Westminster Abbey, where monarchs are crowned?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 British Museum?", "In which country is the British Museum?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 universit\u0103\u021Bile Oxford \u0219i Cambridge?", "In which country are the universities of Oxford and Cambridge?"],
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
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Zidul lui Hadrian, construit de romani?", "In which country is Hadrian\u2019s Wall, built by the Romans?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Castelul Windsor?", "In which country is Windsor Castle?"],
    ["Carol al III-lea este regele c\u0103rei \u021B\u0103ri?", "Charles III is king of which country?"],
    ["\xCEn ce \u021Bar\u0103 s-a deschis prima linie de metrou din lume, \xEEn 1863?", "In which country did the world\u2019s first underground railway open, in 1863?"],
    ["Din ce \u021Bar\u0103 era fizicianul Stephen Hawking?", "Which country was the physicist Stephen Hawking from?"],
    ["Din ce \u021Bar\u0103 era Alexander Fleming, care a descoperit penicilina?", "Which country was Alexander Fleming, who discovered penicillin, from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Pia\u021Ba Trafalgar, cu Coloana lui Nelson?", "In which country is Trafalgar Square, with Nelson\u2019s Column?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 zg\xE2rie-norul The Shard?", "In which country is The Shard skyscraper?"],
    ["\xCEn ce \u021Bar\u0103 s-a deschis primul muzeu de figuri de cear\u0103 Madame Tussauds?", "In which country did the first Madame Tussauds wax museum open?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul Bath, cu b\u0103ile romane?", "In which country is the city of Bath, with its Roman baths?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 regiunea lacurilor Lake District?", "In which country is the Lake District?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Giant\u2019s Causeway, \u201EDrumul Uria\u0219ului\u201D, f\u0103cut din coloane de bazalt?", "In which country is the Giant\u2019s Causeway, made of basalt columns?"],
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
    ["Din ce \u021Bar\u0103 sunt echipele de fotbal Manchester United \u0219i Liverpool?", "Which country are the football clubs Manchester United and Liverpool from?"],
    ["Din ce \u021Bar\u0103 provin m\u0103rcile de ma\u0219ini Rolls-Royce, Jaguar \u0219i Mini?", "Which country do the Rolls-Royce, Jaguar and Mini car brands come from?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 lira sterlin\u0103?", "Which country\u2019s currency is the pound sterling?"]
  ],
  DE: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Poarta Brandenburg?", "In which country is the Brandenburg Gate?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut Beethoven?", "In which country was Beethoven born?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Castelul Neuschwanstein?", "In which country is Neuschwanstein Castle?"],
    ["\xCEn ce \u021Bar\u0103 a fost Zidul Berlinului, d\u0103r\xE2mat \xEEn 1989?", "In which country was the Berlin Wall, torn down in 1989?"],
    ["\xCEn ce \u021Bar\u0103 are loc Oktoberfest, la M\xFCnchen?", "In which country is Oktoberfest held, in Munich?"],
    ["Din ce \u021Bar\u0103 sunt m\u0103rcile de ma\u0219ini Mercedes-Benz \u0219i BMW?", "Which country are the Mercedes-Benz and BMW car brands from?"],
    ["Din ce \u021Bar\u0103 este marca Volkswagen, care a f\u0103cut celebra \u201EBroscu\u021B\u0103\u201D?", "Which country is Volkswagen, maker of the famous \u201CBeetle\u201D, from?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut Albert Einstein?", "In which country was Albert Einstein born?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut compozitorul Johann Sebastian Bach?", "In which country was the composer Johann Sebastian Bach born?"],
    ["\xCEn ce \u021Bar\u0103 a inventat Gutenberg tiparul?", "In which country did Gutenberg invent the printing press?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Catedrala din K\xF6ln?", "In which country is Cologne Cathedral?"],
    ["Din ce \u021Bar\u0103 este echipa de fotbal Bayern M\xFCnchen?", "Which country is the football club Bayern Munich from?"],
    ["Angela Merkel a fost cancelarul c\u0103rei \u021B\u0103ri?", "Angela Merkel was chancellor of which country?"],
    ["Din ce \u021Bar\u0103 erau Fra\u021Bii Grimm, care au adunat basme ca \u201EAlb\u0103-ca-Z\u0103pada\u201D?", "Which country were the Brothers Grimm, collectors of tales such as \u201CSnow White\u201D, from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 P\u0103durea Neagr\u0103?", "In which country is the Black Forest?"],
    ["Din ce \u021Bar\u0103 este pilotul de Formula 1 Michael Schumacher?", "Which country is the Formula 1 driver Michael Schumacher from?"],
    ["\xCEn ce \u021Bar\u0103 a \xEEnceput Martin Luther Reforma protestant\u0103?", "In which country did Martin Luther start the Protestant Reformation?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 cl\u0103direa Reichstag, cu cupola de sticl\u0103?", "In which country is the Reichstag building, with its glass dome?"],
    ["Din ce \u021Bar\u0103 sunt firmele Adidas \u0219i Puma?", "Which country are the Adidas and Puma companies from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Insula Muzeelor, din Berlin?", "In which country is Museum Island, in Berlin?"],
    ["\xCEn ce \u021Bar\u0103 se afla punctul de trecere Checkpoint Charlie?", "In which country was the Checkpoint Charlie border crossing?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 sala de concerte Elbphilharmonie, din Hamburg?", "In which country is the Elbphilharmonie concert hall, in Hamburg?"],
    ["Din ce \u021Bar\u0103 sunt m\u0103rcile de ma\u0219ini Porsche \u0219i Audi?", "Which country are the Porsche and Audi car brands from?"],
    ["Din ce \u021Bar\u0103 era scriitorul Johann Wolfgang von Goethe, autorul lui \u201EFaust\u201D?", "Which country was the writer Johann Wolfgang von Goethe, author of \u201CFaust\u201D, from?"],
    ["Din ce \u021Bar\u0103 era compozitorul Richard Wagner?", "Which country was the composer Richard Wagner from?"],
    ["Din ce \u021Bar\u0103 sunt tenismenii Boris Becker \u0219i Steffi Graf?", "Which country are the tennis players Boris Becker and Steffi Graf from?"],
    ["Din ce \u021Bar\u0103 era fotbalistul Franz Beckenbauer, \u201EKaiserul\u201D?", "Which country was the footballer Franz Beckenbauer, \u201CDer Kaiser\u201D, from?"],
    ["Ce \u021Bar\u0103 a c\xE2\u0219tigat Campionatul Mondial de fotbal din 2014, \xEEn Brazilia?", "Which country won the 2014 FIFA World Cup, in Brazil?"],
    ["Din ce \u021Bar\u0103 este forma\u021Bia rock Scorpions, cu piesa \u201EWind of Change\u201D?", "Which country is the rock band Scorpions, of \u201CWind of Change\u201D, from?"],
    ["\xCEn ce \u021Bar\u0103 exist\u0103 autostr\u0103zi (Autobahn) f\u0103r\u0103 limit\u0103 de vitez\u0103 pe unele por\u021Biuni?", "In which country do some motorway (Autobahn) stretches have no speed limit?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 or\u0103\u0219elul medieval Rothenburg ob der Tauber?", "In which country is the medieval town of Rothenburg ob der Tauber?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 biserica Frauenkirche din Dresda, reconstruit\u0103 dup\u0103 r\u0103zboi?", "In which country is the Frauenkirche in Dresden, rebuilt after the war?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 castelul din Heidelberg?", "In which country is Heidelberg Castle?"],
    ["\xCEn ce \u021Bar\u0103 se joac\u0103 liga de fotbal Bundesliga?", "In which country is the Bundesliga football league played?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Lacul K\xF6nigssee, \xEEn Alpii Bavariei?", "In which country is Lake K\xF6nigssee, in the Bavarian Alps?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Castelul Hohenzollern, pe v\xE2rful unui deal?", "In which country is Hohenzollern Castle, on top of a hill?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 st\xE2nca Lorelei, de pe Valea Rinului?", "In which country is the Lorelei rock, in the Rhine Valley?"],
    ["Din ce \u021Bar\u0103 era pictorul Albrecht D\xFCrer?", "Which country was the painter Albrecht D\xFCrer from?"],
    ["Din ce \u021Bar\u0103 era Karl Benz, care a construit primul automobil?", "Which country was Karl Benz, who built the first car, from?"],
    ["Din ce \u021Bar\u0103 era Wilhelm R\xF6ntgen, care a descoperit razele X?", "Which country was Wilhelm R\xF6ntgen, who discovered X-rays, from?"],
    ["Din ce \u021Bar\u0103 era actri\u021Ba Marlene Dietrich?", "Which country was the actress Marlene Dietrich from?"],
    ["Din ce \u021Bar\u0103 este fotomodelul Heidi Klum?", "Which country is the model Heidi Klum from?"],
    ["Din ce \u021Bar\u0103 este pilotul de Formula 1 Sebastian Vettel?", "Which country is the Formula 1 driver Sebastian Vettel from?"],
    ["Din ce \u021Bar\u0103 este baschetbalistul Dirk Nowitzki?", "Which country is the basketball player Dirk Nowitzki from?"],
    ["Din ce \u021Bar\u0103 sunt ursule\u021Bii guma\u021Bi Haribo?", "Which country are Haribo gummy bears from?"],
    ["Din ce \u021Bar\u0103 este compania aerian\u0103 Lufthansa?", "Which country is the airline Lufthansa from?"],
    ["Din ce \u021Bar\u0103 sunt firmele Siemens \u0219i Bosch?", "Which country are Siemens and Bosch from?"],
    ["Ora\u0219ul Bremen, din povestea \u201EMuzican\u021Bii din Bremen\u201D a fra\u021Bilor Grimm, se afl\u0103 \xEEn ce \u021Bar\u0103?", "Bremen, from the Grimm tale \u201CThe Town Musicians of Bremen\u201D, is in which country?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 faimosul t\xE2rg de Cr\u0103ciun de la N\xFCrnberg?", "In which country is the famous Christmas market of Nuremberg?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul Hamelin, din legenda c\xE2nt\u0103re\u021Bului din fluier?", "In which country is Hamelin, from the legend of the Pied Piper?"]
  ],
  AT: [
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut Mozart?", "In which country was Mozart born?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Palatul Sch\xF6nbrunn?", "In which country is Sch\xF6nbrunn Palace?"],
    ["\xCEn ce \u021Bar\u0103 a tr\u0103it Sissi, \xEEmp\u0103r\u0103teasa?", "In which country did Sisi, the empress, live?"],
    ["\xCEn ce \u021Bar\u0103 a fost compus valsul \u201EDun\u0103rea albastr\u0103\u201D, de Johann Strauss?", "In which country was the waltz \u201CThe Blue Danube\u201D, by Johann Strauss, composed?"],
    ["\xCEn ce \u021Bar\u0103 se petrece filmul \u201ESunetul muzicii\u201D, la Salzburg?", "In which country is the film \u201CThe Sound of Music\u201D, set in Salzburg?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 tabloul \u201ES\u0103rutul\u201D de Gustav Klimt, \xEEn Palatul Belvedere?", "In which country is Gustav Klimt\u2019s painting \u201CThe Kiss\u201D, in the Belvedere Palace?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 satul Hallstatt, de pe malul unui lac din Alpi?", "In which country is the village of Hallstatt, on an Alpine lake shore?"],
    ["Din ce \u021Bar\u0103 provine tortul Sacher?", "Which country does the Sacher torte come from?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut actorul Arnold Schwarzenegger?", "In which country was the actor Arnold Schwarzenegger born?"],
    ["Din ce \u021Bar\u0103 este firma de b\u0103uturi energizante Red Bull?", "Which country is the energy drink company Red Bull from?"],
    ["Din ce \u021Bar\u0103 provine \u0219ni\u021Belul vienez?", "Which country does the Wiener schnitzel come from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Catedrala Sf\xE2ntul \u0218tefan, din Viena?", "In which country is St Stephen\u2019s Cathedral, in Vienna?"],
    ["\xCEn ce \u021Bar\u0103 a tr\u0103it \u0219i a lucrat Sigmund Freud, la Viena?", "In which country did Sigmund Freud live and work, in Vienna?"],
    ["Din ce \u021Bar\u0103 este firma de cristale Swarovski?", "Which country is the Swarovski crystal company from?"],
    ["Din ce \u021Bar\u0103 era pilotul de Formula 1 Niki Lauda?", "Which country was the Formula 1 driver Niki Lauda from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 sta\u021Biunea de schi Kitzb\xFChel?", "In which country is the ski resort of Kitzb\xFChel?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 roata mare din parcul Prater, la Viena?", "In which country is the Giant Ferris Wheel in the Prater park, in Vienna?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Palatul Hofburg, re\u0219edin\u021Ba \xEEmp\u0103ra\u021Bilor Habsburgi?", "In which country is the Hofburg Palace, residence of the Habsburg emperors?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 muntele Grossglockner, cel mai \xEEnalt din \u021Bar\u0103?", "In which country is the Grossglockner, the country\u2019s highest mountain?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 M\u0103n\u0103stirea Melk, de pe malul Dun\u0103rii?", "In which country is Melk Abbey, on the banks of the Danube?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 trambulina de s\u0103rituri cu schiurile Bergisel, la Innsbruck?", "In which country is the Bergisel ski jump, in Innsbruck?"],
    ["Din ce \u021Bar\u0103 provine strudelul cu mere, Apfelstrudel?", "Which country does apple strudel, Apfelstrudel, come from?"],
    ["Din ce \u021Bar\u0103 era c\xE2nt\u0103re\u021Bul Falco, cu piesa \u201ERock Me Amadeus\u201D?", "Which country was the singer Falco, of \u201CRock Me Amadeus\u201D, from?"],
    ["Ce \u021Bar\u0103 a c\xE2\u0219tigat Eurovisionul din 2014 cu Conchita Wurst?", "Which country won Eurovision 2014 with Conchita Wurst?"],
    ["Din ce \u021Bar\u0103 este tenismanul Dominic Thiem?", "Which country is the tennis player Dominic Thiem from?"],
    ["Din ce \u021Bar\u0103 provin bomboanele Mozartkugeln, cu chipul lui Mozart pe ambalaj?", "Which country do Mozartkugeln, the chocolates with Mozart\u2019s face on the wrapper, come from?"]
  ],
  CH: [
    ["Din ce \u021Bar\u0103 este tenismanul Roger Federer?", "Which country is the tennis player Roger Federer from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 sediul Crucii Ro\u0219ii, la Geneva?", "In which country is the headquarters of the Red Cross, in Geneva?"],
    ["Din ce \u021Bar\u0103 este ciocolata Toblerone?", "Which country is Toblerone chocolate from?"],
    ["Din ce \u021Bar\u0103 sunt ceasurile Rolex \u0219i Swatch?", "Which country are Rolex and Swatch watches from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 sta\u021Biunea Interlaken \u0219i muntele Jungfrau?", "In which country are the resort of Interlaken and the Jungfrau mountain?"],
    ["Din ce \u021Bar\u0103 provine br\xE2nza Emmentaler, cea cu g\u0103uri?", "Which country does Emmental, the cheese with holes, come from?"],
    ["\xCEn ce \u021Bar\u0103 tr\u0103ie\u0219te Heidi, feti\u021Ba din mun\u021Bi din cartea lui Johanna Spyri?", "In which country does Heidi, the mountain girl from Johanna Spyri\u2019s book, live?"],
    ["Wilhelm Tell, arca\u0219ul care a nimerit m\u0103rul de pe capul fiului s\u0103u, e eroul c\u0103rei \u021B\u0103ri?", "William Tell, the archer who shot an apple off his son\u2019s head, is the hero of which country?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 sediul FIFA, la Z\xFCrich?", "In which country is the headquarters of FIFA, in Zurich?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 sediul Comitetului Olimpic Interna\u021Bional, la Lausanne?", "In which country is the headquarters of the International Olympic Committee, in Lausanne?"],
    ["Din ce \u021Bar\u0103 provine ciocolata Lindt?", "Which country does Lindt chocolate come from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 podul de lemn Kapellbr\xFCcke, din Lucerna?", "In which country is the Kapellbr\xFCcke wooden bridge, in Lucerne?"],
    ["\xCEn ce \u021Bar\u0103 circul\u0103 trenul panoramic Glacier Express?", "In which country does the Glacier Express panoramic train run?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 sta\u021Biunea Zermatt, unde nu au voie ma\u0219ini?", "In which country is the car-free resort of Zermatt?"],
    ["\xCEn ce \u021Bar\u0103 se \u021Bine Forumul Economic Mondial de la Davos?", "In which country is the World Economic Forum in Davos held?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 cascada Rheinfall, una dintre cele mai mari cascade din Europa?", "In which country is the Rhine Falls, one of the largest waterfalls in Europe?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Muntele Pilatus, l\xE2ng\u0103 Lucerna?", "In which country is Mount Pilatus, near Lucerne?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 satul de munte Grindelwald?", "In which country is the mountain village of Grindelwald?"],
    ["Din ce \u021Bar\u0103 provine c\xE2inele Saint Bernard, salvatorul din mun\u021Bi?", "Which country does the Saint Bernard, the mountain rescue dog, come from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 sta\u021Biunea de lux St. Moritz?", "In which country is the luxury resort of St. Moritz?"],
    ["Din ce \u021Bar\u0103 este firma Nestl\xE9?", "Which country is Nestl\xE9 from?"],
    ["Din ce \u021Bar\u0103 este tenismena Martina Hingis?", "Which country is the tennis player Martina Hingis from?"],
    ["Din ce \u021Bar\u0103 este tenismanul Stan Wawrinka?", "Which country is the tennis player Stan Wawrinka from?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 francul, cu cuv\xE2ntul \u201EHelvetia\u201D scris pe monede?", "Which country\u2019s currency is the franc, with the word \u201CHelvetia\u201D on its coins?"]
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
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Templul lui Poseidon de la Capul Sounion?", "In which country is the Temple of Poseidon at Cape Sounion?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 teatrul antic de la Epidaur?", "In which country is the ancient theatre of Epidaurus?"],
    ["Din ce \u021Bar\u0103 face parte insula Corfu?", "Which country does the island of Corfu belong to?"],
    ["Din ce \u021Bar\u0103 face parte insula Mykonos, cu morile ei de v\xE2nt?", "Which country does the island of Mykonos, with its windmills, belong to?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Muntele Athos, cu m\u0103n\u0103stirile lui?", "In which country is Mount Athos, with its monasteries?"],
    ["Din ce \u021Bar\u0103 este baschetbalistul Giannis Antetokounmpo?", "Which country is the basketball player Giannis Antetokounmpo from?"],
    ["Ce \u021Bar\u0103 a c\xE2\u0219tigat surprinz\u0103tor Campionatul European de fotbal din 2004?", "Which country surprisingly won the 2004 European Football Championship?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Canalul Corint, s\u0103pat printre pere\u021Bi de st\xE2nc\u0103?", "In which country is the Corinth Canal, cut between walls of rock?"],
    ["Pe insula Rodos se afla Colosul, una dintre cele 7 minuni ale lumii antice. Din ce \u021Bar\u0103 face parte insula azi?", "The Colossus, one of the 7 wonders of the ancient world, stood on Rhodes. Which country does the island belong to today?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Templul lui Hefaistos, unul dintre cele mai bine p\u0103strate temple antice?", "In which country is the Temple of Hephaestus, one of the best-preserved ancient temples?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Turnul Alb, din Salonic?", "In which country is the White Tower, in Thessaloniki?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 plaja Navagio, cu o epav\u0103 pe nisip, pe insula Zakynthos?", "In which country is Navagio Beach, with a shipwreck on the sand, on Zakynthos?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul medieval al cavalerilor de pe insula Rodos?", "In which country is the medieval town of the knights on Rhodes?"],
    ["Din ce \u021Bar\u0103 provine b\u0103utura anisat\u0103 ouzo?", "Which country does the aniseed drink ouzo come from?"],
    ["Din ce \u021Bar\u0103 este tenismanul Stefanos Tsitsipas?", "Which country is the tennis player Stefanos Tsitsipas from?"],
    ["Matematicianul Pitagora s-a n\u0103scut pe insula Samos. Din ce \u021Bar\u0103 face parte insula azi?", "The mathematician Pythagoras was born on Samos. Which country is the island part of today?"],
    ["Hipocrate, \u201Ep\u0103rintele medicinei\u201D, s-a n\u0103scut pe insula Kos. Din ce \u021Bar\u0103 face parte insula azi?", "Hippocrates, \u201Cthe father of medicine\u201D, was born on Kos. Which country is the island part of today?"],
    ["Din ce \u021Bar\u0103 sunt echipele de fotbal Olympiacos \u0219i Panathinaikos?", "Which country are the football clubs Olympiacos and Panathinaikos from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 insula sacr\u0103 Delos, locul de na\u0219tere al zeului Apollo din legende?", "In which country is the sacred island of Delos, the legendary birthplace of Apollo?"]
  ],
  NL: [
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut pictorul Vincent van Gogh?", "In which country was the painter Vincent van Gogh born?"],
    ["Care \u021Bar\u0103 e cunoscut\u0103 pentru morile de v\xE2nt \u0219i c\xE2mpurile de lalele?", "Which country is famous for windmills and tulip fields?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 casa \xEEn care s-a ascuns Anne Frank?", "In which country is the house where Anne Frank hid?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut pictorul Rembrandt?", "In which country was the painter Rembrandt born?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 canalele din Amsterdam?", "In which country are the canals of Amsterdam?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 gr\u0103dina de flori Keukenhof?", "In which country is the Keukenhof flower garden?"],
    ["Din ce \u021Bar\u0103 provin br\xE2nzeturile Gouda \u0219i Edam?", "Which country do Gouda and Edam cheeses come from?"],
    ["Din ce \u021Bar\u0103 sunt sabo\u021Bii tradi\u021Bionali din lemn?", "Which country are the traditional wooden clogs from?"],
    ["Din ce \u021Bar\u0103 este pilotul de Formula 1 Max Verstappen?", "Which country is the Formula 1 driver Max Verstappen from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Curtea Interna\u021Bional\u0103 de Justi\u021Bie, la Haga?", "In which country is the International Court of Justice, in The Hague?"],
    ["Din ce \u021Bar\u0103 este echipa de fotbal Ajax Amsterdam?", "Which country is the football club Ajax Amsterdam from?"],
    ["Din ce \u021Bar\u0103 este firma Philips?", "Which country is the Philips company from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 morile de v\xE2nt de la Kinderdijk?", "In which country are the windmills of Kinderdijk?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Rijksmuseum, cu tablourile lui Rembrandt?", "In which country is the Rijksmuseum, with Rembrandt\u2019s paintings?"],
    ["Din ce \u021Bar\u0103 era fotbalistul Johan Cruyff?", "Which country was the footballer Johan Cruyff from?"],
    ["\xCEn ce \u021Bar\u0103 sunt mai multe biciclete dec\xE2t oameni?", "In which country are there more bicycles than people?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Rotterdam, cel mai mare port din Europa?", "In which country is Rotterdam, the largest port in Europe?"],
    ["Din ce \u021Bar\u0103 era pictorul Johannes Vermeer, autorul tabloului \u201EFata cu cercel de perl\u0103\u201D?", "Which country was the painter Johannes Vermeer, author of \u201CGirl with a Pearl Earring\u201D, from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 aproape un sfert din teritoriu sub nivelul m\u0103rii, ap\u0103rat de diguri?", "In which country is about a quarter of the land below sea level, protected by dikes?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 satul Giethoorn, cu canale \xEEn loc de str\u0103zi?", "In which country is the village of Giethoorn, with canals instead of streets?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Muzeul Van Gogh?", "In which country is the Van Gogh Museum?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Madurodam, un ora\u0219 \xEEn miniatur\u0103?", "In which country is Madurodam, a miniature city?"],
    ["\xCEn ce \u021Bar\u0103 se \xEEmbrac\u0103 toat\u0103 lumea \xEEn portocaliu de Ziua Regelui?", "In which country does everyone dress in orange on King\u2019s Day?"],
    ["Din ce \u021Bar\u0103 este fotbalistul Arjen Robben?", "Which country is the footballer Arjen Robben from?"],
    ["Din ce \u021Bar\u0103 este berea Heineken?", "Which country is Heineken beer from?"],
    ["Din ce \u021Bar\u0103 provin napolitanele stroopwafels, cu sirop de caramel?", "Which country do stroopwafels, the caramel syrup waffles, come from?"],
    ["Din ce \u021Bar\u0103 este DJ-ul Ti\xEBsto?", "Which country is the DJ Ti\xEBsto from?"],
    ["Din ce \u021Bar\u0103 era graficianul M.C. Escher, cu desenele lui imposibile?", "Which country was the artist M.C. Escher, with his impossible drawings, from?"]
  ],
  BE: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Atomium, cl\u0103direa \xEEn form\u0103 de atom?", "In which country is the Atomium, the atom-shaped building?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 statuia Manneken Pis?", "In which country is the Manneken Pis statue?"],
    ["Din ce \u021Bar\u0103 sunt benzile desenate cu Tintin?", "Which country do the Tintin comics come from?"],
    ["Din ce \u021Bar\u0103 sunt \u0218trumpfii, personajele albastre de desene animate?", "Which country do the Smurfs, the little blue cartoon characters, come from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 pia\u021Ba Grand-Place din Bruxelles?", "In which country is the Grand-Place square in Brussels?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 sediul NATO \u0219i cel al Comisiei Europene?", "In which country are the headquarters of NATO and of the European Commission?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul Bruges, cu canalele lui medievale?", "In which country is Bruges, with its medieval canals?"],
    ["Din ce \u021Bar\u0103 provin vafele de Li\xE8ge?", "Which country do Li\xE8ge waffles come from?"],
    ["Din ce \u021Bar\u0103 este ciclistul Eddy Merckx?", "Which country is the cyclist Eddy Merckx from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Castelul Gravensteen, din Gent?", "In which country is Gravensteen Castle, in Ghent?"],
    ["\xCEn ce \u021Bar\u0103 a avut loc b\u0103t\u0103lia de la Waterloo, ultima b\u0103t\u0103lie a lui Napoleon?", "In which country did the Battle of Waterloo, Napoleon\u2019s last battle, take place?"],
    ["Din ce \u021Bar\u0103 este detectivul Hercule Poirot, din c\u0103r\u021Bile Agathei Christie?", "Which country is the detective Hercule Poirot, from Agatha Christie\u2019s books, from?"],
    ["Din ce \u021Bar\u0103 este actorul Jean-Claude Van Damme?", "Which country is the actor Jean-Claude Van Damme from?"],
    ["Din ce \u021Bar\u0103 este fotbalistul Kevin De Bruyne?", "Which country is the footballer Kevin De Bruyne from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul Anvers, capitala mondial\u0103 a diamantelor?", "In which country is Antwerp, the world\u2019s diamond capital?"],
    ["Din ce \u021Bar\u0103 sunt ciocolatele Godiva \u0219i Leonidas?", "Which country are Godiva and Leonidas chocolates from?"],
    ["Ora\u0219ul Spa, dup\u0103 care se numesc toate sta\u021Biunile \u201Espa\u201D, se afl\u0103 \xEEn ce \u021Bar\u0103?", "The town of Spa, which gave its name to all \u201Cspas\u201D, is in which country?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 circuitul de Formula 1 Spa-Francorchamps?", "In which country is the Spa-Francorchamps Formula 1 circuit?"],
    ["Din ce \u021Bar\u0103 este c\xE2nt\u0103re\u021Bul Stromae?", "Which country is the singer Stromae from?"],
    ["Din ce \u021Bar\u0103 sunt tenismenele Justine Henin \u0219i Kim Clijsters?", "Which country are the tennis players Justine Henin and Kim Clijsters from?"],
    ["Din ce \u021Bar\u0103 era Adolphe Sax, inventatorul saxofonului?", "Which country was Adolphe Sax, inventor of the saxophone, from?"],
    ["Din ce \u021Bar\u0103 era pictorul Ren\xE9 Magritte, cu tabloul cu pipa?", "Which country was the painter Ren\xE9 Magritte, of the pipe painting, from?"]
  ],
  PT: [
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut Cristiano Ronaldo?", "In which country was Cristiano Ronaldo born?"],
    ["Din ce \u021Bar\u0103 vine vinul de Porto?", "Which country does port wine come from?"],
    ["Din ce \u021Bar\u0103 era navigatorul Vasco da Gama, primul care a ajuns pe mare \xEEn India?", "Which country was the navigator Vasco da Gama, the first to reach India by sea, from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Turnul Bel\xE9m?", "In which country is Bel\xE9m Tower?"],
    ["Din ce \u021Bar\u0103 provine muzica fado?", "Which country does fado music come from?"],
    ["Din ce \u021Bar\u0103 face parte insula Madeira?", "Which country does the island of Madeira belong to?"],
    ["Din ce \u021Bar\u0103 fac parte Insulele Azore?", "Which country do the Azores islands belong to?"],
    ["Din ce \u021Bar\u0103 provin pr\u0103jiturile pastel de nata?", "Which country do pastel de nata custard tarts come from?"],
    ["Din ce \u021Bar\u0103 este antrenorul Jos\xE9 Mourinho?", "Which country is the football manager Jos\xE9 Mourinho from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 M\u0103n\u0103stirea Jer\xF3nimos?", "In which country is the Jer\xF3nimos Monastery?"],
    ["\xCEn ce \u021Bar\u0103 circul\u0103 tramvaiul galben 28, prin Lisabona?", "In which country does the yellow tram 28 run, through Lisbon?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 regiunea Algarve, cu plajele \u0219i st\xE2ncile ei?", "In which country is the Algarve, with its beaches and cliffs?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut navigatorul Magellan?", "In which country was the navigator Magellan born?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Palatul Pena, de la Sintra?", "In which country is the Pena Palace, in Sintra?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 podul ro\u0219u \u201E25 Aprilie\u201D, care seam\u0103n\u0103 cu Golden Gate?", "In which country is the red \u201C25th of April\u201D bridge, which looks like the Golden Gate?"],
    ["Din ce \u021Bar\u0103 este fotbalistul Lu\xEDs Figo?", "Which country is the footballer Lu\xEDs Figo from?"],
    ["Henric Navigatorul a fost prin\u021B al c\u0103rei \u021B\u0103ri?", "Henry the Navigator was a prince of which country?"],
    ["Ce \u021Bar\u0103 a c\xE2\u0219tigat Campionatul European de fotbal din 2016?", "Which country won the 2016 European Football Championship?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Cabo da Roca, cel mai vestic punct al Europei continentale?", "In which country is Cabo da Roca, the westernmost point of mainland Europe?"],
    ["Care \u021Bar\u0103 e cel mai mare produc\u0103tor de plut\u0103 din lume?", "Which country is the world\u2019s largest producer of cork?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 or\u0103\u0219elul cu ziduri \xD3bidos?", "In which country is the walled town of \xD3bidos?"],
    ["Capitala c\u0103rei \u021B\u0103ri, Lisabona, a fost distrus\u0103 de un cutremur \xEEn 1755?", "The capital of which country, Lisbon, was destroyed by an earthquake in 1755?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 podul de fier Dom Lu\xEDs I, din Porto?", "In which country is the Dom Lu\xEDs I iron bridge, in Porto?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 libr\u0103ria Lello, cu scara ei ro\u0219ie, din Porto?", "In which country is the Lello bookshop, with its red staircase, in Porto?"],
    ["Din ce \u021Bar\u0103 sunt echipele de fotbal Benfica \u0219i FC Porto?", "Which country are the football clubs Benfica and FC Porto from?"],
    ["Din ce \u021Bar\u0103 era Am\xE1lia Rodrigues, \u201Eregina muzicii fado\u201D?", "Which country was Am\xE1lia Rodrigues, \u201Cthe queen of fado\u201D, from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Nazar\xE9, unde se surfeaz\u0103 pe cele mai mari valuri din lume?", "In which country is Nazar\xE9, where people surf the biggest waves in the world?"]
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
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Castelul Blarney, cu piatra care ar aduce darul vorbirii?", "In which country is Blarney Castle, with the stone said to give the gift of the gab?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 traseul turistic Ring of Kerry?", "In which country is the Ring of Kerry scenic route?"],
    ["Din ce \u021Bar\u0103 este lupt\u0103torul de MMA Conor McGregor?", "Which country is the MMA fighter Conor McGregor from?"],
    ["Din ce \u021Bar\u0103 este spectacolul de dans Riverdance?", "Which country is the dance show Riverdance from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Cartea din Kells, la Trinity College?", "In which country is the Book of Kells, at Trinity College?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 insula Skellig Michael, unde s-a filmat \u201ER\u0103zboiul stelelor\u201D?", "In which country is Skellig Michael, where \u201CStar Wars\u201D was filmed?"],
    ["Din ce \u021Bar\u0103 este forma\u021Bia The Cranberries?", "Which country is the band The Cranberries from?"],
    ["Din ce \u021Bar\u0103 este forma\u021Bia Westlife?", "Which country is the band Westlife from?"],
    ["Din ce \u021Bar\u0103 era dramaturgul Samuel Beckett, autorul piesei \u201EA\u0219tept\xE2ndu-l pe Godot\u201D?", "Which country was the playwright Samuel Beckett, author of \u201CWaiting for Godot\u201D, from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 cartierul cu puburi Temple Bar?", "In which country is the Temple Bar pub district?"]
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
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 muzeul corabiei Vasa, scufundat\u0103 \xEEn 1628?", "In which country is the museum of the Vasa warship, which sank in 1628?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Hotelul de Ghea\u021B\u0103 de la Jukkasj\xE4rvi?", "In which country is the Icehotel in Jukkasj\xE4rvi?"],
    ["Din ce \u021Bar\u0103 este tenismanul Bj\xF6rn Borg?", "Which country is the tennis player Bj\xF6rn Borg from?"],
    ["Din ce \u021Bar\u0103 era astronomul Anders Celsius, dup\u0103 care e numit\u0103 scara de temperatur\u0103?", "Which country was the astronomer Anders Celsius, after whom the temperature scale is named, from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul vechi Gamla Stan?", "In which country is the old town of Gamla Stan?"],
    ["Din ce \u021Bar\u0103 este firma de haine H&M?", "Which country is the clothing company H&M from?"],
    ["Din ce \u021Bar\u0103 era DJ-ul Avicii?", "Which country was the DJ Avicii from?"],
    ["\xCEn ce \u021Bar\u0103 a fost creat jocul Minecraft?", "In which country was the game Minecraft created?"],
    ["Din ce \u021Bar\u0103 era actri\u021Ba Ingrid Bergman, din filmul \u201ECasablanca\u201D?", "Which country was the actress Ingrid Bergman, from the film \u201CCasablanca\u201D, from?"],
    ["Din ce \u021Bar\u0103 este firma de telecomunica\u021Bii Ericsson?", "Which country is the telecommunications company Ericsson from?"],
    ["Din ce \u021Bar\u0103 este forma\u021Bia Roxette?", "Which country is the band Roxette from?"],
    ["Din ce \u021Bar\u0103 era Stieg Larsson, autorul romanului \u201EFata cu un dragon tatuat\u201D?", "Which country was Stieg Larsson, author of \u201CThe Girl with the Dragon Tattoo\u201D, from?"],
    ["Calul de lemn pictat \xEEn ro\u0219u, din Dalarna, e simbolul c\u0103rei \u021B\u0103ri?", "The red-painted wooden horse from Dalarna is the symbol of which country?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Kiruna, ora\u0219ul mutat cu totul din cauza minei de sub el?", "In which country is Kiruna, the town being moved because of the mine beneath it?"]
  ],
  NO: [
    ["Din ce \u021Bar\u0103 era Edvard Munch, pictorul tabloului \u201E\u021Aip\u0103tul\u201D?", "Which country was Edvard Munch, painter of \u201CThe Scream\u201D, from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 fiordul Geiranger?", "In which country is the Geirangerfjord?"],
    ["Din ce \u021Bar\u0103 era Roald Amundsen, primul om care a ajuns la Polul Sud?", "Which country was Roald Amundsen, the first person to reach the South Pole, from?"],
    ["Din ce \u021Bar\u0103 este fotbalistul Erling Haaland?", "Which country is the footballer Erling Haaland from?"],
    ["Din ce \u021Bar\u0103 fac parte Insulele Lofoten?", "Which country do the Lofoten Islands belong to?"],
    ["\xCEn ce \u021Bar\u0103 se decerneaz\u0103 Premiul Nobel pentru Pace?", "In which country is the Nobel Peace Prize awarded?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 st\xE2nca Preikestolen, deasupra unui fiord?", "In which country is Preikestolen, the rock above a fjord?"],
    ["Din ce \u021Bar\u0103 este \u0219ahistul Magnus Carlsen?", "Which country is the chess player Magnus Carlsen from?"],
    ["Din ce \u021Bar\u0103 face parte arhipelagul Svalbard, cu ur\u0219ii polari?", "Which country does the Svalbard archipelago, with its polar bears, belong to?"],
    ["Din ce \u021Bar\u0103 era compozitorul Edvard Grieg?", "Which country was the composer Edvard Grieg from?"],
    ["Din ce \u021Bar\u0103 era dramaturgul Henrik Ibsen?", "Which country was the playwright Henrik Ibsen from?"],
    ["Din ce \u021Bar\u0103 era Thor Heyerdahl, care a traversat Pacificul cu pluta Kon-Tiki?", "Which country was Thor Heyerdahl, who crossed the Pacific on the Kon-Tiki raft, from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 bisericile vechi din lemn numite \u201Estavkirke\u201D?", "In which country are the old wooden stave churches?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 cheiul colorat Bryggen, din ora\u0219ul Bergen?", "In which country is Bryggen, the colourful wharf in Bergen?"],
    ["Care \u021Bar\u0103 a c\xE2\u0219tigat cele mai multe medalii din istoria Jocurilor Olimpice de iarn\u0103?", "Which country has won the most medals in Winter Olympics history?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 st\xE2nca Trolltunga, \u201ELimba Trolului\u201D?", "In which country is the Trolltunga rock, \u201Cthe Troll\u2019s Tongue\u201D?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Drumul Atlanticului, cu podurile lui peste mare?", "In which country is the Atlantic Road, with its bridges over the sea?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Nordkapp, pe care \xEEl viziteaz\u0103 turi\u0219tii ca \u201Ecel mai nordic punct al Europei\u201D?", "In which country is Nordkapp, visited as \u201Cthe northernmost point of Europe\u201D?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Opera din Oslo, pe acoperi\u0219ul c\u0103reia te po\u021Bi plimba?", "In which country is the Oslo Opera House, whose roof you can walk on?"],
    ["Din ce \u021Bar\u0103 este forma\u021Bia a-ha, cu piesa \u201ETake On Me\u201D?", "Which country is the band a-ha, of \u201CTake On Me\u201D, from?"],
    ["Din ce \u021Bar\u0103 este schioarea Marit Bj\xF8rgen, una dintre cele mai titrate sportive olimpice de iarn\u0103?", "Which country is the skier Marit Bj\xF8rgen, one of the most decorated Winter Olympians, from?"],
    ["Din ce \u021Bar\u0103 este tenismanul Casper Ruud?", "Which country is the tennis player Casper Ruud from?"]
  ],
  DK: [
    ["\xCEn ce \u021Bar\u0103 au fost inventate juc\u0103riile LEGO?", "In which country were LEGO toys invented?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut Hans Christian Andersen, autorul \u201EMicii sirene\u201D?", "In which country was Hans Christian Andersen, author of \u201CThe Little Mermaid\u201D, born?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 statuia Micii Sirene, la Copenhaga?", "In which country is the Little Mermaid statue, in Copenhagen?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 parcul de distrac\u021Bii Tivoli?", "In which country is the Tivoli Gardens amusement park?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Castelul Kronborg, unde se petrece piesa \u201EHamlet\u201D?", "In which country is Kronborg Castle, where the play \u201CHamlet\u201D is set?"],
    ["Din ce \u021Bar\u0103 face parte Groenlanda, cea mai mare insul\u0103 din lume?", "Which country does Greenland, the largest island in the world, belong to?"],
    ["Hamlet, personajul lui Shakespeare, este prin\u021Bul c\u0103rei \u021B\u0103ri?", "Hamlet, Shakespeare\u2019s character, is prince of which country?"],
    ["Din ce \u021Bar\u0103 era fizicianul Niels Bohr?", "Which country was the physicist Niels Bohr from?"],
    ["Din ce \u021Bar\u0103 este berea Carlsberg?", "Which country is Carlsberg beer from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 primul parc Legoland, la Billund?", "In which country is the first Legoland park, in Billund?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 portul colorat Nyhavn?", "In which country is the colourful harbour of Nyhavn?"],
    ["Din ce \u021Bar\u0103 este firma de bijuterii Pandora?", "Which country is the Pandora jewellery company from?"],
    ["Din ce \u021Bar\u0103 este portarul Peter Schmeichel?", "Which country is the goalkeeper Peter Schmeichel from?"],
    ["Din ce \u021Bar\u0103 vine cuv\xE2ntul \u201Ehygge\u201D, pentru starea de confort \u0219i lini\u0219te?", "Which country does the word \u201Chygge\u201D, for cosiness and contentment, come from?"],
    ["Din ce \u021Bar\u0103 fac parte Insulele Feroe?", "Which country do the Faroe Islands belong to?"],
    ["Din ce \u021Bar\u0103 este actorul Mads Mikkelsen?", "Which country is the actor Mads Mikkelsen from?"],
    ["Din ce \u021Bar\u0103 era filozoful S\xF8ren Kierkegaard?", "Which country was the philosopher S\xF8ren Kierkegaard from?"],
    ["Din ce \u021Bar\u0103 este Maersk, cea mai mare companie de transport cu containere?", "Which country is Maersk, the giant container shipping company, from?"],
    ["Din ce \u021Bar\u0103 provin sandvi\u0219urile deschise sm\xF8rrebr\xF8d?", "Which country do open sandwiches called sm\xF8rrebr\xF8d come from?"]
  ],
  FI: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Rovaniemi, \u201Eora\u0219ul lui Mo\u0219 Cr\u0103ciun\u201D?", "In which country is Rovaniemi, \u201Cthe home town of Santa Claus\u201D?"],
    ["Din ce \u021Bar\u0103 este firma de telefoane Nokia?", "Which country is the Nokia phone company from?"],
    ["Care \u021Bar\u0103 e numit\u0103 \u201E\u021Bara celor o mie de lacuri\u201D?", "Which country is called \u201Cthe land of a thousand lakes\u201D?"],
    ["Din ce \u021Bar\u0103 este jocul \u201EAngry Birds\u201D?", "Which country is the game \u201CAngry Birds\u201D from?"],
    ["Din ce \u021Bar\u0103 sunt personajele Mumini?", "Which country are the Moomins from?"],
    ["\xCEn ce \u021Bar\u0103 sunt peste trei milioane de saune, la doar cinci milioane \u0219i jum\u0103tate de locuitori?", "Which country has over three million saunas for just five and a half million people?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut Linus Torvalds, creatorul sistemului Linux?", "In which country was Linus Torvalds, creator of Linux, born?"],
    ["Din ce \u021Bar\u0103 este pilotul de Formula 1 Kimi R\xE4ikk\xF6nen?", "Which country is the Formula 1 driver Kimi R\xE4ikk\xF6nen from?"],
    ["Din ce \u021Bar\u0103 era compozitorul Jean Sibelius?", "Which country was the composer Jean Sibelius from?"],
    ["Din ce \u021Bar\u0103 era alerg\u0103torul Paavo Nurmi, c\xE2\u0219tig\u0103tor a nou\u0103 medalii olimpice de aur?", "Which country was the runner Paavo Nurmi, winner of nine Olympic gold medals, from?"],
    ["Ce \u021Bar\u0103 a c\xE2\u0219tigat Eurovisionul din 2006 cu forma\u021Bia rock Lordi, cu m\u0103\u0219ti de mon\u0219tri?", "Which country won Eurovision 2006 with the monster-masked rock band Lordi?"],
    ["Din ce \u021Bar\u0103 este firma Supercell, care a creat jocul \u201EClash of Clans\u201D?", "Which country is Supercell, maker of \u201CClash of Clans\u201D, from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 biserica Temppeliaukio, s\u0103pat\u0103 \xEEn st\xE2nc\u0103, la Helsinki?", "In which country is the Temppeliaukio Church, carved into rock, in Helsinki?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 fort\u0103rea\u021Ba de pe insul\u0103 Suomenlinna?", "In which country is the island fortress of Suomenlinna?"],
    ["Din ce \u021Bar\u0103 este pilotul de Formula 1 Mika H\xE4kkinen?", "Which country is the Formula 1 driver Mika H\xE4kkinen from?"],
    ["Din ce \u021Bar\u0103 este forma\u021Bia Nightwish?", "Which country is the band Nightwish from?"],
    ["Din ce \u021Bar\u0103 este firma de design Marimekko, cu florile ei mari?", "Which country is the design company Marimekko, with its big flowers, from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 castelul Olavinlinna, pe o insul\u0103 dintr-un lac?", "In which country is Olavinlinna Castle, on an island in a lake?"]
  ],
  IS: [
    ["Care \u021Bar\u0103 insular\u0103 e numit\u0103 \u201E\u021Bara ghe\u021Bii \u0219i a focului\u201D?", "Which island country is called \u201Cthe land of fire and ice\u201D?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Laguna Albastr\u0103, cu apa ei cald\u0103 de un albastru l\u0103ptos?", "In which country is the Blue Lagoon, with its warm milky-blue water?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Geysir, gheizerul dup\u0103 care sunt numite toate gheizerele?", "In which country is Geysir, the geyser after which all geysers are named?"],
    ["Din ce \u021Bar\u0103 este c\xE2nt\u0103rea\u021Ba Bj\xF6rk?", "Which country is the singer Bj\xF6rk from?"],
    ["Erup\u021Bia vulcanului Eyjafjallaj\xF6kull, care a oprit avioanele din Europa \xEEn 2010, a avut loc \xEEn ce \u021Bar\u0103?", "The eruption of Eyjafjallaj\xF6kull, which grounded planes across Europe in 2010, happened in which country?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 \xDEingvellir, locul unde s-a \xEEntrunit unul dintre cele mai vechi parlamente din lume?", "In which country is \xDEingvellir, where one of the world\u2019s oldest parliaments met?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 biserica Hallgr\xEDmskirkja, care seam\u0103n\u0103 cu ni\u0219te coloane de bazalt?", "In which country is Hallgr\xEDmskirkja church, which looks like basalt columns?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 cascada Gullfoss?", "In which country is the Gullfoss waterfall?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 cascada Sk\xF3gafoss?", "In which country is the Sk\xF3gafoss waterfall?"],
    ["Echipa c\u0103rei \u021B\u0103ri a f\u0103cut faimos \u201Estrig\u0103tul viking\u201D la Campionatul European din 2016?", "Which country\u2019s team made the \u201CViking clap\u201D famous at Euro 2016?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut Leif Erikson, vikingul care a ajuns \xEEn America \xEEnaintea lui Columb?", "In which country was Leif Erikson, the Viking who reached America before Columbus, born?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 laguna glaciar\u0103 J\xF6kuls\xE1rl\xF3n, cu aisberguri?", "In which country is the J\xF6kuls\xE1rl\xF3n glacier lagoon, with its icebergs?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 sala de concerte Harpa, cu fa\u021Bada de sticl\u0103?", "In which country is the Harpa concert hall, with its glass fa\xE7ade?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 plaja cu nisip negru Reynisfjara?", "In which country is Reynisfjara, the black sand beach?"]
  ],
  PL: [
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut compozitorul Fr\xE9d\xE9ric Chopin?", "In which country was the composer Fr\xE9d\xE9ric Chopin born?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut Marie Curie?", "In which country was Marie Curie born?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut astronomul Nicolaus Copernic?", "In which country was the astronomer Nicolaus Copernicus born?"],
    ["Din ce \u021Bar\u0103 era Papa Ioan Paul al II-lea?", "Which country was Pope John Paul II from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 fostul lag\u0103r nazist Auschwitz?", "In which country is the former Nazi camp of Auschwitz?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 salina Wieliczka?", "In which country is the Wieliczka salt mine?"],
    ["Din ce \u021Bar\u0103 este fotbalistul Robert Lewandowski?", "Which country is the footballer Robert Lewandowski from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Castelul Malbork, cel mai mare castel de c\u0103r\u0103mid\u0103 din lume?", "In which country is Malbork Castle, the largest brick castle in the world?"],
    ["Din ce \u021Bar\u0103 provin col\u021Buna\u0219ii pierogi?", "Which country do pierogi dumplings come from?"],
    ["Lech Wa\u0142\u0119sa, liderul sindicatului Solidaritatea, a fost pre\u0219edintele c\u0103rei \u021B\u0103ri?", "Lech Wa\u0142\u0119sa, leader of the Solidarity union, was president of which country?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Castelul Wawel, din Cracovia?", "In which country is Wawel Castle, in Krak\xF3w?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul vechi din Var\u0219ovia, reconstruit dup\u0103 r\u0103zboi?", "In which country is the Old Town of Warsaw, rebuilt after the war?"],
    ["Din ce \u021Bar\u0103 este tenismena Iga \u015Awi\u0105tek?", "Which country is the tennis player Iga \u015Awi\u0105tek from?"],
    ["Din ce \u021Bar\u0103 este Andrzej Sapkowski, autorul c\u0103r\u021Bilor \u201EThe Witcher\u201D?", "Which country is Andrzej Sapkowski, author of \u201CThe Witcher\u201D books, from?"],
    ["Din ce \u021Bar\u0103 era poeta Wis\u0142awa Szymborska, laureat\u0103 a Premiului Nobel?", "Which country was the poet Wis\u0142awa Szymborska, Nobel Prize laureate, from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 macaraua medieval\u0103 de lemn din portul Gda\u0144sk?", "In which country is the medieval wooden crane in the port of Gda\u0144sk?"],
    ["\xCEn ce \u021Bar\u0103 sunt sute de statuete de pitici ascunse pe str\u0103zile ora\u0219ului Wroc\u0142aw?", "In which country are hundreds of little dwarf statues hidden in the streets of Wroc\u0142aw?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 sta\u021Biunea montan\u0103 Zakopane?", "In which country is the mountain resort of Zakopane?"],
    ["Din ce \u021Bar\u0103 este s\u0103ritorul cu schiurile Adam Ma\u0142ysz?", "Which country is the ski jumper Adam Ma\u0142ysz from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 \u201EP\u0103durea str\xE2mb\u0103\u201D, cu pini curba\u021Bi to\u021Bi \xEEn aceea\u0219i direc\u021Bie?", "In which country is the \u201CCrooked Forest\u201D, with pines all bent in the same direction?"],
    ["Din ce \u021Bar\u0103 este tenismena Agnieszka Radwa\u0144ska?", "Which country is the tennis player Agnieszka Radwa\u0144ska from?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 zlotul?", "Which country\u2019s currency is the z\u0142oty?"]
  ],
  CZ: [
    ["Din ce \u021Bar\u0103 vine berea Pilsner, dup\u0103 ora\u0219ul Plze\u0148?", "Which country does Pilsner beer, named after the city of Plze\u0148, come from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Podul Carol din Praga?", "In which country is Charles Bridge in Prague?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Orologiul astronomic din Praga?", "In which country is the Prague astronomical clock?"],
    ["Din ce \u021Bar\u0103 este marca de ma\u0219ini \u0160koda?", "Which country is the \u0160koda car brand from?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut scriitorul Franz Kafka?", "In which country was the writer Franz Kafka born?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 sta\u021Biunea balnear\u0103 Karlovy Vary?", "In which country is the spa town of Karlovy Vary?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 or\u0103\u0219elul medieval \u010Cesk\xFD Krumlov?", "In which country is the medieval town of \u010Cesk\xFD Krumlov?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Castelul Karl\u0161tejn?", "In which country is Karl\u0161tejn Castle?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Osuarul de la Kutn\xE1 Hora, decorat cu oase?", "In which country is the Kutn\xE1 Hora Ossuary, decorated with bones?"],
    ["Din ce \u021Bar\u0103 era compozitorul Anton\xEDn Dvo\u0159\xE1k?", "Which country was the composer Anton\xEDn Dvo\u0159\xE1k from?"],
    ["Din ce \u021Bar\u0103 este hocheistul Jarom\xEDr J\xE1gr?", "Which country is the hockey player Jarom\xEDr J\xE1gr from?"],
    ["Din ce \u021Bar\u0103 este portarul Petr \u010Cech?", "Which country is the goalkeeper Petr \u010Cech from?"],
    ["Din ce \u021Bar\u0103 este C\xE2rti\u021Ba (Krtek), personajul de desene animate?", "Which country is the Little Mole (Krtek) cartoon character from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Casa Dansant\u0103, cl\u0103direa str\xE2mb\u0103 din Praga?", "In which country is the Dancing House, the twisted building in Prague?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Turnul Pet\u0159\xEDn, care seam\u0103n\u0103 cu un mic Turn Eiffel?", "In which country is the Pet\u0159\xEDn Tower, which looks like a small Eiffel Tower?"],
    ["Din ce \u021Bar\u0103 era alerg\u0103torul Emil Z\xE1topek, \u201ELocomotiva uman\u0103\u201D?", "Which country was the runner Emil Z\xE1topek, \u201Cthe Human Locomotive\u201D, from?"],
    ["Din ce \u021Bar\u0103 provine lichiorul de plante Becherovka, din Karlovy Vary?", "Which country does the herbal liqueur Becherovka, from Karlovy Vary, come from?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut tenismanul Ivan Lendl?", "In which country was the tennis player Ivan Lendl born?"]
  ],
  SK: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Castelul Spi\u0161, unul dintre cele mai mari castele din Europa Central\u0103?", "In which country is Spi\u0161 Castle, one of the largest castles in Central Europe?"],
    ["Din ce \u021Bar\u0103 este ciclistul Peter Sagan?", "Which country is the cyclist Peter Sagan from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Castelul Bojnice, care seam\u0103n\u0103 cu un castel din pove\u0219ti?", "In which country is Bojnice Castle, which looks like a fairy-tale castle?"],
    ["Care \u021Bar\u0103 produce cele mai multe ma\u0219ini pe cap de locuitor din lume?", "Which country produces the most cars per person in the world?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Pe\u0219tera de ghea\u021B\u0103 Dob\u0161in\xE1?", "In which country is the Dob\u0161in\xE1 Ice Cave?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 satul tradi\u021Bional Vlkol\xEDnec, cu case de lemn?", "In which country is the traditional village of Vlkol\xEDnec, with its wooden houses?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul minier Bansk\xE1 \u0160tiavnica?", "In which country is the mining town of Bansk\xE1 \u0160tiavnica?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 statuia \u010Cumil, muncitorul care iese dintr-un canal, la Bratislava?", "In which country is the \u010Cumil statue, the worker peeking out of a manhole, in Bratislava?"],
    ["Din ce \u021Bar\u0103 este hocheistul Zdeno Ch\xE1ra?", "Which country is the hockey player Zdeno Ch\xE1ra from?"],
    ["Din ce \u021Bar\u0103 este tenismena Daniela Hantuchov\xE1?", "Which country is the tennis player Daniela Hantuchov\xE1 from?"]
  ],
  HU: [
    ["\xCEn ce \u021Bar\u0103 a fost inventat cubul Rubik?", "In which country was the Rubik\u2019s Cube invented?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 cl\u0103direa Parlamentului de pe malul Dun\u0103rii, la Budapesta?", "In which country is the Parliament building on the Danube in Budapest?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Lacul Balaton?", "In which country is Lake Balaton?"],
    ["Din ce \u021Bar\u0103 provine m\xE2ncarea gula\u0219?", "Which country does goulash come from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 B\u0103ile Sz\xE9chenyi?", "In which country are the Sz\xE9chenyi Baths?"],
    ["Din ce \u021Bar\u0103 era fotbalistul Ferenc Pusk\xE1s?", "Which country was the footballer Ferenc Pusk\xE1s from?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut iluzionistul Harry Houdini?", "In which country was the escape artist Harry Houdini born?"],
    ["Din ce \u021Bar\u0103 era L\xE1szl\xF3 B\xEDr\xF3, inventatorul pixului?", "Which country was L\xE1szl\xF3 B\xEDr\xF3, inventor of the ballpoint pen, from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Bastionul Pescarilor?", "In which country is the Fisherman\u2019s Bastion?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Podul cu Lan\u021Buri, peste Dun\u0103re?", "In which country is the Chain Bridge over the Danube?"],
    ["Din ce \u021Bar\u0103 provine vinul de Tokaj?", "Which country does Tokaji wine come from?"],
    ["Din ce \u021Bar\u0103 este \xEEnot\u0103toarea Katinka Hossz\xFA, \u201EDoamna de Fier\u201D?", "Which country is the swimmer Katinka Hossz\xFA, \u201Cthe Iron Lady\u201D, from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Castelul Vajdahunyad, din parcul ora\u0219ului Budapesta?", "In which country is Vajdahunyad Castle, in Budapest\u2019s City Park?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Bazilica Sf\xE2ntul \u0218tefan, din Budapesta?", "In which country is St Stephen\u2019s Basilica, in Budapest?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Bazilica din Esztergom, pe malul Dun\u0103rii?", "In which country is the Esztergom Basilica, on the Danube?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 pusta Hortob\xE1gy, cu p\u0103storii \u0219i caii ei?", "In which country is the Hortob\xE1gy steppe, with its herdsmen and horses?"],
    ["Din ce \u021Bar\u0103 provine l\xE1ngos, aluatul pr\u0103jit cu sm\xE2nt\xE2n\u0103 \u0219i br\xE2nz\u0103?", "Which country does l\xE1ngos, fried dough with sour cream and cheese, come from?"],
    ["Din ce \u021Bar\u0103 erau autobuzele Ikarus?", "Which country were Ikarus buses from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Lacul H\xE9v\xEDz, cel mai mare lac termal \xEEn care se poate \xEEnota?", "In which country is Lake H\xE9v\xEDz, the largest thermal lake you can swim in?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 forintul?", "Which country\u2019s currency is the forint?"]
  ],
  RO: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Cetatea Alba Carolina, din Alba Iulia?", "In which country is the Alba Carolina Citadel, in Alba Iulia?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 M\u0103n\u0103stirea Curtea de Arge\u0219, din legenda Me\u0219terului Manole?", "In which country is the Curtea de Arge\u0219 Monastery, from the legend of Master Manole?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Castelul Bran, cunoscut drept \u201ECastelul lui Dracula\u201D?", "In which country is Bran Castle, known as \u201CDracula\u2019s Castle\u201D?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 cea mai mare parte a Deltei Dun\u0103rii?", "In which country is most of the Danube Delta?"],
    ["Din ce \u021Bar\u0103 este gimnasta Nadia Com\u0103neci, prima care a primit nota 10 la Olimpiad\u0103?", "Which country is the gymnast Nadia Com\u0103neci, the first to score a perfect 10 at the Olympics, from?"],
    ["Din ce \u021Bar\u0103 este fotbalistul Gheorghe Hagi?", "Which country is the footballer Gheorghe Hagi from?"],
    ["Din ce \u021Bar\u0103 este tenismena Simona Halep?", "Which country is the tennis player Simona Halep from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Palatul Parlamentului, una dintre cele mai mari cl\u0103diri din lume?", "In which country is the Palace of the Parliament, one of the largest buildings in the world?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Castelul Pele\u0219?", "In which country is Pele\u0219 Castle?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 drumul de munte Transf\u0103g\u0103r\u0103\u0219an?", "In which country is the Transf\u0103g\u0103r\u0103\u0219an mountain road?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut poetul Mihai Eminescu?", "In which country was the poet Mihai Eminescu born?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut sculptorul Constantin Br\xE2ncu\u0219i?", "In which country was the sculptor Constantin Br\xE2ncu\u0219i born?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut compozitorul George Enescu?", "In which country was the composer George Enescu born?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Cimitirul Vesel de la S\u0103p\xE2n\u021Ba?", "In which country is the Merry Cemetery of S\u0103p\xE2n\u021Ba?"],
    ["Vlad \u021Aepe\u0219, care a inspirat personajul Dracula, a domnit \xEEn ce \u021Bar\u0103 de azi?", "Vlad the Impaler, who inspired the character Dracula, ruled in which present-day country?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 m\u0103n\u0103stirea Vorone\u021B, cu faimosul \u201Ealbastru de Vorone\u021B\u201D?", "In which country is Vorone\u021B Monastery, with its famous \u201CVorone\u021B blue\u201D?"],
    ["Din ce \u021Bar\u0103 este marca de ma\u0219ini Dacia?", "Which country is the Dacia car brand from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 cetatea medieval\u0103 Sighi\u0219oara?", "In which country is the medieval citadel of Sighi\u0219oara?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Cetatea R\xE2\u0219nov?", "In which country is R\xE2\u0219nov Fortress?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Salina Turda, cu roata mare \xEEn subteran?", "In which country is the Turda Salt Mine, with its underground Ferris wheel?"],
    ["Din ce \u021Bar\u0103 este tenismanul Ilie N\u0103stase?", "Which country is the tennis player Ilie N\u0103stase from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Barajul Vidraru?", "In which country is the Vidraru Dam?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 bisericile de lemn din Maramure\u0219?", "In which country are the wooden churches of Maramure\u0219?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut dramaturgul Eug\xE8ne Ionesco, autorul piesei \u201ERinocerii\u201D?", "In which country was the playwright Eug\xE8ne Ionesco, author of \u201CRhinoceros\u201D, born?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 cascada Big\u0103r?", "In which country is the Big\u0103r waterfall?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 chipul lui Decebal sculptat \xEEn st\xE2nc\u0103, la Cazanele Dun\u0103rii?", "In which country is the face of Decebalus carved in rock, at the Danube Gorges?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Arcul de Triumf din Bucure\u0219ti?", "In which country is the Arch of Triumph in Bucharest?"],
    ["Pe teritoriul c\u0103rei \u021B\u0103ri de azi se afla Dacia, regatul lui Decebal?", "On the territory of which present-day country was Dacia, the kingdom of Decebalus?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Muzeul Satului din Bucure\u0219ti?", "In which country is the Village Museum in Bucharest?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Palatul Culturii din Ia\u0219i?", "In which country is the Palace of Culture in Ia\u0219i?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Biserica Neagr\u0103, din Bra\u0219ov?", "In which country is the Black Church, in Bra\u0219ov?"],
    ["\xCEn ce \u021Bar\u0103 circul\u0103 trenule\u021Bul cu aburi Moc\u0103ni\u021Ba, pe Valea Vaserului?", "In which country does the Moc\u0103ni\u021Ba steam train run, through the Vaser Valley?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Sfinxul din Mun\u021Bii Bucegi?", "In which country is the Sphinx of the Bucegi Mountains?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Lacul Ro\u0219u, cu trunchiuri de copaci ie\u0219ind din ap\u0103?", "In which country is the Red Lake, with tree trunks rising from the water?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Castelul Corvinilor, din Hunedoara?", "In which country is Corvin Castle, in Hunedoara?"],
    ["Din ce \u021Bar\u0103 este antrenorul de fotbal Mircea Lucescu?", "Which country is the football coach Mircea Lucescu from?"],
    ["Ce \u021Bar\u0103 din Uniunea European\u0103 are ca moned\u0103 na\u021Bional\u0103 leul?", "Which European Union country has the leu as its national currency?"],
    ["Ce \u021Bar\u0103 are pe bancnota de 500 de lei portretul poetului Mihai Eminescu?", "Which country has the poet Mihai Eminescu on its 500-lei banknote?"]
  ],
  BG: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 M\u0103n\u0103stirea Rila?", "In which country is the Rila Monastery?"],
    ["Din ce \u021Bar\u0103 este fotbalistul Hristo Stoicikov?", "Which country is the footballer Hristo Stoichkov from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Valea Trandafirilor, de unde vine uleiul de trandafiri?", "In which country is the Valley of Roses, where rose oil comes from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 sta\u021Biunea Nisipurile de Aur?", "In which country is the Golden Sands resort?"],
    ["Din ce \u021Bar\u0103 este tenismanul Grigor Dimitrov?", "Which country is the tennis player Grigor Dimitrov from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 teatrul roman din Plovdiv?", "In which country is the Roman theatre of Plovdiv?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 cetatea \u021Aarev\u0103\u021B, din Veliko T\u0103rnovo?", "In which country is the Tsarevets fortress, in Veliko Tarnovo?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Catedrala Alexandr Nevski, din Sofia?", "In which country is the Alexander Nevsky Cathedral, in Sofia?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 cele \u0218apte Lacuri din Mun\u021Bii Rila?", "In which country are the Seven Rila Lakes?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul vechi Neseb\u0103r, pe o peninsul\u0103 la Marea Neagr\u0103?", "In which country is the old town of Nesebar, on a Black Sea peninsula?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 monumentul Buzludja, care seam\u0103n\u0103 cu o farfurie zbur\u0103toare?", "In which country is the Buzludzha monument, which looks like a flying saucer?"],
    ["Din ce \u021Bar\u0103 este fotbalistul Dimit\u0103r Berbatov?", "Which country is the footballer Dimitar Berbatov from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 M\u0103n\u0103stirea Bacikovo?", "In which country is the Bachkovo Monastery?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 st\xE2ncile \u0219i cetatea de la Belogradcik?", "In which country are the rocks and fortress of Belogradchik?"]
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
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 muzeul Ermitaj, la Sankt Petersburg?", "In which country is the Hermitage Museum, in Saint Petersburg?"],
    ["Din ce \u021Bar\u0103 provin p\u0103pu\u0219ile matrio\u0219ka, puse una \xEEn alta?", "Which country do matryoshka dolls, nested one inside another, come from?"],
    ["Petru cel Mare a fost \u021Barul c\u0103rei \u021B\u0103ri?", "Peter the Great was tsar of which country?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Siberia?", "In which country is Siberia?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut poetul Aleksandr Pu\u0219kin?", "In which country was the poet Alexander Pushkin born?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 cea mai lung\u0103 cale ferat\u0103 din lume, Transsiberianul?", "In which country is the world\u2019s longest railway, the Trans-Siberian?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut chimistul Dmitri Mendeleev, care a creat tabelul periodic?", "In which country was the chemist Dmitri Mendeleev, creator of the periodic table, born?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Teatrul Bol\u0219oi?", "In which country is the Bolshoi Theatre?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Palatul Peterhof, cu f\xE2nt\xE2nile lui aurite?", "In which country is Peterhof Palace, with its golden fountains?"],
    ["\xCEn ce \u021Bar\u0103 a fost inventat jocul Tetris?", "In which country was the game Tetris invented?"],
    ["Din ce \u021Bar\u0103 este tenismena Maria \u0218arapova?", "Which country is the tennis player Maria Sharapova from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 peninsula Kamceatka, cu vulcanii ei?", "In which country is the Kamchatka peninsula, with its volcanoes?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Muntele Elbrus, cel mai \xEEnalt munte din Europa?", "In which country is Mount Elbrus, the highest mountain in Europe?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Mausoleul lui Lenin?", "In which country is Lenin\u2019s Mausoleum?"],
    ["Din ce \u021Bar\u0103 era Valentina Tere\u0219kova, prima femeie care a zburat \xEEn spa\u021Biu?", "Which country was Valentina Tereshkova, the first woman in space, from?"],
    ["Pentru familia imperial\u0103 a c\u0103rei \u021B\u0103ri a f\u0103cut bijutierul Faberg\xE9 faimoasele ou\u0103 de aur?", "For which country\u2019s imperial family did the jeweller Faberg\xE9 make his famous golden eggs?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Kremlinul din Kazan?", "In which country is the Kazan Kremlin?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 metroul cu sta\u021Bii ca ni\u0219te palate, din Moscova?", "In which country is the metro with palace-like stations, in Moscow?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Palatul de Iarn\u0103, din Sankt Petersburg?", "In which country is the Winter Palace, in Saint Petersburg?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Catedrala Sf\xE2ntul Isaac, cu cupola aurie?", "In which country is St Isaac\u2019s Cathedral, with its golden dome?"],
    ["Din ce \u021Bar\u0103 era compozitorul Serghei Rahmaninov?", "Which country was the composer Sergei Rachmaninoff from?"],
    ["Din ce \u021Bar\u0103 era scriitorul Anton Cehov?", "Which country was the writer Anton Chekhov from?"],
    ["Din ce \u021Bar\u0103 este hocheistul Aleksandr Ovecikin?", "Which country is the hockey player Alexander Ovechkin from?"],
    ["Din ce \u021Bar\u0103 era Ivan Pavlov, cel cu experimentul cu c\xE2inii \u0219i clopo\u021Belul?", "Which country was Ivan Pavlov, of the dog-and-bell experiment, from?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 rubla \u0219i e cea mai mare \u021Bar\u0103 din lume?", "Which country has the rouble as its currency and is the largest country in the world?"]
  ],
  UA: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 centrala nuclear\u0103 de la Cernob\xEEl?", "In which country is the Chernobyl nuclear power plant?"],
    ["Din ce \u021Bar\u0103 este fotbalistul Andrii \u0218evcenko?", "Which country is the footballer Andriy Shevchenko from?"],
    ["Din ce \u021Bar\u0103 sunt boxerii Vitali \u0219i Volodimir Kliciko?", "Which country are the boxers Vitali and Wladimir Klitschko from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Sc\u0103rile Potemkin din Odesa?", "In which country are the Potemkin Stairs in Odesa?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 m\u0103n\u0103stirea Lavra Pe\u0219terilor din Kiev?", "In which country is the Kyiv Monastery of the Caves?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Catedrala Sf\xE2nta Sofia, din Kiev?", "In which country is St Sophia\u2019s Cathedral, in Kyiv?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul Lviv, cu centrul lui vechi?", "In which country is the city of Lviv, with its old town?"],
    ["Din ce \u021Bar\u0103 este Serghei Bubka, campionul la s\u0103ritura cu pr\u0103jina?", "Which country is Sergey Bubka, the pole vault champion, from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 \u201ETunelul Iubirii\u201D, un tunel verde de copaci peste o cale ferat\u0103, la Klevan?", "In which country is the \u201CTunnel of Love\u201D, a green tunnel of trees over a railway, at Klevan?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 cetatea Kamiane\u021B-Podilsk\xEEi?", "In which country is the Kamianets-Podilskyi fortress?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut actri\u021Ba Mila Kunis, la Cern\u0103u\u021Bi?", "In which country was the actress Mila Kunis born, in Chernivtsi?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Pripiat, ora\u0219ul-fantom\u0103 de l\xE2ng\u0103 Cernob\xEEl?", "In which country is Pripyat, the ghost town near Chernobyl?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut Igor Sikorski, inventatorul elicopterului modern, la Kiev?", "In which country was Igor Sikorsky, inventor of the modern helicopter, born, in Kyiv?"],
    ["Din ce \u021Bar\u0103 este boxerul Oleksandr Us\xEEk?", "Which country is the boxer Oleksandr Usyk from?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 hrivna?", "Which country\u2019s currency is the hryvnia?"]
  ],
  HR: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul medieval Dubrovnik?", "In which country is the medieval city of Dubrovnik?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Parcul Na\u021Bional Lacurile Plitvice?", "In which country is Plitvice Lakes National Park?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Palatul lui Diocle\u021Bian, \xEEn ora\u0219ul Split?", "In which country is Diocletian\u2019s Palace, in the city of Split?"],
    ["Din ce \u021Bar\u0103 este fotbalistul Luka Modri\u0107?", "Which country is the footballer Luka Modri\u0107 from?"],
    ["\xCEn ce \u021Bar\u0103 a fost inventat\u0103 cravata?", "In which country was the necktie invented?"],
    ["C\xE2inii dalma\u021Bieni \xEE\u0219i trag numele de la o regiune din ce \u021Bar\u0103?", "Dalmatian dogs are named after a region of which country?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul Rovinj, de pe malul M\u0103rii Adriatice?", "In which country is the town of Rovinj, on the Adriatic coast?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 amfiteatrul roman din Pula?", "In which country is the Roman amphitheatre of Pula?"],
    ["Din ce \u021Bar\u0103 este tenismanul Goran Ivani\u0161evi\u0107?", "Which country is the tennis player Goran Ivani\u0161evi\u0107 from?"],
    ["Din ce \u021Bar\u0103 face parte insula Hvar?", "Which country does the island of Hvar belong to?"],
    ["Ce \u021Bar\u0103 a ajuns \xEEn finala Campionatului Mondial de fotbal din 2018, cu Luka Modri\u0107?", "Which country reached the 2018 FIFA World Cup final, with Luka Modri\u0107?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 biserica Sf\xE2ntul Marcu, cu acoperi\u0219ul colorat, din Zagreb?", "In which country is St Mark\u2019s Church, with its colourful roof, in Zagreb?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Muzeul Rela\u021Biilor \xCEncheiate, cu obiecte de la cupluri desp\u0103r\u021Bite?", "In which country is the Museum of Broken Relationships, with objects from couples who split up?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Orga M\u0103rii, care c\xE2nt\u0103 cu ajutorul valurilor, la Zadar?", "In which country is the Sea Organ, played by the waves, in Zadar?"],
    ["Din ce \u021Bar\u0103 este fotbalistul Davor \u0160uker?", "Which country is the footballer Davor \u0160uker from?"],
    ["\xCEn ce \u021Bar\u0103 a inventat Slavoljub Penkala creionul mecanic?", "In which country did Slavoljub Penkala invent the mechanical pencil?"],
    ["Din ce \u021Bar\u0103 face parte insula Krk?", "Which country does the island of Krk belong to?"]
  ],
  RS: [
    ["Din ce \u021Bar\u0103 este tenismanul Novak Djokovic?", "Which country is the tennis player Novak Djokovic from?"],
    ["Din ce \u021Bar\u0103 este baschetbalistul Nikola Joki\u0107?", "Which country is the basketball player Nikola Joki\u0107 from?"],
    ["\xCEn ce \u021Bar\u0103 are loc festivalul de muzic\u0103 EXIT, \xEEn cetatea de la Novi Sad?", "In which country is the EXIT music festival held, in the fortress of Novi Sad?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 cetatea Kalemegdan, la Belgrad?", "In which country is the Kalemegdan fortress, in Belgrade?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Biserica Sf\xE2ntul Sava, din Belgrad, una dintre cele mai mari biserici ortodoxe?", "In which country is the Church of Saint Sava, in Belgrade, one of the largest Orthodox churches?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 M\u0103n\u0103stirea Studenica?", "In which country is the Studenica Monastery?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 cetatea Petrovaradin, de la Novi Sad?", "In which country is the Petrovaradin Fortress, in Novi Sad?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 cetatea Golubac, pe malul Dun\u0103rii?", "In which country is Golubac Fortress, on the banks of the Danube?"],
    ["Din ce \u021Bar\u0103 este tenismena Ana Ivanovi\u0107?", "Which country is the tennis player Ana Ivanovi\u0107 from?"],
    ["Din ce \u021Bar\u0103 este baschetbalistul Vlade Divac?", "Which country is the basketball player Vlade Divac from?"]
  ],
  SI: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Lacul Bled, cu bisericu\u021Ba de pe insul\u0103?", "In which country is Lake Bled, with the little church on its island?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Pe\u0219tera Postojna?", "In which country is the Postojna Cave?"],
    ["Din ce \u021Bar\u0103 este baschetbalistul Luka Don\u010Di\u0107?", "Which country is the basketball player Luka Don\u010Di\u0107 from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 herghelia Lipica, de unde provin caii lipi\u021Bani?", "In which country is the Lipica stud farm, home of the Lipizzaner horses?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Castelul Predjama, construit \xEEn gura unei pe\u0219teri?", "In which country is Predjama Castle, built into the mouth of a cave?"],
    ["Din ce \u021Bar\u0103 este ciclistul Tadej Poga\u010Dar?", "Which country is the cyclist Tadej Poga\u010Dar from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Podul Dragonilor, din Ljubljana?", "In which country is the Dragon Bridge, in Ljubljana?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Lacul Bohinj?", "In which country is Lake Bohinj?"],
    ["Din ce \u021Bar\u0103 este portarul Jan Oblak?", "Which country is the goalkeeper Jan Oblak from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul vene\u021Bian Piran, la Marea Adriatic\u0103?", "In which country is the Venetian-style town of Piran, on the Adriatic?"],
    ["Ce \u021Bar\u0103 are pe stem\u0103 muntele Triglav, cel mai \xEEnalt v\xE2rf al ei?", "Which country has Mount Triglav, its highest peak, on its coat of arms?"]
  ],
  BA: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Podul Vechi din Mostar?", "In which country is the Old Bridge of Mostar?"],
    ["\xCEn ce \u021Bar\u0103 a fost asasinat arhiducele Franz Ferdinand \xEEn 1914, la Sarajevo?", "In which country was Archduke Franz Ferdinand assassinated in 1914, in Sarajevo?"],
    ["Din ce \u021Bar\u0103 este fotbalistul Edin D\u017Eeko?", "Which country is the footballer Edin D\u017Eeko from?"],
    ["Sarajevo, unde au avut loc Jocurile Olimpice de iarn\u0103 din 1984, e azi capitala c\u0103rei \u021B\u0103ri?", "Sarajevo, host of the 1984 Winter Olympics, is today the capital of which country?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul Jajce, cu o cascad\u0103 chiar \xEEn centru?", "In which country is the town of Jajce, with a waterfall right in its centre?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 cascadele Kravica?", "In which country are the Kravica waterfalls?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 m\u0103n\u0103stirea dervi\u0219ilor de la Blagaj, la izvorul unui r\xE2u?", "In which country is the Blagaj dervish monastery, at the source of a river?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 marca convertibil\u0103?", "Which country\u2019s currency is the convertible mark?"]
  ],
  AL: [
    ["Skanderbeg este eroul na\u021Bional al c\u0103rei \u021B\u0103ri?", "Skanderbeg is the national hero of which country?"],
    ["Din ce \u021Bar\u0103 era scriitorul Ismail Kadare?", "Which country was the writer Ismail Kadare from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul antic Butrint?", "In which country is the ancient city of Butrint?"],
    ["Ce \u021Bar\u0103 are sute de mii de bunc\u0103re de beton, construite \xEEn timpul comunismului?", "Which country has hundreds of thousands of concrete bunkers, built under communism?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Berat, \u201Eora\u0219ul celor o mie de ferestre\u201D?", "In which country is Berat, \u201Cthe city of a thousand windows\u201D?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 plajele de la Ksamil, cu ap\u0103 turcoaz?", "In which country are the beaches of Ksamil, with their turquoise water?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Gjirokast\xEBr, \u201Eora\u0219ul de piatr\u0103\u201D?", "In which country is Gjirokast\xEBr, \u201Cthe city of stone\u201D?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 izvorul \u201EOchiul Albastru\u201D (Syri i Kalt\xEBr)?", "In which country is the \u201CBlue Eye\u201D spring (Syri i Kalt\xEBr)?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 moscheea Et\u2019hem Bey, din Tirana?", "In which country is the Et\u2019hem Bey Mosque, in Tirana?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 lekul?", "Which country\u2019s currency is the lek?"]
  ],
  ME: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Golful Kotor?", "In which country is the Bay of Kotor?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 insula-hotel Sveti Stefan?", "In which country is the island hotel of Sveti Stefan?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 M\u0103n\u0103stirea Ostrog, construit\u0103 \xEEn peretele unei st\xE2nci?", "In which country is Ostrog Monastery, built into a cliff face?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul vechi Budva, la Marea Adriatic\u0103?", "In which country is the old town of Budva, on the Adriatic?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 canionul r\xE2ului Tara, cel mai ad\xE2nc din Europa?", "In which country is the Tara River Canyon, the deepest in Europe?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 podul \u0110ur\u0111evi\u0107a Tara, \xEEnalt deasupra unui canion?", "In which country is the \u0110ur\u0111evi\u0107a Tara Bridge, high above a canyon?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Parcul Na\u021Bional Durmitor?", "In which country is Durmitor National Park?"]
  ],
  MK: [
    ["Maica Tereza s-a n\u0103scut la Skopje, azi capitala c\u0103rei \u021B\u0103ri?", "Mother Teresa was born in Skopje, today the capital of which country?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Canionul Matka?", "In which country is Matka Canyon?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 bisericu\u021Ba Sf\xE2ntul Ioan Kaneo, pe o st\xE2nc\u0103 deasupra Lacului Ohrid?", "In which country is the little church of Saint John at Kaneo, on a cliff above Lake Ohrid?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 statuia uria\u0219\u0103 \u201ER\u0103zboinic pe cal\u201D, din Skopje?", "In which country is the giant \u201CWarrior on a Horse\u201D statue, in Skopje?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 denarul?", "Which country\u2019s currency is the denar?"]
  ],
  CY: [
    ["Pe insula c\u0103rei \u021B\u0103ri s-a n\u0103scut zei\u021Ba Afrodita, dup\u0103 legend\u0103?", "On which country\u2019s island was the goddess Aphrodite born, according to legend?"],
    ["Care \u021Bar\u0103 insular\u0103 e \xEEmp\u0103r\u021Bit\u0103 \xEEn dou\u0103 din 1974?", "Which island country has been divided in two since 1974?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul Pafos, cu mozaicurile lui romane?", "In which country is Paphos, with its Roman mosaics?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 sta\u021Biunea Ayia Napa?", "In which country is the resort of Ayia Napa?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 teatrul antic de la Kourion, deasupra m\u0103rii?", "In which country is the ancient theatre of Kourion, above the sea?"],
    ["Capitala c\u0103rei \u021B\u0103ri, Nicosia, este ultima capital\u0103 din lume \xEEmp\u0103r\u021Bit\u0103 \xEEn dou\u0103?", "The capital of which country, Nicosia, is the last divided capital in the world?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Castelul Kolossi, al cavalerilor crucia\u021Bi?", "In which country is Kolossi Castle, of the crusader knights?"],
    ["Din ce \u021Bar\u0103 provine br\xE2nza halloumi, care se poate frige pe gr\u0103tar?", "Which country does halloumi, the cheese you can grill, come from?"]
  ],
  MD: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Mile\u0219tii Mici, cea mai mare colec\u021Bie de vinuri din lume?", "In which country is Mile\u0219tii Mici, the largest wine collection in the world?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 complexul Orheiul Vechi, cu m\u0103n\u0103stirea s\u0103pat\u0103 \xEEn st\xE2nc\u0103?", "In which country is Old Orhei, with its monastery carved into the rock?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 cramele subterane de la Cricova?", "In which country are the underground wine cellars of Cricova?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Cetatea Soroca, pe malul Nistrului?", "In which country is Soroca Fortress, on the banks of the Dniester?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 m\u0103n\u0103stirea Saharna, cu cascadele din apropiere?", "In which country is the Saharna Monastery, with its nearby waterfalls?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Gr\u0103dina Public\u0103 \u201E\u0218tefan cel Mare \u0219i Sf\xE2nt\u201D, din Chi\u0219in\u0103u?", "In which country is the \u201CStephen the Great\u201D Public Garden, in Chi\u0219in\u0103u?"],
    ["Ce \u021Bar\u0103 din afara Uniunii Europene are tot leul ca moned\u0103 na\u021Bional\u0103?", "Which country outside the European Union also has the leu as its national currency?"]
  ],
  BY: [
    ["Din ce \u021Bar\u0103 este tenismena Victoria Azarenka?", "Which country is the tennis player Victoria Azarenka from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Castelul Mir?", "In which country is Mir Castle?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Cetatea Brest?", "In which country is the Brest Fortress?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Castelul Nesvizh?", "In which country is Nesvizh Castle?"],
    ["Din ce \u021Bar\u0103 este tenismena Arina Sabalenka?", "Which country is the tennis player Aryna Sabalenka from?"],
    ["Pictorul Marc Chagall s-a n\u0103scut la Vitebsk. \xCEn ce \u021Bar\u0103 se afl\u0103 azi ora\u0219ul?", "The painter Marc Chagall was born in Vitebsk. Which country is the city in today?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Biblioteca Na\u021Bional\u0103 \xEEn form\u0103 de diamant, din Minsk?", "In which country is the diamond-shaped National Library, in Minsk?"]
  ],
  LT: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Dealul Crucilor, cu peste 100.000 de cruci?", "In which country is the Hill of Crosses, with over 100,000 crosses?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Castelul Trakai, pe o insul\u0103 dintr-un lac?", "In which country is Trakai Castle, on an island in a lake?"],
    ["Din ce \u021Bar\u0103 este baschetbalistul Arvydas Sabonis?", "Which country is the basketball player Arvydas Sabonis from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul vechi din Vilnius?", "In which country is the old town of Vilnius?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 U\u017Eupis, cartierul care s-a declarat \xEEn glum\u0103 \u201Erepublic\u0103\u201D?", "In which country is U\u017Eupis, the neighbourhood that jokingly declared itself a \u201Crepublic\u201D?"],
    ["Care a fost prima republic\u0103 sovietic\u0103 care \u0219i-a declarat independen\u021Ba, \xEEn 1990?", "Which was the first Soviet republic to declare independence, in 1990?"]
  ],
  LV: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 centrul vechi al ora\u0219ului Riga?", "In which country is the old town of Riga?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Casa Capetelor Negre, din Riga?", "In which country is the House of the Blackheads, in Riga?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 sta\u021Biunea J\u016Brmala, de la Marea Baltic\u0103?", "In which country is the Baltic resort of J\u016Brmala?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Palatul Rund\u0101le, numit \u201EVersailles-ul Baltic\u201D?", "In which country is Rund\u0101le Palace, called \u201Cthe Versailles of the Baltics\u201D?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut balerinul Mihail Bar\xEE\u0219nikov, la Riga?", "In which country was the dancer Mikhail Baryshnikov born, in Riga?"],
    ["Din ce \u021Bar\u0103 este baschetbalistul Kristaps Porzi\u0146\u0123is?", "Which country is the basketball player Kristaps Porzi\u0146\u0123is from?"]
  ],
  EE: [
    ["Programul Skype a fost creat de programatori din ce \u021Bar\u0103?", "Skype was created by programmers from which country?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul vechi Tallinn, cu zidurile lui medievale?", "In which country is the old town of Tallinn, with its medieval walls?"],
    ["Din ce \u021Bar\u0103 face parte insula Saaremaa?", "Which country does the island of Saaremaa belong to?"],
    ["Ce \u021Bar\u0103 ofer\u0103 \u201Ereziden\u021B\u0103 electronic\u0103\u201D, ca oricine din lume s\u0103-\u0219i poat\u0103 deschide o firm\u0103 acolo online?", "Which country offers \u201Ce-Residency\u201D, so anyone in the world can open a company there online?"],
    ["Din ce \u021Bar\u0103 este compozitorul Arvo P\xE4rt?", "Which country is the composer Arvo P\xE4rt from?"],
    ["Din ce \u021Bar\u0103 este aplica\u021Bia de transport Bolt?", "Which country is the ride-hailing app Bolt from?"]
  ],
  CN: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Marele Zid?", "In which country is the Great Wall?"],
    ["\xCEn ce \u021Bar\u0103 tr\u0103iesc \xEEn s\u0103lb\u0103ticie ur\u0219ii panda uria\u0219i?", "In which country do giant pandas live in the wild?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Ora\u0219ul Interzis, palatul \xEEmp\u0103ra\u021Bilor?", "In which country is the Forbidden City, the emperors\u2019 palace?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Armata de Teracot\u0103, cu mii de solda\u021Bi din lut?", "In which country is the Terracotta Army, with its thousands of clay soldiers?"],
    ["\xCEn ce \u021Bar\u0103 a tr\u0103it filozoful Confucius?", "In which country did the philosopher Confucius live?"],
    ["\xCEn ce \u021Bar\u0103 au fost inventate h\xE2rtia, busola \u0219i praful de pu\u0219c\u0103?", "In which country were paper, the compass and gunpowder invented?"],
    ["Mao Zedong a condus ce \u021Bar\u0103?", "Which country did Mao Zedong lead?"],
    ["Ce \u021Bar\u0103 a g\u0103zduit Jocurile Olimpice de var\u0103 din 2008, la Beijing?", "Which country hosted the 2008 Summer Olympics, in Beijing?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 barajul celor Trei Defileuri, cea mai mare hidrocentral\u0103 din lume?", "In which country is the Three Gorges Dam, the largest hydroelectric plant in the world?"],
    ["\xCEn ce \u021Bar\u0103 curge fluviul Yangtze, cel mai lung din Asia?", "In which country does the Yangtze, the longest river in Asia, flow?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Templul Shaolin, faimos pentru kung fu?", "In which country is the Shaolin Temple, famous for kung fu?"],
    ["Din ce \u021Bar\u0103 face parte ora\u0219ul Hong Kong?", "Which country does Hong Kong belong to?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Turnul Perla Orientului, la Shanghai?", "In which country is the Oriental Pearl Tower, in Shanghai?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Templul Cerului, la Beijing?", "In which country is the Temple of Heaven, in Beijing?"],
    ["Din ce \u021Bar\u0103 este aplica\u021Bia TikTok?", "Which country is the TikTok app from?"],
    ["Din ce \u021Bar\u0103 este baschetbalistul Yao Ming?", "Which country is the basketball player Yao Ming from?"],
    ["\xCEn ce \u021Bar\u0103 a fost inventat por\u021Belanul?", "In which country was porcelain invented?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 mun\u021Bii Zhangjiajie, care au inspirat mun\u021Bii plutitori din filmul \u201EAvatar\u201D?", "In which country are the Zhangjiajie mountains, which inspired the floating mountains in \u201CAvatar\u201D?"],
    ["\xCEn ce \u021Bar\u0103 curge r\xE2ul Li, printre dealuri ca ni\u0219te c\u0103p\u0103\u021B\xE2ni de zah\u0103r, la Guilin?", "In which country does the Li River flow past sugarloaf hills, at Guilin?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Palatul de Var\u0103 al \xEEmp\u0103ra\u021Bilor, la Beijing?", "In which country is the emperors\u2019 Summer Palace, in Beijing?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 faleza Bund, din Shanghai?", "In which country is the Bund waterfront, in Shanghai?"],
    ["Din ce \u021Bar\u0103 sunt firmele de telefoane Huawei \u0219i Xiaomi?", "Which country are the phone makers Huawei and Xiaomi from?"],
    ["Din ce \u021Bar\u0103 provine rasa de c\xE2ini pechinez?", "Which country does the Pekingese dog breed come from?"],
    ["Din ce \u021Bar\u0103 provine ra\u021Ba laqueat\u0103 \u201EPeking\u201D?", "Which country does Peking duck come from?"],
    ["Vazele din por\u021Belan Ming sunt din ce \u021Bar\u0103?", "Which country are Ming porcelain vases from?"],
    ["Din ce \u021Bar\u0103 este tenismena Li Na, prima din Asia care a c\xE2\u0219tigat un turneu de Mare \u0218lem?", "Which country is the tennis player Li Na, the first Asian to win a Grand Slam singles title, from?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 yuanul (renminbi)?", "Which country\u2019s currency is the yuan (renminbi)?"]
  ],
  JP: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Muntele Fuji?", "In which country is Mount Fuji?"],
    ["Din ce \u021Bar\u0103 vine sushi?", "Which country does sushi come from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 turnul Tokyo Skytree?", "In which country is the Tokyo Skytree tower?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Kinkaku-ji, Pavilionul de Aur din Kyoto?", "In which country is Kinkaku-ji, the Golden Pavilion in Kyoto?"],
    ["Asupra c\u0103rei \u021B\u0103ri a fost aruncat\u0103 bomba atomic\u0103 de la Hiroshima, \xEEn 1945?", "On which country was the Hiroshima atomic bomb dropped, in 1945?"],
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
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 poarta torii care pare c\u0103 plute\u0219te pe ap\u0103, la Itsukushima?", "In which country is the torii gate that seems to float on water, at Itsukushima?"],
    ["Care \u021Bar\u0103 e numit\u0103 \u201E\u021Aara Soarelui R\u0103sare\u201D?", "Which country is called \u201Cthe Land of the Rising Sun\u201D?"],
    ["Din ce \u021Bar\u0103 provine \xEEmbr\u0103c\u0103mintea tradi\u021Bional\u0103 numit\u0103 kimono?", "Which country does the traditional garment called the kimono come from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Castelul Himeji, \u201ECastelul B\xE2tlanului Alb\u201D?", "In which country is Himeji Castle, \u201Cthe White Heron Castle\u201D?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 templul Senso-ji, din cartierul Asakusa?", "In which country is the Senso-ji temple, in the Asakusa district?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 p\u0103durea de bambus Arashiyama?", "In which country is the Arashiyama bamboo forest?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 intersec\u021Bia Shibuya, cea mai aglomerat\u0103 trecere de pietoni din lume?", "In which country is the Shibuya crossing, the busiest pedestrian crossing in the world?"],
    ["Din ce \u021Bar\u0103 este monstrul Godzilla, din filme?", "Which country is the film monster Godzilla from?"],
    ["Din ce \u021Bar\u0103 este juc\u0103ria Tamagotchi, animalul de companie electronic?", "Which country is the Tamagotchi, the electronic pet, from?"],
    ["Din ce \u021Bar\u0103 era regizorul Akira Kurosawa, autorul filmului \u201ECei \u0219apte samurai\u201D?", "Which country was the director Akira Kurosawa, maker of \u201CSeven Samurai\u201D, from?"],
    ["Din ce \u021Bar\u0103 sunt seriile de benzi desenate manga \u201ENaruto\u201D \u0219i \u201EOne Piece\u201D?", "Which country are the manga series \u201CNaruto\u201D and \u201COne Piece\u201D from?"],
    ["Din ce \u021Bar\u0103 era Hachiko, c\xE2inele care \u0219i-a a\u0219teptat st\u0103p\xE2nul la gar\u0103 zece ani?", "Which country was Hachiko, the dog who waited for his owner at a station for ten years, from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul Nara, cu c\u0103prioarele care se plimb\u0103 libere printre oameni?", "In which country is Nara, where deer roam freely among people?"],
    ["Din ce \u021Bar\u0103 provine condimentul verde iute wasabi?", "Which country does the hot green condiment wasabi come from?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 yenul?", "Which country\u2019s currency is the yen?"]
  ],
  IN: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Taj Mahal?", "In which country is the Taj Mahal?"],
    ["Mahatma Gandhi a luptat pentru independen\u021Ba c\u0103rei \u021B\u0103ri?", "Mahatma Gandhi fought for the independence of which country?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul sf\xE2nt Varanasi, pe malul Gangelui?", "In which country is the holy city of Varanasi, on the banks of the Ganges?"],
    ["\xCEn ce \u021Bar\u0103 se fac filmele de la Bollywood?", "In which country are Bollywood films made?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Templul de Aur din Amritsar?", "In which country is the Golden Temple in Amritsar?"],
    ["Din ce \u021Bar\u0103 provine yoga?", "Which country does yoga come from?"],
    ["Din ce \u021Bar\u0103 este juc\u0103torul de cricket Sachin Tendulkar?", "Which country is the cricketer Sachin Tendulkar from?"],
    ["\xCEn ce \u021Bar\u0103 a ajutat Maica Tereza s\u0103racii din Calcutta?", "In which country did Mother Teresa help the poor of Calcutta?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Templul Lotus, \xEEn form\u0103 de floare de lotus?", "In which country is the Lotus Temple, shaped like a lotus flower?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Fortul Ro\u0219u din Delhi?", "In which country is the Red Fort in Delhi?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 regiunea Goa, cu plajele ei?", "In which country is the region of Goa, with its beaches?"],
    ["\xCEn ce \u021Bar\u0103 a fost inventat jocul de \u0219ah, \xEEn forma lui veche?", "In which country was chess invented, in its early form?"],
    ["Matematicienii c\u0103rei \u021B\u0103ri au folosit primii cifra zero ca num\u0103r?", "The mathematicians of which country first used zero as a number?"],
    ["Din ce \u021Bar\u0103 era Rabindranath Tagore, primul scriitor din Asia care a primit Premiul Nobel?", "Which country was Rabindranath Tagore, the first Asian writer to win the Nobel Prize, from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Hawa Mahal, \u201EPalatul V\xE2nturilor\u201D din Jaipur?", "In which country is the Hawa Mahal, the \u201CPalace of the Winds\u201D in Jaipur?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 turnul Qutub Minar, din Delhi?", "In which country is the Qutub Minar tower, in Delhi?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 templul Meenakshi, cu turnurile acoperite de statui colorate?", "In which country is the Meenakshi temple, with towers covered in colourful statues?"],
    ["Din ce \u021Bar\u0103 este actorul Shah Rukh Khan, \u201ERegele Bollywoodului\u201D?", "Which country is the actor Shah Rukh Khan, \u201Cthe King of Bollywood\u201D, from?"],
    ["Din ce \u021Bar\u0103 provine ceaiul Darjeeling?", "Which country does Darjeeling tea come from?"],
    ["\xCEn ce \u021Bar\u0103 e s\u0103rb\u0103torit cel mai mult Holi, festivalul \xEEn care oamenii se stropesc cu pudre colorate?", "In which country is Holi, the festival where people throw coloured powder, most widely celebrated?"],
    ["Din ce \u021Bar\u0103 este juc\u0103torul de cricket Virat Kohli?", "Which country is the cricketer Virat Kohli from?"],
    ["Din ce \u021Bar\u0103 era Ravi Shankar, maestrul instrumentului sitar?", "Which country was Ravi Shankar, the master of the sitar, from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 pe\u0219terile Ajanta, cu picturi budiste vechi de 2.000 de ani?", "In which country are the Ajanta caves, with 2,000-year-old Buddhist paintings?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 rupia, cu chipul lui Mahatma Gandhi pe toate bancnotele?", "Which country\u2019s currency is the rupee, with Mahatma Gandhi on every banknote?"]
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
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Marele Bazar din Istanbul?", "In which country is the Grand Bazaar in Istanbul?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Muntele Ararat, unde ar fi ajuns Arca lui Noe?", "In which country is Mount Ararat, where Noah\u2019s Ark is said to have landed?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Palatul Topkap\u0131, al sultanilor?", "In which country is the Topkap\u0131 Palace of the sultans?"],
    ["Din ce \u021Bar\u0103 provine rahatul (lokum)?", "Which country does lokum, the jelly sweet dusted with sugar, come from?"],
    ["Nastratin Hogea, personajul glumelor, este din ce \u021Bar\u0103?", "Nasreddin Hodja, the character of many jokes, is from which country?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Turnul Galata, din Istanbul?", "In which country is the Galata Tower, in Istanbul?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 sta\u021Biunea Antalya, la Marea Mediteran\u0103?", "In which country is the resort of Antalya, on the Mediterranean?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Muntele Nemrut, cu capetele uria\u0219e de piatr\u0103 de pe v\xE2rf?", "In which country is Mount Nemrut, with the giant stone heads on its summit?"],
    ["Din ce \u021Bar\u0103 este scriitorul Orhan Pamuk, laureat al Premiului Nobel?", "Which country is the writer Orhan Pamuk, Nobel Prize laureate, from?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 lira \u0219i se \xEEntinde pe dou\u0103 continente, Europa \u0219i Asia?", "Which country has the lira as its currency and spans two continents, Europe and Asia?"]
  ],
  KR: [
    ["Din ce \u021Bar\u0103 este forma\u021Bia K-pop BTS?", "Which country is the K-pop band BTS from?"],
    ["Din ce \u021Bar\u0103 sunt firmele Samsung, Hyundai \u0219i LG?", "Which country are Samsung, Hyundai and LG from?"],
    ["Din ce \u021Bar\u0103 este serialul \u201ESquid Game\u201D?", "Which country is the series \u201CSquid Game\u201D from?"],
    ["Din ce \u021Bar\u0103 este c\xE2nt\u0103re\u021Bul PSY, cu piesa \u201EGangnam Style\u201D?", "Which country is the singer PSY, of \u201CGangnam Style\u201D, from?"],
    ["Din ce \u021Bar\u0103 provine taekwondo?", "Which country does taekwondo come from?"],
    ["Din ce \u021Bar\u0103 este fotbalistul Son Heung-min?", "Which country is the footballer Son Heung-min from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Palatul Gyeongbokgung, la Seul?", "In which country is Gyeongbokgung Palace, in Seoul?"],
    ["Ce \u021Bar\u0103 a g\u0103zduit Jocurile Olimpice de iarn\u0103 din 2018, la Pyeongchang?", "Which country hosted the 2018 Winter Olympics, in Pyeongchang?"],
    ["Din ce \u021Bar\u0103 face parte insula vulcanic\u0103 Jeju?", "Which country does the volcanic island of Jeju belong to?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 turnul N Seoul Tower?", "In which country is the N Seoul Tower?"],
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
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 statuia uria\u0219\u0103 din o\u021Bel a lui Ginghis Han c\u0103lare?", "In which country is the giant steel statue of Genghis Khan on horseback?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 tugrikul?", "Which country\u2019s currency is the t\xF6gr\xF6g (tugrik)?"]
  ],
  TH: [
    ["Ce \u021Bar\u0103 se numea \xEEn trecut Siam?", "Which country used to be called Siam?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Marele Palat Regal \u0219i Templul Buddha de Smarald, la Bangkok?", "In which country are the Grand Palace and the Temple of the Emerald Buddha, in Bangkok?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 insula Phuket?", "In which country is the island of Phuket?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Insulele Phi Phi?", "In which country are the Phi Phi Islands?"],
    ["Care e singura \u021Bar\u0103 din Asia de Sud-Est care n-a fost niciodat\u0103 colonie european\u0103?", "Which is the only country in Southeast Asia that was never a European colony?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 templul Wat Arun, pe malul r\xE2ului?", "In which country is Wat Arun, the riverside temple?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul Chiang Mai, cu sute de temple?", "In which country is the city of Chiang Mai, with its hundreds of temples?"],
    ["Din ce \u021Bar\u0103 provine supa iute tom yum?", "Which country does the spicy tom yum soup come from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 \u201EInsula James Bond\u201D, o st\xE2nc\u0103 ascu\u021Bit\u0103 ie\u0219it\u0103 din mare?", "In which country is \u201CJames Bond Island\u201D, a sharp rock rising from the sea?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 bahtul?", "Which country\u2019s currency is the baht?"]
  ],
  VN: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Golful Ha Long?", "In which country is Ha Long Bay?"],
    ["Din ce \u021Bar\u0103 provine supa pho?", "Which country does pho soup come from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 tunelurile Cu Chi?", "In which country are the Cu Chi tunnels?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul vechi Hoi An, cu lampioanele lui?", "In which country is the old town of Hoi An, with its lanterns?"],
    ["Ho Chi Minh a fost liderul c\u0103rei \u021B\u0103ri?", "Ho Chi Minh was the leader of which country?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Podul de Aur, \u021Binut de dou\u0103 m\xE2ini uria\u0219e de piatr\u0103?", "In which country is the Golden Bridge, held up by two giant stone hands?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 terasele de orez de la Sapa?", "In which country are the rice terraces of Sapa?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 dongul?", "Which country\u2019s currency is the dong?"]
  ],
  KH: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 templul Angkor Wat?", "In which country is the Angkor Wat temple?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 templul Bayon, cu fe\u021Bele uria\u0219e sculptate \xEEn piatr\u0103?", "In which country is the Bayon temple, with giant faces carved in stone?"],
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
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 templul hindus Prambanan?", "In which country is the Hindu temple of Prambanan?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 insulele Raja Ampat, cu cei mai boga\u021Bi corali din lume?", "In which country are the Raja Ampat islands, with the richest coral reefs in the world?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 templul Tanah Lot, pe o st\xE2nc\u0103 \xEEn mare?", "In which country is the Tanah Lot temple, on a rock in the sea?"]
  ],
  MY: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Turnurile Petronas?", "In which country are the Petronas Towers?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Pe\u0219terile Batu, cu statuia aurie uria\u0219\u0103 de la intrare?", "In which country are the Batu Caves, with the giant golden statue at the entrance?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 insula Langkawi?", "In which country is the island of Langkawi?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul istoric Malacca?", "In which country is the historic city of Malacca?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Muntele Kinabalu?", "In which country is Mount Kinabalu?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 ringgitul?", "Which country\u2019s currency is the ringgit?"]
  ],
  PH: [
    ["Din ce \u021Bar\u0103 este boxerul Manny Pacquiao?", "Which country is the boxer Manny Pacquiao from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Dealurile de Ciocolat\u0103, de pe insula Bohol?", "In which country are the Chocolate Hills, on the island of Bohol?"],
    ["\xCEn ce \u021Bar\u0103 a murit navigatorul Magellan, \xEEn 1521?", "In which country did the navigator Magellan die, in 1521?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 terasele de orez de la Banaue?", "In which country are the Banaue rice terraces?"],
    ["\xCEn ce \u021Bar\u0103 circul\u0103 jeepney, autobuzele colorate f\u0103cute din jeepuri vechi?", "In which country do jeepneys, the colourful buses made from old jeeps, run?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 vulcanul Mayon, cu forma lui perfect\u0103 de con?", "In which country is Mayon Volcano, with its perfect cone shape?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 insula Boracay, cu plaja alb\u0103?", "In which country is the island of Boracay, with its white beach?"]
  ],
  AE: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Burj Khalifa, cea mai \xEEnalt\u0103 cl\u0103dire din lume?", "In which country is the Burj Khalifa, the tallest building in the world?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 insula artificial\u0103 Palm Jumeirah, \xEEn form\u0103 de palmier?", "In which country is Palm Jumeirah, the artificial island shaped like a palm tree?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 hotelul Burj Al Arab, \xEEn form\u0103 de vel\u0103?", "In which country is the Burj Al Arab hotel, shaped like a sail?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Marea Moschee Sheikh Zayed?", "In which country is the Sheikh Zayed Grand Mosque?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 muzeul Luvru Abu Dhabi?", "In which country is the Louvre Abu Dhabi museum?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul Dubai?", "In which country is the city of Dubai?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Dubai Frame, o ram\u0103 de tablou uria\u0219\u0103, aurie?", "In which country is the Dubai Frame, a giant golden picture frame?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 parcul de distrac\u021Bii Ferrari World, pe insula Yas?", "In which country is the Ferrari World theme park, on Yas Island?"]
  ],
  SA: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Mecca?", "In which country is Mecca?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Kaaba, cel mai sf\xE2nt loc al islamului?", "In which country is the Kaaba, the holiest site in Islam?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul Medina, unde e \xEEnmorm\xE2ntat profetul Mahomed?", "In which country is Medina, where the Prophet Muhammad is buried?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Hegra (Madain Salih), cu mormintele s\u0103pate \xEEn st\xE2nc\u0103?", "In which country is Hegra (Madain Salih), with its rock-cut tombs?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Maraya, cea mai mare cl\u0103dire acoperit\u0103 cu oglinzi din lume, la AlUla?", "In which country is Maraya, the world\u2019s largest mirror-covered building, in AlUla?"]
  ],
  JO: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul antic Petra, s\u0103pat \xEEn st\xE2nc\u0103?", "In which country is Petra, the ancient city carved into rock?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 de\u0219ertul Wadi Rum, unde s-au filmat scene de pe Marte?", "In which country is the Wadi Rum desert, where scenes set on Mars were filmed?"]
  ],
  IL: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul Tel Aviv?", "In which country is the city of Tel Aviv?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 fort\u0103rea\u021Ba Masada, pe v\xE2rful unei st\xE2nci din de\u0219ert?", "In which country is the Masada fortress, on top of a desert rock?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Gr\u0103dinile Bah\xE1\u2019\xED, \xEEn terase, din Haifa?", "In which country are the terraced Bah\xE1\u2019\xED Gardens, in Haifa?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 shekelul?", "Which country\u2019s currency is the shekel?"]
  ],
  IR: [
    ["Ce \u021Bar\u0103 se numea \xEEn trecut Persia?", "Which country used to be called Persia?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ruinele ora\u0219ului Persepolis?", "In which country are the ruins of Persepolis?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul Isfahan, cu marea lui pia\u021B\u0103 \u0219i moscheile albastre?", "In which country is Isfahan, with its great square and blue mosques?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Turnul Azadi, din Teheran?", "In which country is the Azadi Tower, in Tehran?"]
  ],
  IQ: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ruinele Babilonului?", "In which country are the ruins of Babylon?"],
    ["\xCEn ce \u021Bar\u0103 se aflau Gr\u0103dinile Suspendate ale Babilonului, una dintre cele 7 minuni ale lumii antice?", "In which country were the Hanging Gardens of Babylon, one of the 7 wonders of the ancient world?"],
    ["\xCEntre r\xE2urile Tigru \u0219i Eufrat se afla Mesopotamia. \xCEn ce \u021Bar\u0103 e azi cea mai mare parte a ei?", "Mesopotamia lay between the Tigris and Euphrates rivers. In which country is most of it today?"]
  ],
  LK: [
    ["Ce \u021Bar\u0103, faimoas\u0103 pentru ceai, se numea \xEEn trecut Ceylon?", "Which country, famous for its tea, used to be called Ceylon?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Sigiriya, fort\u0103rea\u021Ba de pe v\xE2rful unei st\xE2nci uria\u0219e?", "In which country is Sigiriya, the fortress on top of a giant rock?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Templul Dintelui lui Buddha, din Kandy?", "In which country is the Temple of the Tooth of the Buddha, in Kandy?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 podul feroviar cu nou\u0103 arcade de la Ella?", "In which country is the Nine Arch railway bridge at Ella?"]
  ],
  QA: [
    ["Ce \u021Bar\u0103 a g\u0103zduit Campionatul Mondial de fotbal din 2022?", "Which country hosted the 2022 FIFA World Cup?"],
    ["Din ce \u021Bar\u0103 este televiziunea de \u0219tiri Al Jazeera?", "Which country is the Al Jazeera news channel from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Muzeul de Art\u0103 Islamic\u0103 din Doha?", "In which country is the Museum of Islamic Art in Doha?"]
  ],
  KZ: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 cosmodromul Baikonur, de unde a zburat Iuri Gagarin?", "In which country is the Baikonur Cosmodrome, where Yuri Gagarin launched from?"],
    ["Care e cea mai mare \u021Bar\u0103 din lume f\u0103r\u0103 ie\u0219ire la ocean?", "Which is the largest landlocked country in the world?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 turnul Baiterek, cu o sfer\u0103 aurie \xEEn v\xE2rf, din Astana?", "In which country is the Baiterek tower, with a golden sphere on top, in Astana?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 tenge?", "Which country\u2019s currency is the tenge?"]
  ],
  UZ: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul Samarkand, de pe Drumul M\u0103t\u0103sii?", "In which country is Samarkand, the Silk Road city?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 pia\u021Ba Registan, cu cele trei \u0219coli cu mozaicuri albastre?", "In which country is Registan Square, with its three blue-tiled schools?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul vechi Buhara?", "In which country is the old city of Bukhara?"]
  ],
  LB: [
    ["Ce \u021Bar\u0103 are un cedru pe drapel?", "Which country has a cedar tree on its flag?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul antic Byblos, unul dintre cele mai vechi din lume?", "In which country is the ancient city of Byblos, one of the oldest in the world?"]
  ],
  TW: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 zg\xE2rie-norul Taipei 101?", "In which country is the Taipei 101 skyscraper?"],
    ["\xCEn ce \u021Bar\u0103 a fost inventat ceaiul cu perle de tapioca (bubble tea)?", "In which country was bubble tea invented?"],
    ["Ce insul\u0103-\u021Bar\u0103 era numit\u0103 de navigatorii portughezi \u201EFormosa\u201D?", "Which island country did Portuguese sailors call \u201CFormosa\u201D?"]
  ],
  NP: [
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut Buddha?", "In which country was Buddha born?"],
    ["Ce \u021Bar\u0103 are singurul drapel care nu e dreptunghiular?", "Which country has the only national flag that is not rectangular?"],
    ["Din ce \u021Bar\u0103 provin solda\u021Bii gurkha?", "Which country do the Gurkha soldiers come from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 muntele Annapurna?", "In which country is Mount Annapurna?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 stupa Boudhanath, cu ochii lui Buddha picta\u021Bi pe ea?", "In which country is the Boudhanath stupa, with the Buddha\u2019s eyes painted on it?"]
  ],
  BT: [
    ["Ce \u021Bar\u0103 mic\u0103 din Himalaya m\u0103soar\u0103 \u201EFericirea Na\u021Bional\u0103 Brut\u0103\u201D \xEEn loc de bog\u0103\u021Bie?", "Which small Himalayan country measures \u201CGross National Happiness\u201D instead of wealth?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 m\u0103n\u0103stirea Cuibul Tigrului, ag\u0103\u021Bat\u0103 de o st\xE2nc\u0103?", "In which country is the Tiger\u2019s Nest monastery, clinging to a cliff?"]
  ],
  PK: [
    ["Din ce \u021Bar\u0103 este Malala Yousafzai, cea mai t\xE2n\u0103r\u0103 laureat\u0103 a Premiului Nobel?", "Which country is Malala Yousafzai, the youngest Nobel Prize laureate, from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Moscheea Badshahi, din Lahore?", "In which country is the Badshahi Mosque, in Lahore?"]
  ],
  BD: [
    ["Din ce \u021Bar\u0103 este Muhammad Yunus, laureatul Nobel care a inventat microcreditele pentru s\u0103raci?", "Which country is Muhammad Yunus, the Nobel laureate who pioneered microloans for the poor, from?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 taka?", "Which country\u2019s currency is the taka?"]
  ],
  AF: [
    ["\xCEn ce \u021Bar\u0103 se aflau statuile uria\u0219e ale lui Buddha de la Bamiyan, distruse \xEEn 2001?", "In which country were the giant Buddhas of Bamiyan, destroyed in 2001?"]
  ],
  GE: [
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut Stalin, \xEEn ora\u0219ul Gori?", "In which country was Stalin born, in the town of Gori?"],
    ["\xCEn ce \u021Bar\u0103 se face vin de 8.000 de ani, \xEEn vase de lut \xEEngropate, numite qvevri?", "In which country has wine been made for 8,000 years in buried clay jars called qvevri?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 lari?", "Which country\u2019s currency is the lari?"]
  ],
  AM: [
    ["Care \u021Bar\u0103 a fost prima din lume care a adoptat cre\u0219tinismul ca religie de stat, \xEEn anul 301?", "Which country was the first in the world to adopt Christianity as a state religion, in the year 301?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 dramul?", "Which country\u2019s currency is the dram?"]
  ],
  AZ: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Flame Towers, trei zg\xE2rie-nori \xEEn form\u0103 de fl\u0103c\u0103ri, la Baku?", "In which country are the Flame Towers, three flame-shaped skyscrapers in Baku?"]
  ],
  SY: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ruinele ora\u0219ului antic Palmira?", "In which country are the ruins of the ancient city of Palmyra?"]
  ],
  YE: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul Shibam, numit \u201EManhattanul de\u0219ertului\u201D?", "In which country is the city of Shibam, called \u201Cthe Manhattan of the desert\u201D?"],
    ["Cafeaua mocha \xEE\u0219i trage numele de la un port din ce \u021Bar\u0103?", "Mocha coffee is named after a port in which country?"]
  ],
  OM: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Marea Moschee a Sultanului Qaboos, la Muscat?", "In which country is the Sultan Qaboos Grand Mosque, in Muscat?"]
  ],
  MM: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Pagoda Shwedagon, acoperit\u0103 cu aur?", "In which country is the Shwedagon Pagoda, covered in gold?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul Bagan, cu peste 2.000 de temple vechi?", "In which country is Bagan, with over 2,000 ancient temples?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 kyatul?", "Which country\u2019s currency is the kyat?"]
  ],
  LA: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul Luang Prabang, cu templele \u0219i c\u0103lug\u0103rii lui?", "In which country is the town of Luang Prabang, with its temples and monks?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 kipul?", "Which country\u2019s currency is the kip?"]
  ],
  TM: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 \u201EPoarta Iadului\u201D, un crater de gaz care arde din 1971?", "In which country is the \u201CGate to Hell\u201D, a gas crater that has been burning since 1971?"]
  ],
  KG: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Lacul Iss\xEEk-Kul, \xEEnconjurat de mun\u021Bi?", "In which country is Lake Issyk-Kul, surrounded by mountains?"]
  ],
  AU: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Opera din Sydney?", "In which country is the Sydney Opera House?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 st\xE2nca uria\u0219\u0103 Uluru?", "In which country is the giant rock Uluru?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Marea Barier\u0103 de Corali?", "In which country is the Great Barrier Reef?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 podul Harbour Bridge din Sydney?", "In which country is the Sydney Harbour Bridge?"],
    ["\xCEn ce \u021Bar\u0103 tr\u0103iesc \xEEn s\u0103lb\u0103ticie koala?", "In which country do koalas live in the wild?"],
    ["Din ce \u021Bar\u0103 provine bumerangul?", "Which country does the boomerang come from?"],
    ["\xCEn ce \u021Bar\u0103 tr\u0103ie\u0219te ornitorincul, mamiferul cu cioc de ra\u021B\u0103 care face ou\u0103?", "In which country does the platypus, the duck-billed mammal that lays eggs, live?"],
    ["Din ce \u021Bar\u0103 este actorul Hugh Jackman?", "Which country is the actor Hugh Jackman from?"],
    ["Din ce \u021Bar\u0103 este forma\u021Bia rock AC/DC?", "Which country is the rock band AC/DC from?"],
    ["Din ce \u021Bar\u0103 face parte insula Tasmania?", "Which country does the island of Tasmania belong to?"],
    ["Ce \u021Bar\u0103 a g\u0103zduit Jocurile Olimpice din 2000, la Sydney?", "Which country hosted the 2000 Olympics, in Sydney?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 insula de nisip K\u2019gari (Fraser)?", "In which country is the sand island of K\u2019gari (Fraser Island)?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 st\xE2ncile \u201ECei Doisprezece Apostoli\u201D, de pe Great Ocean Road?", "In which country are the \u201CTwelve Apostles\u201D rocks, on the Great Ocean Road?"],
    ["Din ce \u021Bar\u0103 este c\xE2nt\u0103rea\u021Ba Kylie Minogue?", "Which country is the singer Kylie Minogue from?"],
    ["Din ce \u021Bar\u0103 este Cathy Freeman, campioana olimpic\u0103 de la Sydney 2000?", "Which country is Cathy Freeman, Olympic champion at Sydney 2000, from?"],
    ["Din ce \u021Bar\u0103 provine pasta tartinabil\u0103 Vegemite?", "Which country does Vegemite spread come from?"],
    ["\xCEn ce \u021Bar\u0103 tr\u0103ie\u0219te c\xE2inele s\u0103lbatic dingo?", "In which country does the wild dog called the dingo live?"]
  ],
  NZ: [
    ["\xCEn ce \u021Bar\u0103 au fost filmate filmele \u201ESt\u0103p\xE2nul Inelelor\u201D?", "In which country were \u201CThe Lord of the Rings\u201D films shot?"],
    ["Pas\u0103rea kiwi este simbolul c\u0103rei \u021B\u0103ri?", "The kiwi bird is the symbol of which country?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 satul hobbi\u021Bilor, Hobbiton, din filme?", "In which country is Hobbiton, the hobbit village from the films?"],
    ["Din ce \u021Bar\u0103 este echipa de rugby All Blacks, care danseaz\u0103 haka?", "Which country are the All Blacks, the rugby team that performs the haka, from?"],
    ["Din ce \u021Bar\u0103 era Edmund Hillary, unul dintre primii doi oameni care au urcat pe Everest?", "Which country was Edmund Hillary, one of the first two people to climb Everest, from?"],
    ["Care a fost prima \u021Bar\u0103 din lume \xEEn care femeile au putut vota, \xEEn 1893?", "Which was the first country in the world where women could vote, in 1893?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 fiordul Milford Sound?", "In which country is Milford Sound?"],
    ["\xCEn ce \u021Bar\u0103 a ap\u0103rut primul centru comercial de bungee jumping, la Queenstown?", "In which country did the first commercial bungee jumping site open, in Queenstown?"],
    ["Maorii sunt poporul b\u0103\u0219tina\u0219 al c\u0103rei \u021B\u0103ri?", "The M\u0101ori are the native people of which country?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Rotorua, ora\u0219ul cu gheizere \u0219i noroaie fierbin\u021Bi?", "In which country is Rotorua, the town of geysers and hot mud pools?"],
    ["Din ce \u021Bar\u0103 este c\xE2nt\u0103rea\u021Ba Lorde?", "Which country is the singer Lorde from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Aoraki (Muntele Cook)?", "In which country is Aoraki (Mount Cook)?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 traseul vulcanic Tongariro Alpine Crossing?", "In which country is the volcanic Tongariro Alpine Crossing trail?"]
  ],
  PG: [
    ["\xCEn ce \u021Bar\u0103 se vorbesc cele mai multe limbi din lume, peste 800?", "In which country are the most languages in the world spoken, over 800?"],
    ["Ce \u021Bar\u0103 are pe drapel o pas\u0103re a paradisului?", "Which country has a bird of paradise on its flag?"]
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
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 piramidele de la Giza?", "In which country are the Pyramids of Giza?"],
    ["Faraonul Tutankhamon a domnit \xEEn ce \u021Bar\u0103?", "In which country did the pharaoh Tutankhamun rule?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Marele Sfinx?", "In which country is the Great Sphinx?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Canalul Suez?", "In which country is the Suez Canal?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 templele de la Abu Simbel?", "In which country are the temples of Abu Simbel?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Valea Regilor, cu mormintele faraonilor?", "In which country is the Valley of the Kings, with the pharaohs\u2019 tombs?"],
    ["Cleopatra a fost regina c\u0103rei \u021B\u0103ri?", "Cleopatra was queen of which country?"],
    ["Din ce \u021Bar\u0103 este fotbalistul Mohamed Salah?", "Which country is the footballer Mohamed Salah from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 templul Karnak, la Luxor?", "In which country is the Karnak temple, in Luxor?"],
    ["\xCEn ce \u021Bar\u0103 se afla Biblioteca din Alexandria, cea mai faimoas\u0103 bibliotec\u0103 a Antichit\u0103\u021Bii?", "In which country was the Library of Alexandria, the most famous library of antiquity?"],
    ["\xCEn ce \u021Bar\u0103 se afla Farul din Alexandria, una dintre cele 7 minuni ale lumii antice?", "In which country was the Lighthouse of Alexandria, one of the 7 wonders of the ancient world?"],
    ["Hieroglifele erau scrierea c\u0103rei \u021B\u0103ri antice?", "Hieroglyphs were the writing of which ancient country?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Muntele Sinai, unde Moise ar fi primit cele Zece Porunci?", "In which country is Mount Sinai, where Moses is said to have received the Ten Commandments?"],
    ["Ramses al II-lea a fost faraonul c\u0103rei \u021B\u0103ri?", "Ramesses II was pharaoh of which country?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 piramida \xEEn trepte a lui Djoser, de la Saqqara?", "In which country is the Step Pyramid of Djoser, at Saqqara?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 sta\u021Biunile Hurghada \u0219i Sharm el-Sheikh, la Marea Ro\u0219ie?", "In which country are the resorts of Hurghada and Sharm el-Sheikh, on the Red Sea?"],
    ["Zei\u021Ba-pisic\u0103 Bastet era venerat\u0103 \xEEn ce \u021Bar\u0103 antic\u0103?", "In which ancient country was the cat goddess Bastet worshipped?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 muzeul din Cairo cu comorile lui Tutankhamon?", "In which country is the Cairo museum with Tutankhamun\u2019s treasures?"]
  ],
  ZA: [
    ["Nelson Mandela a fost pre\u0219edintele c\u0103rei \u021B\u0103ri?", "Nelson Mandela was president of which country?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Capul Bunei Speran\u021Be?", "In which country is the Cape of Good Hope?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Muntele Mas\u0103, deasupra ora\u0219ului Cape Town?", "In which country is Table Mountain, above Cape Town?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Parcul Na\u021Bional Kruger?", "In which country is Kruger National Park?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 insula Robben, unde a fost \xEEnchis Nelson Mandela?", "In which country is Robben Island, where Nelson Mandela was imprisoned?"],
    ["Ce \u021Bar\u0103 a g\u0103zduit Campionatul Mondial de fotbal din 2010, primul din Africa?", "Which country hosted the 2010 FIFA World Cup, the first in Africa?"],
    ["Din ce \u021Bar\u0103 era arhiepiscopul Desmond Tutu, laureat al Premiului Nobel pentru Pace?", "Which country was Archbishop Desmond Tutu, Nobel Peace Prize laureate, from?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut Elon Musk?", "In which country was Elon Musk born?"],
    ["Din ce \u021Bar\u0103 este actri\u021Ba Charlize Theron?", "Which country is the actress Charlize Theron from?"],
    ["\xCEn ce \u021Bar\u0103 a existat apartheidul, separarea oamenilor dup\u0103 culoarea pielii, p\xE2n\u0103 \xEEn 1994?", "In which country did apartheid, the separation of people by skin colour, exist until 1994?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 cartierul Soweto, unde au locuit Nelson Mandela \u0219i Desmond Tutu?", "In which country is the Soweto township, where Nelson Mandela and Desmond Tutu lived?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 traseul turistic Garden Route?", "In which country is the Garden Route scenic drive?"],
    ["\xCEn ce \u021Bar\u0103 tr\u0103iesc pinguinii de pe plaja Boulders?", "In which country do the penguins of Boulders Beach live?"],
    ["Ce \u021Bar\u0103 are trei capitale: Pretoria, Cape Town \u0219i Bloemfontein?", "Which country has three capitals: Pretoria, Cape Town and Bloemfontein?"],
    ["Din ce \u021Bar\u0103 este comediantul Trevor Noah?", "Which country is the comedian Trevor Noah from?"],
    ["Ce \u021Bar\u0103 a c\xE2\u0219tigat Cupa Mondial\u0103 de rugby din 1995, cu Nelson Mandela \xEEn tribun\u0103?", "Which country won the 1995 Rugby World Cup, with Nelson Mandela in the stands?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 randul?", "Which country\u2019s currency is the rand?"]
  ],
  KE: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 rezerva\u021Bia Masai Mara, faimoas\u0103 pentru safari?", "In which country is the Maasai Mara reserve, famous for safaris?"],
    ["Din ce \u021Bar\u0103 este maratonistul Eliud Kipchoge, primul om care a alergat un maraton sub dou\u0103 ore?", "Which country is the marathoner Eliud Kipchoge, the first person to run a marathon in under two hours, from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Lacul Nakuru, cu mii de flamingi roz?", "In which country is Lake Nakuru, with its thousands of pink flamingos?"],
    ["Tat\u0103l lui Barack Obama era din ce \u021Bar\u0103?", "Which country was Barack Obama\u2019s father from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul-port Mombasa?", "In which country is the port city of Mombasa?"],
    ["Din ce \u021Bar\u0103 este alerg\u0103torul David Rudisha, recordman mondial la 800 de metri?", "Which country is the runner David Rudisha, 800-metre world record holder, from?"]
  ],
  TZ: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Muntele Kilimanjaro, cel mai \xEEnalt din Africa?", "In which country is Mount Kilimanjaro, the highest in Africa?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Parcul Na\u021Bional Serengeti?", "In which country is Serengeti National Park?"],
    ["Din ce \u021Bar\u0103 face parte insula Zanzibar?", "Which country does the island of Zanzibar belong to?"],
    ["Freddie Mercury, solistul forma\u021Biei Queen, s-a n\u0103scut \xEEn Zanzibar. Din ce \u021Bar\u0103 face parte azi?", "Freddie Mercury, lead singer of Queen, was born in Zanzibar. Which country is it part of today?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 craterul Ngorongoro, plin de animale s\u0103lbatice?", "In which country is the Ngorongoro Crater, full of wild animals?"]
  ],
  MA: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ele Marrakech \u0219i Casablanca?", "In which country are the cities of Marrakesh and Casablanca?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Moscheea Hassan al II-lea, construit\u0103 par\u021Bial deasupra oceanului?", "In which country is the Hassan II Mosque, built partly over the ocean?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Chefchaouen, ora\u0219ul cu toate casele vopsite \xEEn albastru?", "In which country is Chefchaouen, the town with all its houses painted blue?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul Fes, cu t\u0103b\u0103c\u0103riile lui colorate?", "In which country is the city of Fes, with its colourful tanneries?"],
    ["Care a fost prima echip\u0103 din Africa care a ajuns \xEEn semifinalele Campionatului Mondial de fotbal, \xEEn 2022?", "Which was the first African team to reach the semi-finals of the FIFA World Cup, in 2022?"],
    ["Din ce \u021Bar\u0103 este fotbalistul Achraf Hakimi?", "Which country is the footballer Achraf Hakimi from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 dunele Merzouga, din de\u0219ertul Sahara?", "In which country are the Merzouga dunes, in the Sahara Desert?"],
    ["Din ce \u021Bar\u0103 provine uleiul de argan?", "Which country does argan oil come from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 pia\u021Ba Jemaa el-Fna, cu povestitori \u0219i \xEEmbl\xE2nzitori de \u0219erpi?", "In which country is Jemaa el-Fna square, with its storytellers and snake charmers?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 satul fortificat de lut A\xEFt Benhaddou, folosit \xEEn multe filme?", "In which country is A\xEFt Benhaddou, the fortified mud-brick village used in many films?"]
  ],
  TN: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ruinele Cartaginei?", "In which country are the ruins of Carthage?"],
    ["\xCEn ce \u021Bar\u0103 au fost filmate scenele de pe planeta Tatooine din \u201ER\u0103zboiul stelelor\u201D?", "In which country were the planet Tatooine scenes from \u201CStar Wars\u201D filmed?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 amfiteatrul roman El Djem?", "In which country is the Roman amphitheatre of El Djem?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 satul alb-albastru Sidi Bou Said?", "In which country is the blue-and-white village of Sidi Bou Said?"],
    ["Din ce \u021Bar\u0103 face parte insula Djerba?", "Which country does the island of Djerba belong to?"]
  ],
  DZ: [
    ["Care e cea mai mare \u021Bar\u0103 din Africa ca suprafa\u021B\u0103?", "Which is the largest country in Africa by area?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ruinele ora\u0219ului roman Timgad?", "In which country are the ruins of the Roman city of Timgad?"]
  ],
  NG: [
    ["Care e cea mai populat\u0103 \u021Bar\u0103 din Africa?", "Which is the most populous country in Africa?"],
    ["\xCEn ce \u021Bar\u0103 se fac filmele de la \u201ENollywood\u201D?", "In which country are \u201CNollywood\u201D films made?"],
    ["Din ce \u021Bar\u0103 era scriitorul Chinua Achebe?", "Which country was the writer Chinua Achebe from?"],
    ["Din ce \u021Bar\u0103 este fotbalistul Jay-Jay Okocha?", "Which country is the footballer Jay-Jay Okocha from?"],
    ["Din ce \u021Bar\u0103 este c\xE2nt\u0103re\u021Bul Burna Boy?", "Which country is the singer Burna Boy from?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 naira?", "Which country\u2019s currency is the naira?"]
  ],
  ET: [
    ["\xCEn ce \u021Bar\u0103 \xEE\u0219i are originea cafeaua?", "In which country did coffee originate?"],
    ["Ce \u021Bar\u0103 se numea \xEEn trecut Abisinia?", "Which country used to be called Abyssinia?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 bisericile s\u0103pate \xEEn st\xE2nc\u0103 de la Lalibela?", "In which country are the rock-hewn churches of Lalibela?"],
    ["Din ce \u021Bar\u0103 era Abebe Bikila, campionul olimpic care a alergat maratonul descul\u021B?", "Which country was Abebe Bikila, the Olympic champion who ran the marathon barefoot, from?"],
    ["\xCEn ce \u021Bar\u0103 a fost g\u0103sit scheletul \u201ELucy\u201D, unul dintre cei mai vechi str\u0103mo\u0219i ai omului?", "In which country was \u201CLucy\u201D, one of the oldest human ancestors, found?"],
    ["Din ce \u021Bar\u0103 este alerg\u0103torul Haile Gebrselassie?", "Which country is the runner Haile Gebrselassie from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 obeliscurile vechi de la Aksum?", "In which country are the ancient obelisks of Aksum?"],
    ["Haile Selassie a fost \xEEmp\u0103ratul c\u0103rei \u021B\u0103ri?", "Haile Selassie was emperor of which country?"],
    ["Ce \u021Bar\u0103 folose\u0219te un calendar cu 13 luni?", "Which country uses a calendar with 13 months?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 birrul?", "Which country\u2019s currency is the birr?"]
  ],
  MG: [
    ["Pe ce insul\u0103-\u021Bar\u0103 tr\u0103iesc lemurii \xEEn s\u0103lb\u0103ticie?", "On which island country do lemurs live in the wild?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Aleea Baobabilor?", "In which country is the Avenue of the Baobabs?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Tsingy, \u201Ep\u0103durea de piatr\u0103\u201D cu v\xE2rfuri ascu\u021Bite?", "In which country is the Tsingy, the \u201Cstone forest\u201D of sharp pinnacles?"],
    ["Care \u021Bar\u0103 e cel mai mare produc\u0103tor de vanilie din lume?", "Which country is the world\u2019s largest producer of vanilla?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 ariary?", "Which country\u2019s currency is the ariary?"]
  ],
  GH: [
    ["Ce \u021Bar\u0103 african\u0103 se numea \xEEn trecut Coasta de Aur?", "Which African country used to be called the Gold Coast?"],
    ["Din ce \u021Bar\u0103 era Kofi Annan, fost secretar general al ONU?", "Which country was Kofi Annan, former UN Secretary-General, from?"],
    ["Din ce \u021Bar\u0103 este fotbalistul Michael Essien?", "Which country is the footballer Michael Essien from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Castelul Cape Coast, fost fort pentru comer\u021Bul cu sclavi?", "In which country is Cape Coast Castle, a former slave-trade fort?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 cedi?", "Which country\u2019s currency is the cedi?"]
  ],
  SN: [
    ["\xCEn capitala c\u0103rei \u021B\u0103ri, Dakar, se termina faimosul raliu Paris\u2013Dakar?", "In which country\u2019s capital, Dakar, did the famous Paris\u2013Dakar Rally end?"],
    ["Din ce \u021Bar\u0103 este fotbalistul Sadio Man\xE9?", "Which country is the footballer Sadio Man\xE9 from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 insula Gor\xE9e, fost loc de plecare al vapoarelor cu sclavi?", "In which country is Gor\xE9e Island, a former departure point for slave ships?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Lacul Roz (Retba), cu apa colorat\u0103 \xEEn roz?", "In which country is the Pink Lake (Retba), with its pink-coloured water?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Monumentul Rena\u0219terii Africane, o statuie mai \xEEnalt\u0103 dec\xE2t Statuia Libert\u0103\u021Bii?", "In which country is the African Renaissance Monument, a statue taller than the Statue of Liberty?"]
  ],
  CD: [
    ["Ce \u021Bar\u0103 se numea \xEEn trecut Zair?", "Which country used to be called Zaire?"],
    ["\xCEn ce \u021Bar\u0103 a avut loc meciul de box \u201ERumble in the Jungle\u201D dintre Muhammad Ali \u0219i George Foreman, \xEEn 1974?", "In which country did the \u201CRumble in the Jungle\u201D boxing match between Muhammad Ali and George Foreman take place, in 1974?"]
  ],
  LY: [
    ["Ce \u021Bar\u0103 a condus Muammar Gaddafi?", "Which country did Muammar Gaddafi rule?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ruinele ora\u0219ului roman Leptis Magna?", "In which country are the ruins of the Roman city of Leptis Magna?"]
  ],
  SD: [
    ["\xCEn ce \u021Bar\u0103 se unesc Nilul Alb \u0219i Nilul Albastru?", "In which country do the White Nile and the Blue Nile meet?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 piramidele de la Mero\xEB, mai numeroase dec\xE2t cele din Egipt?", "In which country are the pyramids of Mero\xEB, more numerous than those in Egypt?"]
  ],
  CM: [
    ["Din ce \u021Bar\u0103 este fotbalistul Samuel Eto\u2019o?", "Which country is the footballer Samuel Eto\u2019o from?"],
    ["Din ce \u021Bar\u0103 este Roger Milla, fotbalistul care dansa la col\u021Bul terenului dup\u0103 fiecare gol la Mondialul din 1990?", "Which country is Roger Milla, the footballer who danced by the corner flag after his goals at the 1990 World Cup, from?"]
  ],
  CI: [
    ["Din ce \u021Bar\u0103 este fotbalistul Didier Drogba?", "Which country is the footballer Didier Drogba from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 bazilica din Yamoussoukro, una dintre cele mai mari biserici din lume?", "In which country is the basilica of Yamoussoukro, one of the largest churches in the world?"]
  ],
  BW: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Delta Okavango?", "In which country is the Okavango Delta?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Parcul Na\u021Bional Chobe, cu zeci de mii de elefan\u021Bi?", "In which country is Chobe National Park, with its tens of thousands of elephants?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 pula?", "Which country\u2019s currency is the pula?"]
  ],
  ML: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul legendar Timbuktu?", "In which country is the legendary city of Timbuktu?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Marea Moschee din Djenn\xE9, cea mai mare cl\u0103dire din lut din lume?", "In which country is the Great Mosque of Djenn\xE9, the largest mud-brick building in the world?"],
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
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul Jinja, unde Nilul porne\u0219te din Lacul Victoria?", "In which country is Jinja, where the Nile leaves Lake Victoria?"]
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
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Hollywood?", "In which country is Hollywood?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Muntele Rushmore, cu fe\u021Bele a patru pre\u0219edin\u021Bi sculptate \xEEn st\xE2nc\u0103?", "In which country is Mount Rushmore, with four presidents\u2019 faces carved in rock?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 podul Golden Gate?", "In which country is the Golden Gate Bridge?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Casa Alb\u0103?", "In which country is the White House?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Marele Canion?", "In which country is the Grand Canyon?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 zg\xE2rie-norul Empire State Building?", "In which country is the Empire State Building?"],
    ["\xCEn ce \u021Bar\u0103 s-a deschis primul Disneyland, \xEEn 1955?", "In which country did the first Disneyland open, in 1955?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Parcul Na\u021Bional Yellowstone?", "In which country is Yellowstone National Park?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul cazinourilor, Las Vegas?", "In which country is Las Vegas, the casino city?"],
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
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 turnul Space Needle, din Seattle?", "In which country is the Space Needle tower, in Seattle?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Gateway Arch, arcul uria\u0219 de o\u021Bel din St. Louis?", "In which country is the Gateway Arch, the giant steel arch in St. Louis?"],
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
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Route 66, drumul legendar dintre Chicago \u0219i Los Angeles?", "In which country is Route 66, the legendary road between Chicago and Los Angeles?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Silicon Valley, \u201Evalea\u201D firmelor de tehnologie?", "In which country is Silicon Valley, home of the tech companies?"],
    ["George Washington a fost primul pre\u0219edinte al c\u0103rei \u021B\u0103ri?", "George Washington was the first president of which country?"],
    ["Pe bancnota de un dolar a c\u0103rei \u021B\u0103ri apare George Washington?", "On which country\u2019s one-dollar bill does George Washington appear?"]
  ],
  CA: [
    ["Ce \u021Bar\u0103 are o frunz\u0103 de ar\u021Bar pe drapel?", "Which country has a maple leaf on its flag?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Turnul CN din Toronto?", "In which country is the CN Tower in Toronto?"],
    ["Din ce \u021Bar\u0103 este c\xE2nt\u0103rea\u021Ba C\xE9line Dion?", "Which country is the singer C\xE9line Dion from?"],
    ["Din ce \u021Bar\u0103 este c\xE2nt\u0103re\u021Bul Justin Bieber?", "Which country is the singer Justin Bieber from?"],
    ["Din ce \u021Bar\u0103 este hocheistul Wayne Gretzky, \u201EMarele\u201D?", "Which country is the hockey player Wayne Gretzky, \u201CThe Great One\u201D, from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Lacul Louise, \xEEn Mun\u021Bii St\xE2nco\u0219i, l\xE2ng\u0103 Banff?", "In which country is Lake Louise, in the Rocky Mountains near Banff?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 hotelul-castel Ch\xE2teau Frontenac, din Qu\xE9bec?", "In which country is the castle-hotel Ch\xE2teau Frontenac, in Quebec?"],
    ["\xCEn ce \u021Bar\u0103 patruleaz\u0103 poli\u021Bi\u0219tii c\u0103lare \xEEn uniforme ro\u0219ii, numi\u021Bi \u201EMounties\u201D?", "In which country do the red-coated mounted police called \u201CMounties\u201D patrol?"],
    ["Din ce \u021Bar\u0103 provine siropul de ar\u021Bar?", "Which country does maple syrup come from?"],
    ["Din ce \u021Bar\u0103 este actorul Ryan Reynolds?", "Which country is the actor Ryan Reynolds from?"],
    ["Din ce \u021Bar\u0103 este c\xE2nt\u0103re\u021Bul Drake?", "Which country is the singer Drake from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul Vancouver?", "In which country is the city of Vancouver?"],
    ["Din ce \u021Bar\u0103 este Anne, feti\u021Ba ro\u0219cat\u0103 din cartea \u201EAnne of Green Gables\u201D?", "Which country is Anne, the red-haired girl from \u201CAnne of Green Gables\u201D, from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Churchill, \u201Ecapitala ur\u0219ilor polari\u201D?", "In which country is Churchill, \u201Cthe polar bear capital of the world\u201D?"],
    ["Din ce \u021Bar\u0103 provine m\xE2ncarea poutine, cartofi pr\u0103ji\u021Bi cu br\xE2nz\u0103 \u0219i sos?", "Which country does poutine, fries with cheese curds and gravy, come from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 provincia Qu\xE9bec, unde se vorbe\u0219te franceza?", "In which country is the province of Quebec, where French is spoken?"],
    ["Moneda de un dolar a c\u0103rei \u021B\u0103ri se nume\u0219te \u201Eloonie\u201D, dup\u0103 pas\u0103rea de pe ea?", "Which country\u2019s one-dollar coin is called the \u201Cloonie\u201D, after the bird on it?"]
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
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ruinele maya\u0219e de la Tulum, pe malul m\u0103rii?", "In which country are the Mayan ruins of Tulum, by the sea?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ruinele maya\u0219e de la Palenque?", "In which country are the Mayan ruins of Palenque?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 sta\u021Biunea Acapulco?", "In which country is the resort of Acapulco?"],
    ["Din ce \u021Bar\u0103 era pictorul Diego Rivera?", "Which country was the painter Diego Rivera from?"],
    ["Din ce \u021Bar\u0103 provine lupta \u201Elucha libre\u201D, cu lupt\u0103tori masca\u021Bi?", "Which country does \u201Clucha libre\u201D, wrestling with masked fighters, come from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 cenotele din Yucat\xE1n, pe\u0219teri cu ap\u0103 limpede?", "In which country are the cenotes of Yucat\xE1n, caves with clear water?"],
    ["Din ce \u021Bar\u0103 este regizorul Guillermo del Toro?", "Which country is the director Guillermo del Toro from?"]
  ],
  CU: [
    ["Ce \u021Bar\u0103 a condus Fidel Castro?", "Which country did Fidel Castro lead?"],
    ["\xCEn ce \u021Bar\u0103 circul\u0103 pe str\u0103zile din Havana ma\u0219ini americane vechi, din anii \u201950?", "In which country do 1950s American cars still drive the streets of Havana?"],
    ["Din ce \u021Bar\u0103 sunt cele mai faimoase trabucuri din lume?", "Which country are the world\u2019s most famous cigars from?"],
    ["\xCEn ce \u021Bar\u0103 a avut loc invazia e\u0219uat\u0103 din Golful Porcilor, \xEEn 1961?", "In which country did the failed Bay of Pigs invasion take place, in 1961?"],
    ["Din ce \u021Bar\u0103 era forma\u021Bia Buena Vista Social Club?", "Which country was the band Buena Vista Social Club from?"],
    ["\xCEn ce \u021Bar\u0103 a locuit scriitorul Ernest Hemingway, l\xE2ng\u0103 Havana?", "In which country did the writer Ernest Hemingway live, near Havana?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Malec\xF3n, faleza din Havana?", "In which country is the Malec\xF3n, the seafront in Havana?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 plaja Varadero?", "In which country is Varadero beach?"]
  ],
  JM: [
    ["Din ce \u021Bar\u0103 era muzicianul Bob Marley?", "Which country was the musician Bob Marley from?"],
    ["Din ce \u021Bar\u0103 este sprinterul Usain Bolt?", "Which country is the sprinter Usain Bolt from?"],
    ["Din ce \u021Bar\u0103 provine muzica reggae?", "Which country does reggae music come from?"],
    ["Ce \u021Bar\u0103 tropical\u0103 a avut o echip\u0103 de bob la Olimpiada de iarn\u0103 din 1988, cea din filmul \u201ECool Runnings\u201D?", "Which tropical country had a bobsleigh team at the 1988 Winter Olympics, the one from the film \u201CCool Runnings\u201D?"]
  ],
  PA: [
    ["Prin ce \u021Bar\u0103 trece canalul care leag\u0103 Oceanul Atlantic de Oceanul Pacific?", "Which country does the canal linking the Atlantic and Pacific Oceans cross?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 balboa, al\u0103turi de dolarul american?", "Which country\u2019s currency is the balboa, alongside the US dollar?"]
  ],
  HT: [
    ["Care \u021Bar\u0103 a devenit, \xEEn 1804, prima republic\u0103 condus\u0103 de fo\u0219ti sclavi?", "Which country became, in 1804, the first republic led by former slaves?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Citadela Laferri\xE8re, o fort\u0103rea\u021B\u0103 uria\u0219\u0103 pe v\xE2rful unui munte?", "In which country is the Citadelle Laferri\xE8re, a giant fortress on a mountaintop?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 gourde?", "Which country\u2019s currency is the gourde?"]
  ],
  DO: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 sta\u021Biunea Punta Cana?", "In which country is the Punta Cana resort?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Santo Domingo, cel mai vechi ora\u0219 fondat de europeni \xEEn Americi?", "In which country is Santo Domingo, the oldest city founded by Europeans in the Americas?"],
    ["Din ce \u021Bar\u0103 este c\xE2nt\u0103re\u021Bul Juan Luis Guerra, regele bachatei?", "Which country is the singer Juan Luis Guerra, king of bachata, from?"]
  ],
  CR: [
    ["Care \u021Bar\u0103 din America Central\u0103 nu mai are armat\u0103 din 1948?", "Which Central American country has had no army since 1948?"],
    ["\xCEn ce \u021Bar\u0103 \xEE\u0219i spun oamenii \u201EPura vida!\u201D ca salut?", "In which country do people say \u201CPura vida!\u201D as a greeting?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 col\xF3nul?", "Which country\u2019s currency is the col\xF3n?"]
  ],
  GT: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ruinele maya\u0219e de la Tikal?", "In which country are the Mayan ruins of Tikal?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Lacul Atitl\xE1n, \xEEnconjurat de vulcani?", "In which country is Lake Atitl\xE1n, surrounded by volcanoes?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 quetzalul, numit dup\u0103 o pas\u0103re?", "Which country\u2019s currency is the quetzal, named after a bird?"]
  ],
  BZ: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Marea Gaur\u0103 Albastr\u0103, o groap\u0103 uria\u0219\u0103 \xEEn mare?", "In which country is the Great Blue Hole, a giant sinkhole in the sea?"]
  ],
  BS: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 plaja cu porcii care \xEEnoat\u0103, \xEEn insulele Exuma?", "In which country is the beach with swimming pigs, in the Exuma islands?"]
  ],
  HN: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ruinele maya\u0219e de la Cop\xE1n?", "In which country are the Mayan ruins of Cop\xE1n?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 lempira?", "Which country\u2019s currency is the lempira?"]
  ],
  NI: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 insula Ometepe, format\u0103 din doi vulcani \xEEntr-un lac?", "In which country is Ometepe Island, formed by two volcanoes in a lake?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 c\xF3rdoba?", "Which country\u2019s currency is the c\xF3rdoba?"]
  ],
  SV: [
    ["Care e cea mai mic\u0103 \u021Bar\u0103 ca suprafa\u021B\u0103 din America Central\u0103 continental\u0103?", "Which is the smallest country by area in mainland Central America?"]
  ],
  BR: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 statuia lui Hristos M\xE2ntuitorul de la Rio?", "In which country is the Christ the Redeemer statue in Rio?"],
    ["Din ce \u021Bar\u0103 era fotbalistul Pel\xE9?", "Which country was the footballer Pel\xE9 from?"],
    ["\xCEn ce \u021Bar\u0103 are loc Carnavalul de la Rio?", "In which country is the Rio Carnival held?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 plaja Copacabana?", "In which country is Copacabana Beach?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 cea mai mare parte a p\u0103durii amazoniene?", "In which country is most of the Amazon rainforest?"],
    ["Din ce \u021Bar\u0103 este fotbalistul Neymar?", "Which country is the footballer Neymar from?"],
    ["Din ce \u021Bar\u0103 este fotbalistul Ronaldinho?", "Which country is the footballer Ronaldinho from?"],
    ["Din ce \u021Bar\u0103 provine dansul samba?", "Which country does the samba dance come from?"],
    ["Care e singura \u021Bar\u0103 din America de Sud unde se vorbe\u0219te portugheza?", "Which is the only country in South America where Portuguese is spoken?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 muntele C\u0103p\u0103\u021B\xE2na de Zah\u0103r, de la Rio?", "In which country is Sugarloaf Mountain, in Rio?"],
    ["Din ce \u021Bar\u0103 era pilotul de Formula 1 Ayrton Senna?", "Which country was the Formula 1 driver Ayrton Senna from?"],
    ["Care \u021Bar\u0103 e cel mai mare produc\u0103tor de cafea din lume?", "Which country is the world\u2019s largest coffee producer?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Catedrala din Bras\xEDlia, proiectat\u0103 de Oscar Niemeyer?", "In which country is the Cathedral of Bras\xEDlia, designed by Oscar Niemeyer?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 cartierul colorat Pelourinho, din Salvador da Bahia?", "In which country is the colourful Pelourinho district, in Salvador da Bahia?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Teatrul Amazonas, din ora\u0219ul Manaus, din mijlocul junglei?", "In which country is the Amazon Theatre, in Manaus, in the middle of the jungle?"],
    ["Din ce \u021Bar\u0103 este fotbalistul Kak\xE1?", "Which country is the footballer Kak\xE1 from?"],
    ["Din ce \u021Bar\u0103 este fotomodelul Gisele B\xFCndchen?", "Which country is the model Gisele B\xFCndchen from?"],
    ["Din ce \u021Bar\u0103 este scriitorul Paulo Coelho, autorul c\u0103r\u021Bii \u201EAlchimistul\u201D?", "Which country is the writer Paulo Coelho, author of \u201CThe Alchemist\u201D, from?"],
    ["Din ce \u021Bar\u0103 provine capoeira, un amestec de lupt\u0103 \u0219i dans?", "Which country does capoeira, a mix of martial art and dance, come from?"],
    ["Ce \u021Bar\u0103 a c\xE2\u0219tigat Campionatul Mondial de fotbal de cele mai multe ori, de cinci ori?", "Which country has won the FIFA World Cup the most times, five times?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Len\xE7\xF3is Maranhenses, dunele albe cu lacuri albastre \xEEntre ele?", "In which country are the Len\xE7\xF3is Maranhenses, white dunes with blue lagoons between them?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 realul?", "Which country\u2019s currency is the real?"]
  ],
  AR: [
    ["Din ce \u021Bar\u0103 este fotbalistul Lionel Messi?", "Which country is the footballer Lionel Messi from?"],
    ["Din ce \u021Bar\u0103 era fotbalistul Diego Maradona?", "Which country was the footballer Diego Maradona from?"],
    ["Din ce \u021Bar\u0103 era Papa Francisc?", "Which country was Pope Francis from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ghe\u021Barul Perito Moreno?", "In which country is the Perito Moreno Glacier?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut revolu\u021Bionarul Che Guevara?", "In which country was the revolutionary Che Guevara born?"],
    ["Eva Per\xF3n, \u201EEvita\u201D, a fost prima doamn\u0103 a c\u0103rei \u021B\u0103ri?", "Eva Per\xF3n, \u201CEvita\u201D, was first lady of which country?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Ushuaia, numit \u201Eora\u0219ul de la cap\u0103tul lumii\u201D?", "In which country is Ushuaia, called \u201Cthe city at the end of the world\u201D?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Obeliscul din Buenos Aires?", "In which country is the Obelisk of Buenos Aires?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 teatrul de oper\u0103 Col\xF3n, din Buenos Aires?", "In which country is the Teatro Col\xF3n opera house, in Buenos Aires?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 strada colorat\u0103 Caminito, din cartierul La Boca?", "In which country is the colourful Caminito street, in the La Boca district?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Aconcagua, cel mai \xEEnalt munte din America?", "In which country is Aconcagua, the highest mountain in the Americas?"],
    ["Din ce \u021Bar\u0103 era pilotul de Formula 1 Juan Manuel Fangio?", "Which country was the Formula 1 driver Juan Manuel Fangio from?"],
    ["Ce \u021Bar\u0103 a c\xE2\u0219tigat Campionatul Mondial de fotbal din 2022, cu Messi?", "Which country won the 2022 FIFA World Cup, with Messi?"],
    ["Din ce \u021Bar\u0103 este tenismena Gabriela Sabatini?", "Which country is the tennis player Gabriela Sabatini from?"]
  ],
  PE: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Machu Picchu?", "In which country is Machu Picchu?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Liniile Nazca, desene uria\u0219e \xEEn de\u0219ert?", "In which country are the Nazca Lines, giant drawings in the desert?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul Cusco, fosta capital\u0103 a inca\u0219ilor?", "In which country is Cusco, the former capital of the Incas?"],
    ["Din ce \u021Bar\u0103 vine ursule\u021Bul Paddington, potrivit pove\u0219tii?", "Which country does Paddington Bear come from, according to the story?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Muntele Curcubeu (Vinicunca), cu dungi colorate?", "In which country is Rainbow Mountain (Vinicunca), with its coloured stripes?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 oaza Huacachina, \xEEnconjurat\u0103 de dune?", "In which country is the Huacachina oasis, surrounded by dunes?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 zidurile inca\u0219e de la Sacsayhuam\xE1n?", "In which country are the Inca walls of Sacsayhuam\xE1n?"],
    ["Ce \u021Bar\u0103 are ca moned\u0103 solul?", "Which country\u2019s currency is the sol?"]
  ],
  CL: [
    ["Din ce \u021Bar\u0103 face parte Insula Pa\u0219telui, cu statuile Moai?", "Which country does Easter Island, with its Moai statues, belong to?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 de\u0219ertul Atacama, unul dintre cele mai uscate locuri de pe P\u0103m\xE2nt?", "In which country is the Atacama Desert, one of the driest places on Earth?"],
    ["Din ce \u021Bar\u0103 era poetul Pablo Neruda?", "Which country was the poet Pablo Neruda from?"],
    ["Care e cea mai lung\u0103 \u0219i \xEEngust\u0103 \u021Bar\u0103 din lume?", "Which is the longest and narrowest country in the world?"],
    ["Din ce \u021Bar\u0103 este fotbalistul Alexis S\xE1nchez?", "Which country is the footballer Alexis S\xE1nchez from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Parcul Na\u021Bional Torres del Paine?", "In which country is Torres del Paine National Park?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul-port colorat Valpara\xEDso?", "In which country is the colourful port city of Valpara\xEDso?"]
  ],
  CO: [
    ["Din ce \u021Bar\u0103 este c\xE2nt\u0103rea\u021Ba Shakira?", "Which country is the singer Shakira from?"],
    ["Din ce \u021Bar\u0103 era scriitorul Gabriel Garc\xEDa M\xE1rquez, autorul romanului \u201EUn veac de singur\u0103tate\u201D?", "Which country was the writer Gabriel Garc\xEDa M\xE1rquez, author of \u201COne Hundred Years of Solitude\u201D, from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul colonial Cartagena de Indias?", "In which country is the colonial city of Cartagena de Indias?"],
    ["Din ce \u021Bar\u0103 este fotbalistul James Rodr\xEDguez?", "Which country is the footballer James Rodr\xEDguez from?"],
    ["Juan Valdez, cu cat\xE2rul lui, e simbolul cafelei din ce \u021Bar\u0103?", "Juan Valdez, with his mule, is the symbol of coffee from which country?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Catedrala de Sare de la Zipaquir\xE1, construit\u0103 \xEEntr-o min\u0103?", "In which country is the Salt Cathedral of Zipaquir\xE1, built inside a mine?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Ca\xF1o Cristales, \u201Er\xE2ul curcubeu\u201D?", "In which country is Ca\xF1o Cristales, \u201Cthe river of five colours\u201D?"],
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
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 vulcanul Chimborazo?", "In which country is the Chimborazo volcano?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 monumentul Mitad del Mundo, \u201EMijlocul Lumii\u201D?", "In which country is the Mitad del Mundo monument, \u201Cthe Middle of the World\u201D?"]
  ],
  BO: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Salar de Uyuni, cel mai mare de\u0219ert de sare din lume?", "In which country is the Salar de Uyuni, the largest salt flat in the world?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 La Paz, cel mai \xEEnalt ora\u0219-capital\u0103 din lume?", "In which country is La Paz, the highest capital city in the world?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul Potos\xED, cu mina de argint a \u201EMuntelui Bogat\u201D?", "In which country is Potos\xED, with the silver mine of the \u201CRich Mountain\u201D?"]
  ],
  UY: [
    ["Ce \u021Bar\u0103 a g\u0103zduit \u0219i a c\xE2\u0219tigat primul Campionat Mondial de fotbal, \xEEn 1930?", "Which country hosted and won the first FIFA World Cup, in 1930?"],
    ["Din ce \u021Bar\u0103 este Luis Su\xE1rez, atacantul care a jucat la Liverpool \u0219i Barcelona?", "Which country is Luis Su\xE1rez, the striker who played for Liverpool and Barcelona, from?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 sta\u021Biunea Punta del Este, cu sculptura m\xE2inii ie\u0219ite din nisip?", "In which country is the resort of Punta del Este, with the sculpture of a hand rising from the sand?"]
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
  let total = 0, correct = 0, declaredSeconds = 0;
  for (let i = 0; i < answers.length; i++) {
    let a = answers[i];
    if (!a || typeof a != "object" || a.code !== game.codes[i] || typeof a.found != "boolean" || !Number.isInteger(a.wrong) || a.wrong < 0 || a.wrong > MAX_WRONG) return fail("R\u0103spuns invalid.");
    if (!a.found) continue;
    if (a.wrong >= MAX_WRONG) return fail("R\u0103spuns invalid.");
    let t = a.seconds;
    if (typeof t != "number" || !Number.isFinite(t) || t < MIN_ANSWER_SECONDS || t > MAX_ANSWER_SECONDS)
      return fail("R\u0103spuns invalid.");
    total += pointsFor(t, a.wrong), declaredSeconds += t, correct++;
  }
  if (total !== score) return fail("Scorul nu corespunde r\u0103spunsurilor.");
  let realSeconds = (nowMs - game.startedAt) / 1e3;
  if (realSeconds < answers.length * MIN_SECONDS_PER_QUESTION) return fail("Jocul a fost terminat prea repede.");
  if (declaredSeconds * CLOCK_TOLERANCE > realSeconds) return fail("Timpii r\u0103spunsurilor nu corespund sesiunii.");
  let board = boardKey(game.mode, game.region);
  return { ok: !0, entry: { name: n.name, score, correct, total: answers.length, region: game.region, board } };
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
var byScore = (a, b) => b.score - a.score || String(a.date).localeCompare(String(b.date));
function normalize(data) {
  let board = {};
  for (let r of Object.keys(BOARDS)) {
    let rows = Array.isArray(data?.[r]) ? data[r] : [];
    board[r] = rows.filter((x) => x && typeof x.name == "string" && Number.isFinite(x.score)).sort(byScore);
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
var publicRow = ({ id, name, score, correct, total, date }) => ({ id, name, score, correct, total, date }), STAT_FIELDS = ["\xEEncepute", "terminate", "salvate"], RECENT_FINISHED = 500;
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
    let row = { ...entry, date: (/* @__PURE__ */ new Date()).toISOString(), id: game.id }, rows = [...board[key], row].sort(byScore), rank = rows.indexOf(row) + 1;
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
