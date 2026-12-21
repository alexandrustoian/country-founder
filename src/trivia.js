// Întrebările pentru modul „Trivia”: cultură generală, nu foarte grele, fiecare cu un singur
// răspuns clar (o țară de azi). După codul ISO al țării: [română, engleză].
// Într-un joc fiecare țară apare o singură dată, cu una dintre întrebările ei, aleasă la întâmplare.
// Am lăsat intenționat deoparte locurile aflate pe granița dintre două țări (Everest, Niagara,
// Cascada Victoria, Matterhorn, Marea Moartă) și oamenii născuți într-o țară de azi diferită de cea
// cu care sunt asociați (de ex. Nikola Tesla, Maica Tereza).
// Doar țările care au cel puțin o întrebare aici apar în modul „Trivia”.
export const TRIVIA = {
  // ---------- Europa ----------
  AT: [
    ['În ce țară s-a născut Mozart?', 'In which country was Mozart born?'],
    ['În ce țară se află Palatul Schönbrunn?', 'In which country is Schönbrunn Palace?'],
  ],
  DE: [
    ['În ce țară se află Poarta Brandenburg?', 'In which country is the Brandenburg Gate?'],
    ['În ce țară s-a născut Beethoven?', 'In which country was Beethoven born?'],
  ],
  FR: [
    ['În ce țară se află Turnul Eiffel?', 'In which country is the Eiffel Tower?'],
    ['În ce țară se află muzeul Luvru, unde e expusă Mona Lisa?', 'In which country is the Louvre, home of the Mona Lisa?'],
  ],
  IT: [
    ['În ce țară se află Colosseumul?', 'In which country is the Colosseum?'],
    ['În ce țară se află Turnul înclinat din Pisa?', 'In which country is the Leaning Tower of Pisa?'],
  ],
  ES: [
    ['În ce țară se află biserica Sagrada Família?', 'In which country is the Sagrada Família church?'],
    ['În ce țară se află palatul Alhambra?', 'In which country is the Alhambra palace?'],
  ],
  PT: [
    ['În ce țară s-a născut Cristiano Ronaldo?', 'In which country was Cristiano Ronaldo born?'],
    ['Din ce țară vine vinul de Porto?', 'Which country does port wine come from?'],
  ],
  GB: [
    ['În ce țară se află turnul cu ceasul Big Ben?', 'In which country is the Big Ben clock tower?'],
    ['În ce țară se află monumentul de piatră Stonehenge?', 'In which country is Stonehenge?'],
  ],
  IE: [['Sfântul Patrick este sfântul patron al cărei țări?', 'Saint Patrick is the patron saint of which country?']],
  GR: [
    ['În ce țară se află Acropola?', 'In which country is the Acropolis?'],
    ['În ce țară au avut loc Jocurile Olimpice antice?', 'In which country were the ancient Olympic Games held?'],
  ],
  NL: [
    ['În ce țară s-a născut pictorul Vincent van Gogh?', 'In which country was the painter Vincent van Gogh born?'],
    ['Care țară e cunoscută pentru morile de vânt și câmpurile de lalele?', 'Which country is famous for windmills and tulip fields?'],
  ],
  BE: [
    ['În ce țară se află Atomium, clădirea în formă de atom?', 'In which country is the Atomium, the atom-shaped building?'],
    ['În ce țară se află statuia Manneken Pis?', 'In which country is the Manneken Pis statue?'],
  ],
  CH: [['Din ce țară este tenismanul Roger Federer?', 'Which country is the tennis player Roger Federer from?']],
  SE: [
    ['În ce țară s-a născut Alfred Nobel, cel care a creat Premiile Nobel?', 'In which country was Alfred Nobel, founder of the Nobel Prizes, born?'],
    ['Din ce țară este formația ABBA?', 'Which country is the band ABBA from?'],
  ],
  NO: [['Din ce țară era Edvard Munch, pictorul tabloului „Țipătul”?', 'Which country was Edvard Munch, painter of “The Scream”, from?']],
  DK: [
    ['În ce țară au fost inventate jucăriile LEGO?', 'In which country were LEGO toys invented?'],
    ['În ce țară s-a născut Hans Christian Andersen, autorul „Micii sirene”?', 'In which country was Hans Christian Andersen, author of “The Little Mermaid”, born?'],
  ],
  FI: [['În ce țară se află Rovaniemi, „orașul lui Moș Crăciun”?', 'In which country is Rovaniemi, “the home town of Santa Claus”?']],
  IS: [['Care țară insulară e numită „țara gheții și a focului”?', 'Which island country is called “the land of fire and ice”?']],
  PL: [
    ['În ce țară s-a născut compozitorul Frédéric Chopin?', 'In which country was the composer Frédéric Chopin born?'],
    ['În ce țară s-a născut Marie Curie?', 'In which country was Marie Curie born?'],
  ],
  CZ: [['Din ce țară vine berea Pilsner, după orașul Plzeň?', 'Which country does Pilsner beer, named after the city of Plzeň, come from?']],
  HU: [['În ce țară a fost inventat cubul Rubik?', 'In which country was the Rubik’s Cube invented?']],
  RO: [
    ['În ce țară a domnit Mihai Viteazul?', 'In which country did Michael the Brave rule?'],
    ['În ce țară se află Castelul Bran, cunoscut drept „Castelul lui Dracula”?', 'In which country is Bran Castle, known as “Dracula’s Castle”?'],
  ],
  BG: [['În ce țară se află Mănăstirea Rila?', 'In which country is the Rila Monastery?']],
  RU: [
    ['În ce țară se află Kremlinul?', 'In which country is the Kremlin?'],
    ['În ce țară s-a născut scriitorul Lev Tolstoi?', 'In which country was the writer Leo Tolstoy born?'],
  ],
  UA: [['În ce țară se află centrala nucleară de la Cernobîl?', 'In which country is the Chernobyl nuclear power plant?']],
  HR: [['În ce țară se află orașul medieval Dubrovnik?', 'In which country is the medieval city of Dubrovnik?']],
  RS: [['Din ce țară este tenismanul Novak Djokovic?', 'Which country is the tennis player Novak Djokovic from?']],
  SI: [['În ce țară se află Lacul Bled, cu bisericuța de pe insulă?', 'In which country is Lake Bled, with the little church on its island?']],
  BA: [['În ce țară se află Podul Vechi din Mostar?', 'In which country is the Old Bridge of Mostar?']],
  AL: [['Skanderbeg este eroul național al cărei țări?', 'Skanderbeg is the national hero of which country?']],
  CY: [['Pe insula cărei țări s-a născut zeița Afrodita, după legendă?', 'On which country’s island was the goddess Aphrodite born, according to legend?']],

  // ---------- Asia ----------
  CN: [
    ['În ce țară se află Marele Zid?', 'In which country is the Great Wall?'],
    ['În ce țară trăiesc în sălbăticie urșii panda uriași?', 'In which country do giant pandas live in the wild?'],
  ],
  JP: [
    ['În ce țară se află Muntele Fuji?', 'In which country is Mount Fuji?'],
    ['Din ce țară vine sushi?', 'Which country does sushi come from?'],
  ],
  IN: [
    ['În ce țară se află Taj Mahal?', 'In which country is the Taj Mahal?'],
    ['Mahatma Gandhi a luptat pentru independența cărei țări?', 'Mahatma Gandhi fought for the independence of which country?'],
  ],
  NP: [['În ce țară s-a născut Buddha?', 'In which country was Buddha born?']],
  MN: [['În ce țară de azi s-a născut Ginghis Han?', 'In which present-day country was Genghis Khan born?']],
  KR: [['Din ce țară este formația K-pop BTS?', 'Which country is the K-pop band BTS from?']],
  KP: [['Ce țară conduce Kim Jong-un?', 'Which country does Kim Jong-un lead?']],
  TH: [['Ce țară se numea în trecut Siam?', 'Which country used to be called Siam?']],
  VN: [['În ce țară se află Golful Ha Long?', 'In which country is Ha Long Bay?']],
  KH: [['În ce țară se află templul Angkor Wat?', 'In which country is the Angkor Wat temple?']],
  ID: [['Din ce țară face parte insula Bali?', 'Which country is the island of Bali part of?']],
  MY: [['În ce țară se află Turnurile Petronas?', 'In which country are the Petronas Towers?']],
  AE: [['În ce țară se află Burj Khalifa, cea mai înaltă clădire din lume?', 'In which country is the Burj Khalifa, the tallest building in the world?']],
  SA: [['În ce țară se află Mecca?', 'In which country is Mecca?']],
  JO: [['În ce țară se află orașul antic Petra, săpat în stâncă?', 'In which country is Petra, the ancient city carved into rock?']],
  TR: [
    ['În ce țară se află Hagia Sofia?', 'In which country is the Hagia Sophia?'],
    ['În ce țară se află ruinele cetății Troia?', 'In which country are the ruins of Troy?'],
  ],
  IR: [['Ce țară se numea în trecut Persia?', 'Which country used to be called Persia?']],
  IQ: [['În ce țară se află ruinele Babilonului?', 'In which country are the ruins of Babylon?']],
  LK: [['Ce țară, faimoasă pentru ceai, se numea în trecut Ceylon?', 'Which country, famous for its tea, used to be called Ceylon?']],
  QA: [['Ce țară a găzduit Campionatul Mondial de fotbal din 2022?', 'Which country hosted the 2022 FIFA World Cup?']],
  KZ: [['În ce țară se află cosmodromul Baikonur, de unde a zburat Iuri Gagarin?', 'In which country is the Baikonur Cosmodrome, where Yuri Gagarin launched from?']],
  UZ: [['În ce țară se află orașul Samarkand, de pe Drumul Mătăsii?', 'In which country is Samarkand, the Silk Road city?']],
  LB: [['Ce țară are un cedru pe drapel?', 'Which country has a cedar tree on its flag?']],
  TW: [['În ce țară se află zgârie-norul Taipei 101?', 'In which country is the Taipei 101 skyscraper?']],

  // ---------- Africa ----------
  EG: [
    ['În ce țară se află piramidele de la Giza?', 'In which country are the Pyramids of Giza?'],
    ['Faraonul Tutankhamon a domnit în ce țară?', 'In which country did the pharaoh Tutankhamun rule?'],
  ],
  ZA: [
    ['Nelson Mandela a fost președintele cărei țări?', 'Nelson Mandela was president of which country?'],
    ['În ce țară se află Capul Bunei Speranțe?', 'In which country is the Cape of Good Hope?'],
  ],
  KE: [['În ce țară se află rezervația Masai Mara, faimoasă pentru safari?', 'In which country is the Maasai Mara reserve, famous for safaris?']],
  TZ: [
    ['În ce țară se află Muntele Kilimanjaro, cel mai înalt din Africa?', 'In which country is Mount Kilimanjaro, the highest in Africa?'],
    ['În ce țară se află Parcul Național Serengeti?', 'In which country is Serengeti National Park?'],
  ],
  MA: [['În ce țară se află orașele Marrakech și Casablanca?', 'In which country are the cities of Marrakesh and Casablanca?']],
  TN: [['În ce țară se află ruinele Cartaginei?', 'In which country are the ruins of Carthage?']],
  DZ: [['Care e cea mai mare țară din Africa ca suprafață?', 'Which is the largest country in Africa by area?']],
  NG: [['Care e cea mai populată țară din Africa?', 'Which is the most populous country in Africa?']],
  ET: [['În ce țară își are originea cafeaua?', 'In which country did coffee originate?']],
  MG: [['Pe ce insulă-țară trăiesc lemurii în sălbăticie?', 'On which island country do lemurs live in the wild?']],
  GH: [['Ce țară africană se numea în trecut Coasta de Aur?', 'Which African country used to be called the Gold Coast?']],
  SN: [['În capitala cărei țări, Dakar, se termina faimosul raliu Paris–Dakar?', 'In which country’s capital, Dakar, did the famous Paris–Dakar Rally end?']],
  CD: [['Ce țară se numea în trecut Zair?', 'Which country used to be called Zaire?']],
  LY: [['Ce țară a condus Muammar Gaddafi?', 'Which country did Muammar Gaddafi rule?']],
  SD: [['În ce țară se unesc Nilul Alb și Nilul Albastru?', 'In which country do the White Nile and the Blue Nile meet?']],
  CM: [['Din ce țară este fotbalistul Samuel Eto’o?', 'Which country is the footballer Samuel Eto’o from?']],
  CI: [['Din ce țară este fotbalistul Didier Drogba?', 'Which country is the footballer Didier Drogba from?']],
  BW: [['În ce țară se află Delta Okavango?', 'In which country is the Okavango Delta?']],
  ML: [['În ce țară se află orașul legendar Timbuktu?', 'In which country is the legendary city of Timbuktu?']],
  SO: [['Care țară are cel mai lung țărm de pe continentul african?', 'Which country has the longest coastline on mainland Africa?']],

  // ---------- America de Nord ----------
  US: [
    ['În ce țară se află Statuia Libertății?', 'In which country is the Statue of Liberty?'],
    ['În ce țară se află Hollywood?', 'In which country is Hollywood?'],
  ],
  CA: [
    ['Ce țară are o frunză de arțar pe drapel?', 'Which country has a maple leaf on its flag?'],
    ['În ce țară se află Turnul CN din Toronto?', 'In which country is the CN Tower in Toronto?'],
  ],
  MX: [['În ce țară se află piramida mayașă Chichén Itzá?', 'In which country is the Mayan pyramid of Chichén Itzá?']],
  CU: [['Ce țară a condus Fidel Castro?', 'Which country did Fidel Castro lead?']],
  JM: [
    ['Din ce țară era muzicianul Bob Marley?', 'Which country was the musician Bob Marley from?'],
    ['Din ce țară este sprinterul Usain Bolt?', 'Which country is the sprinter Usain Bolt from?'],
  ],
  PA: [['Prin ce țară trece canalul care leagă Oceanul Atlantic de Oceanul Pacific?', 'Which country does the canal linking the Atlantic and Pacific Oceans cross?']],
  HT: [['Care țară a devenit, în 1804, prima republică condusă de foști sclavi?', 'Which country became, in 1804, the first republic led by former slaves?']],
  DO: [['În ce țară se află stațiunea Punta Cana?', 'In which country is the Punta Cana resort?']],
  CR: [['Care țară din America Centrală nu mai are armată din 1948?', 'Which Central American country has had no army since 1948?']],
  GT: [['În ce țară se află ruinele mayașe de la Tikal?', 'In which country are the Mayan ruins of Tikal?']],

  // ---------- America de Sud ----------
  BR: [
    ['În ce țară se află statuia lui Hristos Mântuitorul de la Rio?', 'In which country is the Christ the Redeemer statue in Rio?'],
    ['Din ce țară era fotbalistul Pelé?', 'Which country was the footballer Pelé from?'],
  ],
  AR: [
    ['Din ce țară este fotbalistul Lionel Messi?', 'Which country is the footballer Lionel Messi from?'],
    ['Din ce țară era fotbalistul Diego Maradona?', 'Which country was the footballer Diego Maradona from?'],
  ],
  PE: [['În ce țară se află Machu Picchu?', 'In which country is Machu Picchu?']],
  CL: [['Din ce țară face parte Insula Paștelui, cu statuile Moai?', 'Which country does Easter Island, with its Moai statues, belong to?']],
  CO: [['Din ce țară este cântăreața Shakira?', 'Which country is the singer Shakira from?']],
  VE: [['În ce țară se află Salto Ángel, cea mai înaltă cascadă din lume?', 'In which country is Angel Falls, the highest waterfall in the world?']],
  EC: [['Din ce țară fac parte Insulele Galápagos?', 'Which country do the Galápagos Islands belong to?']],
  BO: [['În ce țară se află Salar de Uyuni, cel mai mare deșert de sare din lume?', 'In which country is the Salar de Uyuni, the largest salt flat in the world?']],
  UY: [['Ce țară a găzduit și a câștigat primul Campionat Mondial de fotbal, în 1930?', 'Which country hosted and won the first FIFA World Cup, in 1930?']],
  GY: [['Care e singura țară din America de Sud cu limba oficială engleza?', 'Which is the only country in South America with English as its official language?']],
  SR: [['Care țară din America de Sud are ca limbă oficială neerlandeza?', 'Which South American country has Dutch as its official language?']],

  // ---------- Oceania ----------
  AU: [
    ['În ce țară se află Opera din Sydney?', 'In which country is the Sydney Opera House?'],
    ['În ce țară se află stânca uriașă Uluru?', 'In which country is the giant rock Uluru?'],
  ],
  NZ: [
    ['În ce țară au fost filmate filmele „Stăpânul Inelelor”?', 'In which country were “The Lord of the Rings” films shot?'],
    ['Pasărea kiwi este simbolul cărei țări?', 'The kiwi bird is the symbol of which country?'],
  ],
  PG: [['În ce țară se vorbesc cele mai multe limbi din lume, peste 800?', 'In which country are the most languages in the world spoken, over 800?']],
};
