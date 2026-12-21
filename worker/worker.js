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

// src/trivia.js
var TRIVIA = {
  // ---------- Europa ----------
  AT: [
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut Mozart?", "In which country was Mozart born?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Palatul Sch\xF6nbrunn?", "In which country is Sch\xF6nbrunn Palace?"]
  ],
  DE: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Poarta Brandenburg?", "In which country is the Brandenburg Gate?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut Beethoven?", "In which country was Beethoven born?"]
  ],
  FR: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Turnul Eiffel?", "In which country is the Eiffel Tower?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 muzeul Luvru, unde e expus\u0103 Mona Lisa?", "In which country is the Louvre, home of the Mona Lisa?"]
  ],
  IT: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Colosseumul?", "In which country is the Colosseum?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Turnul \xEEnclinat din Pisa?", "In which country is the Leaning Tower of Pisa?"]
  ],
  ES: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 biserica Sagrada Fam\xEDlia?", "In which country is the Sagrada Fam\xEDlia church?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 palatul Alhambra?", "In which country is the Alhambra palace?"]
  ],
  PT: [
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut Cristiano Ronaldo?", "In which country was Cristiano Ronaldo born?"],
    ["Din ce \u021Bar\u0103 vine vinul de Porto?", "Which country does port wine come from?"]
  ],
  GB: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 turnul cu ceasul Big Ben?", "In which country is the Big Ben clock tower?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 monumentul de piatr\u0103 Stonehenge?", "In which country is Stonehenge?"]
  ],
  IE: [["Sf\xE2ntul Patrick este sf\xE2ntul patron al c\u0103rei \u021B\u0103ri?", "Saint Patrick is the patron saint of which country?"]],
  GR: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Acropola?", "In which country is the Acropolis?"],
    ["\xCEn ce \u021Bar\u0103 au avut loc Jocurile Olimpice antice?", "In which country were the ancient Olympic Games held?"]
  ],
  NL: [
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut pictorul Vincent van Gogh?", "In which country was the painter Vincent van Gogh born?"],
    ["Care \u021Bar\u0103 e cunoscut\u0103 pentru morile de v\xE2nt \u0219i c\xE2mpurile de lalele?", "Which country is famous for windmills and tulip fields?"]
  ],
  BE: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Atomium, cl\u0103direa \xEEn form\u0103 de atom?", "In which country is the Atomium, the atom-shaped building?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 statuia Manneken Pis?", "In which country is the Manneken Pis statue?"]
  ],
  CH: [["Din ce \u021Bar\u0103 este tenismanul Roger Federer?", "Which country is the tennis player Roger Federer from?"]],
  SE: [
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut Alfred Nobel, cel care a creat Premiile Nobel?", "In which country was Alfred Nobel, founder of the Nobel Prizes, born?"],
    ["Din ce \u021Bar\u0103 este forma\u021Bia ABBA?", "Which country is the band ABBA from?"]
  ],
  NO: [["Din ce \u021Bar\u0103 era Edvard Munch, pictorul tabloului \u201E\u021Aip\u0103tul\u201D?", "Which country was Edvard Munch, painter of \u201CThe Scream\u201D, from?"]],
  DK: [
    ["\xCEn ce \u021Bar\u0103 au fost inventate juc\u0103riile LEGO?", "In which country were LEGO toys invented?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut Hans Christian Andersen, autorul \u201EMicii sirene\u201D?", "In which country was Hans Christian Andersen, author of \u201CThe Little Mermaid\u201D, born?"]
  ],
  FI: [["\xCEn ce \u021Bar\u0103 se afl\u0103 Rovaniemi, \u201Eora\u0219ul lui Mo\u0219 Cr\u0103ciun\u201D?", "In which country is Rovaniemi, \u201Cthe home town of Santa Claus\u201D?"]],
  IS: [["Care \u021Bar\u0103 insular\u0103 e numit\u0103 \u201E\u021Bara ghe\u021Bii \u0219i a focului\u201D?", "Which island country is called \u201Cthe land of fire and ice\u201D?"]],
  PL: [
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut compozitorul Fr\xE9d\xE9ric Chopin?", "In which country was the composer Fr\xE9d\xE9ric Chopin born?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut Marie Curie?", "In which country was Marie Curie born?"]
  ],
  CZ: [["Din ce \u021Bar\u0103 vine berea Pilsner, dup\u0103 ora\u0219ul Plze\u0148?", "Which country does Pilsner beer, named after the city of Plze\u0148, come from?"]],
  HU: [["\xCEn ce \u021Bar\u0103 a fost inventat cubul Rubik?", "In which country was the Rubik\u2019s Cube invented?"]],
  RO: [
    ["\xCEn ce \u021Bar\u0103 a domnit Mihai Viteazul?", "In which country did Michael the Brave rule?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Castelul Bran, cunoscut drept \u201ECastelul lui Dracula\u201D?", "In which country is Bran Castle, known as \u201CDracula\u2019s Castle\u201D?"]
  ],
  BG: [["\xCEn ce \u021Bar\u0103 se afl\u0103 M\u0103n\u0103stirea Rila?", "In which country is the Rila Monastery?"]],
  RU: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Kremlinul?", "In which country is the Kremlin?"],
    ["\xCEn ce \u021Bar\u0103 s-a n\u0103scut scriitorul Lev Tolstoi?", "In which country was the writer Leo Tolstoy born?"]
  ],
  UA: [["\xCEn ce \u021Bar\u0103 se afl\u0103 centrala nuclear\u0103 de la Cernob\xEEl?", "In which country is the Chernobyl nuclear power plant?"]],
  HR: [["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul medieval Dubrovnik?", "In which country is the medieval city of Dubrovnik?"]],
  RS: [["Din ce \u021Bar\u0103 este tenismanul Novak Djokovic?", "Which country is the tennis player Novak Djokovic from?"]],
  SI: [["\xCEn ce \u021Bar\u0103 se afl\u0103 Lacul Bled, cu bisericu\u021Ba de pe insul\u0103?", "In which country is Lake Bled, with the little church on its island?"]],
  BA: [["\xCEn ce \u021Bar\u0103 se afl\u0103 Podul Vechi din Mostar?", "In which country is the Old Bridge of Mostar?"]],
  AL: [["Skanderbeg este eroul na\u021Bional al c\u0103rei \u021B\u0103ri?", "Skanderbeg is the national hero of which country?"]],
  CY: [["Pe insula c\u0103rei \u021B\u0103ri s-a n\u0103scut zei\u021Ba Afrodita, dup\u0103 legend\u0103?", "On which country\u2019s island was the goddess Aphrodite born, according to legend?"]],
  // ---------- Asia ----------
  CN: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Marele Zid?", "In which country is the Great Wall?"],
    ["\xCEn ce \u021Bar\u0103 tr\u0103iesc \xEEn s\u0103lb\u0103ticie ur\u0219ii panda uria\u0219i?", "In which country do giant pandas live in the wild?"]
  ],
  JP: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Muntele Fuji?", "In which country is Mount Fuji?"],
    ["Din ce \u021Bar\u0103 vine sushi?", "Which country does sushi come from?"]
  ],
  IN: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Taj Mahal?", "In which country is the Taj Mahal?"],
    ["Mahatma Gandhi a luptat pentru independen\u021Ba c\u0103rei \u021B\u0103ri?", "Mahatma Gandhi fought for the independence of which country?"]
  ],
  NP: [["\xCEn ce \u021Bar\u0103 s-a n\u0103scut Buddha?", "In which country was Buddha born?"]],
  MN: [["\xCEn ce \u021Bar\u0103 de azi s-a n\u0103scut Ginghis Han?", "In which present-day country was Genghis Khan born?"]],
  KR: [["Din ce \u021Bar\u0103 este forma\u021Bia K-pop BTS?", "Which country is the K-pop band BTS from?"]],
  KP: [["Ce \u021Bar\u0103 conduce Kim Jong-un?", "Which country does Kim Jong-un lead?"]],
  TH: [["Ce \u021Bar\u0103 se numea \xEEn trecut Siam?", "Which country used to be called Siam?"]],
  VN: [["\xCEn ce \u021Bar\u0103 se afl\u0103 Golful Ha Long?", "In which country is Ha Long Bay?"]],
  KH: [["\xCEn ce \u021Bar\u0103 se afl\u0103 templul Angkor Wat?", "In which country is the Angkor Wat temple?"]],
  ID: [["Din ce \u021Bar\u0103 face parte insula Bali?", "Which country is the island of Bali part of?"]],
  MY: [["\xCEn ce \u021Bar\u0103 se afl\u0103 Turnurile Petronas?", "In which country are the Petronas Towers?"]],
  AE: [["\xCEn ce \u021Bar\u0103 se afl\u0103 Burj Khalifa, cea mai \xEEnalt\u0103 cl\u0103dire din lume?", "In which country is the Burj Khalifa, the tallest building in the world?"]],
  SA: [["\xCEn ce \u021Bar\u0103 se afl\u0103 Mecca?", "In which country is Mecca?"]],
  JO: [["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul antic Petra, s\u0103pat \xEEn st\xE2nc\u0103?", "In which country is Petra, the ancient city carved into rock?"]],
  TR: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Hagia Sofia?", "In which country is the Hagia Sophia?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 ruinele cet\u0103\u021Bii Troia?", "In which country are the ruins of Troy?"]
  ],
  IR: [["Ce \u021Bar\u0103 se numea \xEEn trecut Persia?", "Which country used to be called Persia?"]],
  IQ: [["\xCEn ce \u021Bar\u0103 se afl\u0103 ruinele Babilonului?", "In which country are the ruins of Babylon?"]],
  LK: [["Ce \u021Bar\u0103, faimoas\u0103 pentru ceai, se numea \xEEn trecut Ceylon?", "Which country, famous for its tea, used to be called Ceylon?"]],
  QA: [["Ce \u021Bar\u0103 a g\u0103zduit Campionatul Mondial de fotbal din 2022?", "Which country hosted the 2022 FIFA World Cup?"]],
  KZ: [["\xCEn ce \u021Bar\u0103 se afl\u0103 cosmodromul Baikonur, de unde a zburat Iuri Gagarin?", "In which country is the Baikonur Cosmodrome, where Yuri Gagarin launched from?"]],
  UZ: [["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul Samarkand, de pe Drumul M\u0103t\u0103sii?", "In which country is Samarkand, the Silk Road city?"]],
  LB: [["Ce \u021Bar\u0103 are un cedru pe drapel?", "Which country has a cedar tree on its flag?"]],
  TW: [["\xCEn ce \u021Bar\u0103 se afl\u0103 zg\xE2rie-norul Taipei 101?", "In which country is the Taipei 101 skyscraper?"]],
  // ---------- Africa ----------
  EG: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 piramidele de la Giza?", "In which country are the Pyramids of Giza?"],
    ["Faraonul Tutankhamon a domnit \xEEn ce \u021Bar\u0103?", "In which country did the pharaoh Tutankhamun rule?"]
  ],
  ZA: [
    ["Nelson Mandela a fost pre\u0219edintele c\u0103rei \u021B\u0103ri?", "Nelson Mandela was president of which country?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Capul Bunei Speran\u021Be?", "In which country is the Cape of Good Hope?"]
  ],
  KE: [["\xCEn ce \u021Bar\u0103 se afl\u0103 rezerva\u021Bia Masai Mara, faimoas\u0103 pentru safari?", "In which country is the Maasai Mara reserve, famous for safaris?"]],
  TZ: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Muntele Kilimanjaro, cel mai \xEEnalt din Africa?", "In which country is Mount Kilimanjaro, the highest in Africa?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Parcul Na\u021Bional Serengeti?", "In which country is Serengeti National Park?"]
  ],
  MA: [["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ele Marrakech \u0219i Casablanca?", "In which country are the cities of Marrakesh and Casablanca?"]],
  TN: [["\xCEn ce \u021Bar\u0103 se afl\u0103 ruinele Cartaginei?", "In which country are the ruins of Carthage?"]],
  DZ: [["Care e cea mai mare \u021Bar\u0103 din Africa ca suprafa\u021B\u0103?", "Which is the largest country in Africa by area?"]],
  NG: [["Care e cea mai populat\u0103 \u021Bar\u0103 din Africa?", "Which is the most populous country in Africa?"]],
  ET: [["\xCEn ce \u021Bar\u0103 \xEE\u0219i are originea cafeaua?", "In which country did coffee originate?"]],
  MG: [["Pe ce insul\u0103-\u021Bar\u0103 tr\u0103iesc lemurii \xEEn s\u0103lb\u0103ticie?", "On which island country do lemurs live in the wild?"]],
  GH: [["Ce \u021Bar\u0103 african\u0103 se numea \xEEn trecut Coasta de Aur?", "Which African country used to be called the Gold Coast?"]],
  SN: [["\xCEn capitala c\u0103rei \u021B\u0103ri, Dakar, se termina faimosul raliu Paris\u2013Dakar?", "In which country\u2019s capital, Dakar, did the famous Paris\u2013Dakar Rally end?"]],
  CD: [["Ce \u021Bar\u0103 se numea \xEEn trecut Zair?", "Which country used to be called Zaire?"]],
  LY: [["Ce \u021Bar\u0103 a condus Muammar Gaddafi?", "Which country did Muammar Gaddafi rule?"]],
  SD: [["\xCEn ce \u021Bar\u0103 se unesc Nilul Alb \u0219i Nilul Albastru?", "In which country do the White Nile and the Blue Nile meet?"]],
  CM: [["Din ce \u021Bar\u0103 este fotbalistul Samuel Eto\u2019o?", "Which country is the footballer Samuel Eto\u2019o from?"]],
  CI: [["Din ce \u021Bar\u0103 este fotbalistul Didier Drogba?", "Which country is the footballer Didier Drogba from?"]],
  BW: [["\xCEn ce \u021Bar\u0103 se afl\u0103 Delta Okavango?", "In which country is the Okavango Delta?"]],
  ML: [["\xCEn ce \u021Bar\u0103 se afl\u0103 ora\u0219ul legendar Timbuktu?", "In which country is the legendary city of Timbuktu?"]],
  SO: [["Care \u021Bar\u0103 are cel mai lung \u021B\u0103rm de pe continentul african?", "Which country has the longest coastline on mainland Africa?"]],
  // ---------- America de Nord ----------
  US: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Statuia Libert\u0103\u021Bii?", "In which country is the Statue of Liberty?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Hollywood?", "In which country is Hollywood?"]
  ],
  CA: [
    ["Ce \u021Bar\u0103 are o frunz\u0103 de ar\u021Bar pe drapel?", "Which country has a maple leaf on its flag?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Turnul CN din Toronto?", "In which country is the CN Tower in Toronto?"]
  ],
  MX: [["\xCEn ce \u021Bar\u0103 se afl\u0103 piramida maya\u0219\u0103 Chich\xE9n Itz\xE1?", "In which country is the Mayan pyramid of Chich\xE9n Itz\xE1?"]],
  CU: [["Ce \u021Bar\u0103 a condus Fidel Castro?", "Which country did Fidel Castro lead?"]],
  JM: [
    ["Din ce \u021Bar\u0103 era muzicianul Bob Marley?", "Which country was the musician Bob Marley from?"],
    ["Din ce \u021Bar\u0103 este sprinterul Usain Bolt?", "Which country is the sprinter Usain Bolt from?"]
  ],
  PA: [["Prin ce \u021Bar\u0103 trece canalul care leag\u0103 Oceanul Atlantic de Oceanul Pacific?", "Which country does the canal linking the Atlantic and Pacific Oceans cross?"]],
  HT: [["Care \u021Bar\u0103 a devenit, \xEEn 1804, prima republic\u0103 condus\u0103 de fo\u0219ti sclavi?", "Which country became, in 1804, the first republic led by former slaves?"]],
  DO: [["\xCEn ce \u021Bar\u0103 se afl\u0103 sta\u021Biunea Punta Cana?", "In which country is the Punta Cana resort?"]],
  CR: [["Care \u021Bar\u0103 din America Central\u0103 nu mai are armat\u0103 din 1948?", "Which Central American country has had no army since 1948?"]],
  GT: [["\xCEn ce \u021Bar\u0103 se afl\u0103 ruinele maya\u0219e de la Tikal?", "In which country are the Mayan ruins of Tikal?"]],
  // ---------- America de Sud ----------
  BR: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 statuia lui Hristos M\xE2ntuitorul de la Rio?", "In which country is the Christ the Redeemer statue in Rio?"],
    ["Din ce \u021Bar\u0103 era fotbalistul Pel\xE9?", "Which country was the footballer Pel\xE9 from?"]
  ],
  AR: [
    ["Din ce \u021Bar\u0103 este fotbalistul Lionel Messi?", "Which country is the footballer Lionel Messi from?"],
    ["Din ce \u021Bar\u0103 era fotbalistul Diego Maradona?", "Which country was the footballer Diego Maradona from?"]
  ],
  PE: [["\xCEn ce \u021Bar\u0103 se afl\u0103 Machu Picchu?", "In which country is Machu Picchu?"]],
  CL: [["Din ce \u021Bar\u0103 face parte Insula Pa\u0219telui, cu statuile Moai?", "Which country does Easter Island, with its Moai statues, belong to?"]],
  CO: [["Din ce \u021Bar\u0103 este c\xE2nt\u0103rea\u021Ba Shakira?", "Which country is the singer Shakira from?"]],
  VE: [["\xCEn ce \u021Bar\u0103 se afl\u0103 Salto \xC1ngel, cea mai \xEEnalt\u0103 cascad\u0103 din lume?", "In which country is Angel Falls, the highest waterfall in the world?"]],
  EC: [["Din ce \u021Bar\u0103 fac parte Insulele Gal\xE1pagos?", "Which country do the Gal\xE1pagos Islands belong to?"]],
  BO: [["\xCEn ce \u021Bar\u0103 se afl\u0103 Salar de Uyuni, cel mai mare de\u0219ert de sare din lume?", "In which country is the Salar de Uyuni, the largest salt flat in the world?"]],
  UY: [["Ce \u021Bar\u0103 a g\u0103zduit \u0219i a c\xE2\u0219tigat primul Campionat Mondial de fotbal, \xEEn 1930?", "Which country hosted and won the first FIFA World Cup, in 1930?"]],
  GY: [["Care e singura \u021Bar\u0103 din America de Sud cu limba oficial\u0103 engleza?", "Which is the only country in South America with English as its official language?"]],
  SR: [["Care \u021Bar\u0103 din America de Sud are ca limb\u0103 oficial\u0103 neerlandeza?", "Which South American country has Dutch as its official language?"]],
  // ---------- Oceania ----------
  AU: [
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 Opera din Sydney?", "In which country is the Sydney Opera House?"],
    ["\xCEn ce \u021Bar\u0103 se afl\u0103 st\xE2nca uria\u0219\u0103 Uluru?", "In which country is the giant rock Uluru?"]
  ],
  NZ: [
    ["\xCEn ce \u021Bar\u0103 au fost filmate filmele \u201ESt\u0103p\xE2nul Inelelor\u201D?", "In which country were \u201CThe Lord of the Rings\u201D films shot?"],
    ["Pas\u0103rea kiwi este simbolul c\u0103rei \u021B\u0103ri?", "The kiwi bird is the symbol of which country?"]
  ],
  PG: [["\xCEn ce \u021Bar\u0103 se vorbesc cele mai multe limbi din lume, peste 800?", "In which country are the most languages in the world spoken, over 800?"]]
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
), poolFor = (countries, regionId, mode = DEFAULT_MODE) => countries.filter(
  (c) => (regionId === "world" ? !c.tinyOnWorld : c.region === regionId && !c.tinyOnContinent) && (mode !== "capitals" || !!CAPITALS[c.code]) && (mode !== "trivia" || !!TRIVIA[c.code])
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
