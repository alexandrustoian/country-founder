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
  capitals: { label: "Capital\u0103" }
}, DEFAULT_MODE = "countries", isMode = (m) => typeof m == "string" && Object.hasOwn(MODES, m);
var boardKey = (mode, region) => mode === "capitals" ? `capitale:${region}` : region, BOARDS = Object.fromEntries(
  Object.keys(MODES).flatMap(
    (mode) => Object.entries(REGIONS).map(([region, r]) => [
      boardKey(mode, region),
      { mode, region, label: mode === "capitals" ? `${r.label} \xB7 capitale` : r.label }
    ])
  )
), poolFor = (countries, regionId, mode = DEFAULT_MODE) => countries.filter(
  (c) => (regionId === "world" ? !c.tinyOnWorld : c.region === regionId && !c.tinyOnContinent) && (mode !== "capitals" || !!CAPITALS[c.code])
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
    en: "People's Republic of China",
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
    en: "Cote d'Ivoire",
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
    en: "Republic of The Gambia",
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
    en: "The Republic of North Macedonia",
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
    en: "Sao Tome and Principe",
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
    en: "T\xFCrkiye",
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
var POOLS = Object.fromEntries(Object.keys(REGIONS).map((r) => [r, poolFor(countries_default, r)])), POOLS_BY_MODE = Object.fromEntries(
  Object.keys(MODES).map((m) => [m, Object.fromEntries(Object.keys(REGIONS).map((r) => [r, poolFor(countries_default, r, m)]))])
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
