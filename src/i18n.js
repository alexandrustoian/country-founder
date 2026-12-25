// Traducerile jocului (română și engleză). Limba implicită e româna; alegerea jucătorului
// e ținută minte în browser. Textele din index.html au atributul data-i18n="cheie"
// (sau data-i18n-attr="atribut:cheie") și sunt înlocuite de applyStatic().
import { CAPITALS, OTHER_CAPITALS, CAPITALS_EN_DIFF } from './capitals.js';

export const LANGS = { ro: 'RO', en: 'EN' };
export const DEFAULT_LANG = 'ro';
const STORE_KEY = 'country-founder:lang';

const STRINGS = {
  ro: {
    'doc.title': 'Găsește țara · Quiz cu harta lumii',
    'doc.description':
      'Găsește țările pe harta lumii, doar după granițe: după nume, după capitală sau răspunzând la întrebări de cultură generală. Cu cât răspunzi mai repede, cu atât primești mai multe puncte.',
    'lang.label': 'Limba',
    'map.label': 'Harta lumii',
    'hud.find': 'Găsește',
    'hud.capital': 'Capitală',
    'hud.trivia': 'Trivia',
    'hud.skip': 'Sari peste',
    'hud.skipTitle': 'Arată răspunsul și treci mai departe (0 puncte)',
    'hud.restart': 'Repornește jocul',
    'hud.quit': 'Înapoi la meniu',
    'hud.question': 'Întrebare',
    'hud.time': 'Timp',
    'hud.value': 'Valoare',
    'hud.score': 'Scor',
    'zoom.in': 'Mărește',
    'zoom.out': 'Micșorează',
    'zoom.reset': 'Arată toată harta',
    'mistake.aria': 'Răspuns greșit',
    'mistake.label': 'Răspuns greșit',
    'mistake.paused': 'Cronometrul e oprit.',
    'mistake.hintTouch': 'Atinge oriunde pentru a continua',
    'mistake.hintClick': 'Dă click oriunde pentru a continua',
    'start.title': 'Găsește țara',
    'start.subtitle': 'Doar granițe, fără nume: găsește țara după nume, capitală sau o întrebare de trivia.',
    'start.modeCaption': 'Găsește țara după',
    'start.continent': 'Continent',
    'start.play': 'Începe jocul',
    'start.board': 'Clasament',
    'start.how': 'Cum se joacă',
    'start.how1':
      'Primești numele unei țări (la modul „Capitală”, numele capitalei ei; la modul „Trivia”, o întrebare de cultură generală, de ex. „În ce țară s-a născut Mozart?”) și dai click pe țară pe hartă. Țările găsite devin verzi.',
    'start.how2':
      'Fiecare țară valorează până la 1.000 de puncte. Punctele scad cu fiecare clipă, până la 100 la 15 secunde, deci răspunde repede.',
    'start.how3': 'Fiecare greșeală scade 1/3 din punctele țării. După 3 greșeli, țara îți este arătată și nu primești puncte.',
    'start.how4': 'Mărește harta cu rotița mouse-ului, cu două degete sau cu butoanele + și −.',
    'start.credit': '© 2026 Pauza de joc · Creat de Alex',
    'end.over': 'Joc terminat',
    'end.points': 'puncte',
    'end.found': 'ghicite',
    'end.firstTry': 'din prima',
    'end.mistakes': 'greșeli',
    'end.avg': 'timp mediu',
    'end.nameLabel': 'Numele tău pentru clasament',
    'end.namePlaceholder': 'ex. Alex',
    'end.save': 'Salvează',
    'end.again': 'Joacă din nou',
    'end.menu': 'Meniu',
    'end.practice': 'De exersat:',
    'end.perfect': '<b>Perfect!</b> Ai găsit toate țările.',
    'end.badName': 'Numele nu este potrivit pentru clasament. Alege alt nume.',
    'end.saveFailed': 'Scorul nu a putut fi salvat.',
    'end.rank': 'Ești pe locul {rank} din {total} în {board}{local}.',
    'end.rankLocal': ' (clasament local)',
    'board.back': 'Înapoi',
    'board.title': 'Clasament',
    'board.subtitle': 'Top 10 pentru fiecare continent. La puncte egale contează timpul.',
    'board.modeAria': 'Mod de joc',
    'board.play': 'Joacă',
    'board.loading': 'Se încarcă…',
    'board.failed': 'Clasamentul nu a putut fi încărcat.',
    'board.localNote': 'Clasament local, salvat doar în acest browser.',
    'board.empty': 'Încă nu e niciun scor. Fii primul!',
    'board.countries': 'țări',
    'board.capitalsSuffix': ' · capitale',
    'board.triviaSuffix': ' · trivia',
    'game.startFailed': 'Jocul nu a putut porni. Încearcă din nou.',
    'game.badServer': 'Răspuns neașteptat de la server.',
    'game.correct': 'Corect! +{pts}',
    'game.hereIs': 'Uite unde e {name}.',
    'game.tryAgain1': 'Mai încearcă! Mai ai o încercare.',
    'game.tryAgainN': 'Mai încearcă! Mai ai {n} încercări.',
    'game.youChose': 'Ai ales {name}.',
    'game.thisIs': 'Aceasta e {name}.',
    'game.withCapital': '{country}, care are capitala {capital}',
    'game.withCapitalShort': '{country}, capitala {capital}',
    'mode.countries': 'Numele țării',
    'mode.capitals': 'Capitală',
    'mode.trivia': 'Trivia',
    'region.europe': 'Europa',
    'region.asia': 'Asia',
    'region.africa': 'Africa',
    'region.northAmerica': 'America de Nord',
    'region.southAmerica': 'America de Sud',
    'region.oceania': 'Oceania',
    'region.world': 'Toată lumea',
  },
  en: {
    'doc.title': 'Find the Country · World map quiz',
    'doc.description':
      'Find the countries on the world map by their borders alone: by name, by capital or by answering general knowledge questions. The faster you answer, the more points you get.',
    'lang.label': 'Language',
    'map.label': 'World map',
    'hud.find': 'Find',
    'hud.capital': 'Capital',
    'hud.trivia': 'Trivia',
    'hud.skip': 'Skip',
    'hud.skipTitle': 'Show the answer and move on (0 points)',
    'hud.restart': 'Restart the game',
    'hud.quit': 'Back to menu',
    'hud.question': 'Question',
    'hud.time': 'Time',
    'hud.value': 'Value',
    'hud.score': 'Score',
    'zoom.in': 'Zoom in',
    'zoom.out': 'Zoom out',
    'zoom.reset': 'Show the whole map',
    'mistake.aria': 'Wrong answer',
    'mistake.label': 'Wrong answer',
    'mistake.paused': 'The timer is paused.',
    'mistake.hintTouch': 'Tap anywhere to continue',
    'mistake.hintClick': 'Click anywhere to continue',
    'start.title': 'Find the Country',
    'start.subtitle': 'Borders only, no names: find the country by its name, capital or a trivia question.',
    'start.modeCaption': 'Find the country by',
    'start.continent': 'Continent',
    'start.play': 'Start game',
    'start.board': 'Leaderboard',
    'start.how': 'How to play',
    'start.how1':
      'You get the name of a country (in “Capital” mode, the name of its capital; in “Trivia” mode, a general knowledge question such as “In which country was Mozart born?”) and click the country on the map. Countries you find turn green.',
    'start.how2':
      'Each country is worth up to 1,000 points. Points drop every moment, down to 100 at 15 seconds, so answer fast.',
    'start.how3': 'Each mistake takes away 1/3 of the country’s points. After 3 mistakes, the country is shown to you and you get no points.',
    'start.how4': 'Zoom the map with the mouse wheel, with two fingers or with the + and − buttons.',
    'start.credit': '© 2026 Pauza de joc · Made by Alex',
    'end.over': 'Game over',
    'end.points': 'points',
    'end.found': 'found',
    'end.firstTry': 'first try',
    'end.mistakes': 'mistakes',
    'end.avg': 'avg. time',
    'end.nameLabel': 'Your name for the leaderboard',
    'end.namePlaceholder': 'e.g. Alex',
    'end.save': 'Save',
    'end.again': 'Play again',
    'end.menu': 'Menu',
    'end.practice': 'To practice:',
    'end.perfect': '<b>Perfect!</b> You found every country.',
    'end.badName': 'That name isn’t suitable for the leaderboard. Please choose another.',
    'end.saveFailed': 'The score could not be saved.',
    'end.rank': 'You are #{rank} of {total} in {board}{local}.',
    'end.rankLocal': ' (local leaderboard)',
    'board.back': 'Back',
    'board.title': 'Leaderboard',
    'board.subtitle': 'Top 10 for each continent. Ties are decided by time.',
    'board.modeAria': 'Game mode',
    'board.play': 'Play',
    'board.loading': 'Loading…',
    'board.failed': 'The leaderboard could not be loaded.',
    'board.localNote': 'Local leaderboard, saved only in this browser.',
    'board.empty': 'No scores yet. Be the first!',
    'board.countries': 'countries',
    'board.capitalsSuffix': ' · capitals',
    'board.triviaSuffix': ' · trivia',
    'game.startFailed': 'The game could not start. Please try again.',
    'game.badServer': 'Unexpected response from the server.',
    'game.correct': 'Correct! +{pts}',
    'game.hereIs': 'Here is {name}.',
    'game.tryAgain1': 'Try again! You have one try left.',
    'game.tryAgainN': 'Try again! You have {n} tries left.',
    'game.youChose': 'You chose {name}.',
    'game.thisIs': 'This is {name}.',
    'game.withCapital': '{country}, whose capital is {capital}',
    'game.withCapitalShort': '{country}, capital {capital}',
    'mode.countries': 'Country name',
    'mode.capitals': 'Capital',
    'mode.trivia': 'Trivia',
    'region.europe': 'Europe',
    'region.asia': 'Asia',
    'region.africa': 'Africa',
    'region.northAmerica': 'North America',
    'region.southAmerica': 'South America',
    'region.oceania': 'Oceania',
    'region.world': 'Whole world',
  },
};

// Limba din adresă: pauzadejoc.ro/?lang=en deschide jocul în engleză (adresa pe care o
// indexează motoarele de căutare pentru varianta în engleză). Fără ?lang, se folosește
// alegerea ținută minte în browser, apoi româna.
function langFromUrl() {
  try {
    const l = new URLSearchParams(location.search).get('lang');
    return l && Object.hasOwn(LANGS, l) ? l : null;
  } catch {
    return null;
  }
}
function loadLang() {
  const fromUrl = langFromUrl();
  if (fromUrl) {
    remember(fromUrl);
    return fromUrl;
  }
  try {
    const l = localStorage.getItem(STORE_KEY);
    return l && Object.hasOwn(LANGS, l) ? l : DEFAULT_LANG;
  } catch {
    return DEFAULT_LANG;
  }
}
function remember(l) {
  try {
    localStorage.setItem(STORE_KEY, l);
  } catch {
    /* stocarea poate fi indisponibilă */
  }
}
export let lang = loadLang();

// Adresa din bara browserului urmează limba: ?lang=en în engleză, fără parametru în română.
// Așa, un link copiat deschide jocul în aceeași limbă.
const SITE = 'https://pauzadejoc.ro/';
const pageUrl = (l) => (l === DEFAULT_LANG ? SITE : `${SITE}?lang=${l}`);
function syncUrl() {
  try {
    const url = new URL(location.href);
    if (lang === DEFAULT_LANG) url.searchParams.delete('lang');
    else url.searchParams.set('lang', lang);
    if (url.href !== location.href) history.replaceState(history.state, '', url);
  } catch {
    /* fără history API */
  }
}
export function setLang(l) {
  if (!Object.hasOwn(LANGS, l)) return;
  lang = l;
  remember(l);
  syncUrl();
}

// t('game.correct', { pts: 120 }) → „Corect! +120”
export function t(key, params = {}) {
  const s = STRINGS[lang][key] ?? STRINGS.ro[key] ?? key;
  return s.replace(/\{(\w+)\}/g, (_, k) => (k in params ? String(params[k]) : `{${k}}`));
}

// Mesajele de eroare vin de la server (Worker-ul Cloudflare / serverul Node.js) în română.
// În engleză le traducem aici; un mesaj necunoscut rămâne cum a venit.
const SERVER_ERRORS_EN = {
  'Scrie un nume pentru clasament.': 'Enter a name for the leaderboard.',
  'Numele conține caractere nepermise.': 'The name contains characters that aren’t allowed.',
  'Numele nu este potrivit pentru clasament. Alege alt nume.': 'That name isn’t suitable for the leaderboard. Please choose another.',
  'Date lipsă.': 'Missing data.',
  'Sesiunea de joc a expirat sau a fost deja salvată. Joacă din nou.': 'The game session has expired or was already saved. Play again.',
  'Scor invalid.': 'Invalid score.',
  'Sesiunea de joc nu este completă.': 'The game session is incomplete.',
  'Răspuns invalid.': 'Invalid answer.',
  'Scorul nu corespunde răspunsurilor.': 'The score doesn’t match the answers.',
  'Timpii răspunsurilor nu corespund sesiunii.': 'The answer times don’t match the session.',
  'Cerere invalidă.': 'Invalid request.',
  'Continent necunoscut.': 'Unknown continent.',
  'Mod de joc necunoscut.': 'Unknown game mode.',
  'Scorul acestui joc a fost deja salvat.': 'This game’s score has already been saved.',
  'Sesiune necunoscută sau expirată.': 'Unknown or expired session.',
  'Cerere prea mare.': 'Request too large.',
  'Prea multe cereri. Încearcă peste un minut.': 'Too many requests. Try again in a minute.',
  'Clasamentul nu poate fi citit acum.': 'The leaderboard can’t be read right now.',
  'Scorul nu a putut fi salvat acum. Încearcă din nou.': 'The score couldn’t be saved right now. Please try again.',
  'Prea multe scoruri salvate în același timp. Încearcă din nou.': 'Too many scores saved at the same time. Please try again.',
  'Eroare la server.': 'Server error.',
  'Eroare internă.': 'Internal error.',
  'Origine nepermisă.': 'Origin not allowed.',
};
export function serverMessage(msg) {
  if (!msg || lang !== 'en') return msg;
  if (SERVER_ERRORS_EN[msg]) return SERVER_ERRORS_EN[msg];
  const m = /^Numele poate avea cel mult (\d+) caractere\.$/.exec(msg);
  return m ? `The name can have at most ${m[1]} characters.` : msg;
}

// Formatul numerelor și datelor după limbă
export const locale = () => (lang === 'en' ? 'en-GB' : 'ro-RO');

// Numele unei țări și al capitalei ei în limba aleasă
export const countryName = (c) => (lang === 'en' ? c.en || c.ro : c.ro);
export const capitalName = (code) => {
  const ro = CAPITALS[code] ?? OTHER_CAPITALS[code];
  if (!ro) return undefined;
  return lang === 'en' ? CAPITALS_EN_DIFF[code] ?? ro : ro;
};

// Înlocuiește textele fixe din pagină (elementele cu data-i18n / data-i18n-attr)
export function applyStatic(doc = document) {
  syncUrl();
  doc.documentElement.lang = lang;
  doc.title = t('doc.title');
  const meta = (sel, value) => doc.querySelector(sel)?.setAttribute(sel.startsWith('link') ? 'href' : 'content', value);
  meta('meta[name="description"]', t('doc.description'));
  meta('link[rel="canonical"]', pageUrl(lang));
  meta('meta[property="og:url"]', pageUrl(lang));
  meta('meta[property="og:title"]', t('doc.title'));
  meta('meta[property="og:description"]', t('doc.description'));
  meta('meta[property="og:locale"]', lang === 'en' ? 'en_GB' : 'ro_RO');
  meta('meta[property="og:locale:alternate"]', lang === 'en' ? 'ro_RO' : 'en_GB');
  doc.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  doc.querySelectorAll('[data-i18n-attr]').forEach((el) => {
    for (const pair of el.dataset.i18nAttr.split(';')) {
      const [attr, key] = pair.split(':').map((s) => s.trim());
      if (attr && key) el.setAttribute(attr, t(key));
    }
  });
}
