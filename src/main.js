import { select } from 'd3-selection';
import { zoom as d3zoom, zoomIdentity } from 'd3-zoom';
import 'd3-transition';
import { feature } from 'topojson-client';
import topo from 'world-atlas/countries-50m.json';
import COUNTRIES from './data/countries.json';
import {
  MAX_WRONG, pointsFor, NAME_MAX_LENGTH, REGIONS, DEFAULT_REGION, MODES, DEFAULT_MODE, questionsFor, poolFor,
} from './config.js';
import { WIDTH, HEIGHT, featureKey, pathFor } from './geo.js';
import { fetchLeaderboard, submitScore, createGame, reportFinished } from './leaderboard.js';
import { isInappropriateName } from './moderation.js';
import { loadTrivia, pickQuestion } from './trivia.js';
import { LANGS, lang, setLang, t, locale, countryName, capitalName, applyStatic, serverMessage } from './i18n.js';
import './style.css';

// ---------------------------------------------------------------------------
// Harta
// ---------------------------------------------------------------------------
const features = feature(topo, topo.objects.countries).features;
const byKey = new Map(COUNTRIES.map((c) => [c.key, c]));
const regionOf = (f) => byKey.get(featureKey(f))?.region;
const pools = Object.fromEntries(Object.keys(REGIONS).map((r) => [r, poolFor(COUNTRIES, r)]));

const $ = (id) => document.getElementById(id);
const svg = select('#map').attr('viewBox', `0 0 ${WIDTH} ${HEIGHT}`);
const root = svg.append('g');

// Harta se desenează la mărimea reală a ecranului: continentul ales umple tot spațiul liber
// de sub bara de joc, oricât de îngust (telefon în portret) sau de lat ar fi ecranul.
// Așa toate țările continentului se văd de la început, fără zoom.
let view = { w: WIDTH, h: HEIGHT };
let lastHudBottom = 0; // ultima înălțime măsurată a barei de joc (cât e ascunsă, n-o putem măsura)
function measureView() {
  const node = svg.node();
  const w = node.clientWidth || WIDTH;
  const h = node.clientHeight || HEIGHT;
  const hud = $('hud');
  if (!hud.hidden && hud.offsetHeight) lastHudBottom = hud.offsetTop + hud.offsetHeight;
  const narrow = w < 640;
  const hudBottom = lastHudBottom || (narrow ? 130 : 150);
  const pad = {
    top: hudBottom + 10,
    // Pe ecranele late lăsăm loc în dreapta pentru butoanele de zoom
    right: narrow ? 10 : 70,
    bottom: narrow ? 14 : 20,
    left: narrow ? 10 : 20,
  };
  return { w, h, pad };
}

// Ce încadrăm pe ecran: doar țările din joc ale continentului, nu tot dreptunghiul lui
// (colțurile dreptunghiului ies mult în afară și micșorează harta). Din țările cu teritorii
// departe (Franța cu Guyana, Țările de Jos cu insulele din Caraibe) păstrăm doar bucățile
// aflate în zona continentului.
function fitShape(regionId, playable) {
  if (regionId === 'world') return undefined;
  const bbox = REGIONS[regionId].bbox;
  const inside = ([lon, lat]) => !bbox || (lon >= bbox[0] && lon <= bbox[2] && lat >= bbox[1] && lat <= bbox[3]);
  const polygons = [];
  for (const f of features) {
    if (!playable.has(featureKey(f))) continue;
    const g = f.geometry;
    const parts = g.type === 'MultiPolygon' ? g.coordinates : g.type === 'Polygon' ? [g.coordinates] : [];
    for (const p of parts) {
      const ring = p[0];
      const c = ring.reduce(([a, b], [x, y]) => [a + x / ring.length, b + y / ring.length], [0, 0]);
      if (inside(c)) polygons.push(p);
    }
  }
  return polygons.length ? { type: 'MultiPolygon', coordinates: polygons } : undefined;
}

// Desenează harta pentru un continent. Se poate da click doar pe țările din joc:
// cele din afara continentului și cele prea mici rămân estompate.
let mapPath; // proiecția hărții desenate acum (folosită ca să centrăm o țară)
function drawMap(regionId) {
  const { w, h, pad } = measureView();
  view = { w, h };
  svg.attr('viewBox', `0 0 ${w} ${h}`);
  zoomBehavior.translateExtent([[-150, -150], [w + 150, h + 150]]);
  const playable = new Set(pools[regionId].map((c) => c.key));
  const path = pathFor(regionId, features, regionOf, { width: w, height: h, pad, fitTo: fitShape(regionId, playable) });
  mapPath = path;
  root.selectAll('*').remove();
  root.append('path').attr('class', 'sphere').attr('d', path({ type: 'Sphere' }));
  root
    .append('g')
    .selectAll('path')
    .data(features)
    .join('path')
    .attr('class', (f) => (playable.has(featureKey(f)) ? 'country' : 'country other'))
    .attr('data-key', featureKey)
    .attr('d', path);
  svg.call(zoomBehavior.transform, homeTransform());
}

// Când se schimbă mărimea ecranului (telefonul întors, fereastra redimensionată) harta se
// redesenează, păstrând țările deja găsite. Bara de adrese a browserului de pe telefon, care
// apare și dispare la derulare, schimbă puțin înălțimea: atunci harta rămâne cum e.
let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    const node = svg.node();
    const w = node.clientWidth;
    const h = node.clientHeight;
    if (!w || !h || (w === view.w && Math.abs(h - view.h) < view.h * 0.15)) return;
    const shown = game ? game.region : region;
    drawMap(shown);
    if (game && !game.finished) {
      enablePlayable();
      for (const key of game.correct) nodesFor(key).classed('correct', true);
    }
  }, 200);
});

const nodesFor = (key) => root.selectAll(`[data-key="${CSS.escape(String(key))}"]`);
const playableNodes = () => root.selectAll('.country:not(.other)');
// O țară cerută de server trebuie să poată fi nimerită, chiar dacă versiunea asta a jocului n-o mai
// folosește (de exemplu, o țară pusă în EXCLUDED înainte să fie actualizat Worker-ul).
function enablePlayable() {
  for (const c of game.queue) nodesFor(c.key).classed('other', false);
  playableNodes().classed('playable', true);
}

// ---------------------------------------------------------------------------
// Zoom
// ---------------------------------------------------------------------------
const zoomBehavior = d3zoom()
  .scaleExtent([1, 40])
  .translateExtent([[-150, -150], [WIDTH + 150, HEIGHT + 150]])
  .clickDistance(5)
  .on('zoom', (event) => root.attr('transform', event.transform));
svg.call(zoomBehavior).on('dblclick.zoom', null);
$('zoom-in').addEventListener('click', () => svg.transition().duration(250).call(zoomBehavior.scaleBy, 1.8));
$('zoom-out').addEventListener('click', () => svg.transition().duration(250).call(zoomBehavior.scaleBy, 1 / 1.8));
$('zoom-reset').addEventListener('click', () => svg.transition().duration(400).call(zoomBehavior.transform, homeTransform()));

// Poziția de pornire: harta nemărită, pentru că e deja potrivită pe mărimea ecranului
function homeTransform() {
  return zoomIdentity;
}

// ---------------------------------------------------------------------------
// Interfață
// ---------------------------------------------------------------------------
const ui = {
  hud: $('hud'),
  prompt: $('prompt-name'),
  progress: $('stat-progress'),
  value: $('stat-value'),
  time: $('stat-time'),
  score: $('stat-score'),
  toast: $('toast'),
  toastText: $('toast-text'),
  toastIcon: $('toast-icon'),
  progressFill: $('progress-fill'),
  hoverName: $('hover-name'),
  start: $('screen-start'),
  end: $('screen-end'),
  board: $('screen-board'),
  hudCaption: $('hud-caption'),
};

// Continentul ales (ținut minte în browser)
let region = loadRegion();
function loadRegion() {
  try {
    const r = localStorage.getItem('country-founder:region');
    return r && Object.hasOwn(REGIONS, r) ? r : DEFAULT_REGION;
  } catch {
    return DEFAULT_REGION;
  }
}
// Modul de joc ales: „countries” (numele țării) sau „capitals” (numele capitalei)
let mode = loadMode();
function loadMode() {
  try {
    const m = localStorage.getItem('country-founder:mode');
    return m && Object.hasOwn(MODES, m) ? m : DEFAULT_MODE;
  } catch {
    return DEFAULT_MODE;
  }
}
function setMode(m) {
  mode = m;
  try {
    localStorage.setItem('country-founder:mode', m);
  } catch {
    /* stocarea poate fi indisponibilă */
  }
}
// La modul „Capitală”: „Ungaria, care are capitala Budapesta” în mesaje și „Ungaria, capitala
// Budapesta” în etichete scurte (numele la hover, lista de la final). La modul „Țara”: doar „Ungaria”.
// Numele țării și al capitalei sunt în limba aleasă (vezi src/i18n.js).
const withCapital = (c, m, short = false) => {
  const cap = m === 'capitals' && capitalName(c.code);
  const country = countryName(c);
  if (!cap) return country;
  return t(short ? 'game.withCapitalShort' : 'game.withCapital', { country, capital: cap });
};
const regionLabel = (r) => t(`region.${r}`);
const BOARD_SUFFIX_KEY = { capitals: 'board.capitalsSuffix', trivia: 'board.triviaSuffix' };
const boardLabel = (r, m) => `${regionLabel(r)}${BOARD_SUFFIX_KEY[m] ? t(BOARD_SUFFIX_KEY[m]) : ''}`;
// Eticheta mică de deasupra întrebării: „Găsește”, „Capitală” sau „Trivia”
const MODE_CAPTION_KEY = { countries: 'hud.find', capitals: 'hud.capital', trivia: 'hud.trivia' };
const modeCaption = (m) => t(MODE_CAPTION_KEY[m] ?? 'hud.find');

// Textul întrebării: numele țării, numele capitalei sau o întrebare de trivia aleasă la
// întâmplare dintre cele ale țării (în limba aleasă)
function questionText(c, m) {
  if (m === 'capitals') return capitalName(c.code);
  if (m === 'trivia') {
    const q = pickQuestion(game?.trivia, c.code);
    if (q) return lang === 'en' ? q[1] : q[0];
  }
  return countryName(c);
}

function setRegion(r) {
  region = r;
  try {
    localStorage.setItem('country-founder:region', r);
  } catch {
    /* stocarea poate fi indisponibilă */
  }
}

const fmt = (n) => n.toLocaleString(locale());

// Data și ora unui scor, în fusul orar al jucătorului: „15.12.2026, 14:07” (ora în format 24h)
const pad2 = (n) => String(n).padStart(2, '0');
function scoreWhen(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return `${d.toLocaleDateString(locale())}, ${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
}

// Timpul total al unui joc, la miime: „18,437 s” sau „1:05,123”
function fmtTime(ms) {
  const whole = Math.floor(ms / 1000);
  const frac = `${lang === 'en' ? '.' : ','}${String(ms % 1000).padStart(3, '0')}`;
  return whole < 60 ? `${whole}${frac} s` : `${Math.floor(whole / 60)}:${pad2(whole % 60)}${frac}`;
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);
}

function show(screen) {
  for (const s of [ui.start, ui.end, ui.board]) s.hidden = s !== screen;
  ui.hud.hidden = screen !== null;
}

// Mesajele: „Corect!” apare jos; greșelile și răspunsul arătat apar în centrul ecranului
const TOAST_ICONS = { good: '#i-check', bad: '#i-xmark', info: '#i-forward' };
// Cardurile din mijloc (greșeala, țara arătată) nu acoperă bara de joc: când întrebarea e lungă
// și bara e înaltă, coboară sub ea. Altfel rămân la locul din CSS. (top = centrul cardului)
function placeBelowHud(card) {
  card.style.top = '';
  if (ui.hud.hidden) return;
  const half = card.offsetHeight / 2;
  const below = ui.hud.offsetTop + ui.hud.offsetHeight + 12 + half;
  const lowest = window.innerHeight - half - 12;
  const top = Math.min(below, lowest);
  if (top > card.offsetTop) card.style.top = `${top}px`;
}

function toast(text, kind, ms = 1700) {
  const place = kind === 'good' ? 'bottom' : 'center';
  ui.toastText.textContent = text;
  ui.toastIcon.setAttribute('href', TOAST_ICONS[kind] || '#i-check');
  ui.toast.className = `toast material ${place} ${kind}`;
  if (place === 'center') placeBelowHud(ui.toast);
  else ui.toast.style.top = '';
  void ui.toast.offsetWidth; // repornește animația dacă mesajul se schimbă rapid
  ui.toast.classList.add('show');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => ui.toast.classList.remove('show'), ms);
}

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const animate = (ms) => (reduceMotion() ? svg : svg.transition().duration(ms));

// Mută și mărește harta astfel încât țara să ajungă în centrul ecranului,
// puțin sub mesajul din centru, ca să nu fie acoperită de el
function focusCountry(key) {
  const f = features.find((x) => featureKey(x) === key);
  if (!f || !mapPath) return;
  // Pentru țările din mai multe bucăți (Franța cu teritoriile de peste mări, Norvegia cu
  // insulele) centrăm partea principală, adică poligonul cel mai mare de pe hartă
  let shape = f;
  if (f.geometry.type === 'MultiPolygon') {
    const parts = f.geometry.coordinates.map((coordinates) => ({ type: 'Polygon', coordinates }));
    shape = parts.reduce((best, p) => (mapPath.area(p) > mapPath.area(best) ? p : best));
  }
  const [[x0, y0], [x1, y1]] = mapPath.bounds(shape);
  const home = homeTransform();
  // O țară uriașă (de ex. Rusia) se vede deja întreagă: harta rămâne pe loc
  const { w, h } = view;
  if (!Number.isFinite(x0 + y0 + x1 + y1) || x1 - x0 > w * 0.7 || y1 - y0 > h * 0.7) {
    animate(600).call(zoomBehavior.transform, home);
    return;
  }
  const fit = 0.26 / Math.max((x1 - x0) / w, (y1 - y0) / h, 0.004);
  const k = Math.max(home.k, Math.min(8, fit)); // maxim ×8, ca să rămână vecinii în imagine
  const target = zoomIdentity
    .translate(w / 2, h * 0.68)
    .scale(k)
    .translate(-(x0 + x1) / 2, -(y0 + y1) / 2);
  animate(750).call(zoomBehavior.transform, target);
}

// Numărătoare animată pentru scorul final
function countUp(el, to) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || to === 0) return (el.textContent = fmt(to));
  const start = performance.now();
  const dur = 900;
  const step = (now) => {
    const p = Math.min(1, (now - start) / dur);
    el.textContent = fmt(Math.round(to * (1 - (1 - p) ** 3)));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

// ---------------------------------------------------------------------------
// Jocul
// ---------------------------------------------------------------------------
let game = null;

function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const BY_CODE = new Map(COUNTRIES.map((c) => [c.code, c]));
let starting = false;

async function startGame() {
  if (starting) return; // evităm două jocuri pornite prin dublu click
  starting = true;
  const startButtons = ['btn-start', 'btn-again', 'btn-board-play'].map($);
  startButtons.forEach((b) => (b.disabled = true));
  const playMode = mode;
  let id = null;
  let queue;
  let trivia = null;
  try {
    // La modul „Trivia”, întrebările se descarcă din public/trivia.json (o singură dată)
    if (playMode === 'trivia') trivia = await loadTrivia();
    // Pe hartă se poate da click pe toate țările, ca la modul „Țara”
    const pool = poolFor(COUNTRIES, region, playMode, new Set(trivia ? Object.keys(trivia) : []));
    // Cu server: serverul alege țările, ca scorul să poată fi verificat la salvare
    const session = await createGame(region, playMode);
    if (session) {
      id = session.id;
      queue = session.codes.map((code) => BY_CODE.get(code));
      if (queue.some((c) => !c)) throw new Error(t('game.badServer'));
    } else {
      queue = shuffle(pool.slice()).slice(0, questionsFor(region, pool.length)); // fără server: clasament local
    }
  } catch (err) {
    toast(serverMessage(err.message) || t('game.startFailed'), 'bad');
    return;
  } finally {
    starting = false;
    startButtons.forEach((b) => (b.disabled = false));
  }
  if (game) game.finished = true; // la „Repornește”: jocul vechi se oprește
  cancelIntro();
  ui.toast.classList.remove('show');
  closeMistake({ silent: true });
  game = {
    id,
    trivia, // întrebările de trivia (doar la modul „Trivia”)
    region,
    mode: playMode,
    queue,
    index: -1,
    score: 0,
    answers: [], // { code, found, wrong, seconds, ms } — trimise serverului pentru verificare
    correct: new Set(),
    wrong: 0,
    startedAt: 0, // cronometrul pentru puncte: pornește când numele a ajuns sus
    shownAt: 0, // timpul real, pentru departajare: pornește când apare întrebarea
    locked: false,
    finished: false,
    submitted: false,
  };
  ui.score.textContent = '0';
  ui.hudCaption.textContent = `${regionLabel(region)} · ${modeCaption(playMode)}`;
  $('map-caption').textContent = ui.hudCaption.textContent;
  $('map-caption').hidden = playMode !== 'trivia';
  ui.hud.dataset.mode = playMode; // întrebările de trivia sunt mai lungi: alt font (vezi style.css)
  show(null); // întâi bara de joc, ca harta să fie potrivită în spațiul de sub ea
  drawMap(region);
  enablePlayable();
  nextQuestion();
  requestAnimationFrame(tick);
}

function nextQuestion() {
  game.index++;
  if (game.index >= game.queue.length) return finishGame();
  const c = game.queue[game.index];
  game.wrong = 0;
  ui.progress.textContent = `${game.index + 1}/${game.queue.length}`;
  ui.progressFill.style.width = `${(game.index / game.queue.length) * 100}%`;
  // Cât timp numele e în mijlocul ecranului, cronometrul stă pe 0 și clickurile pe hartă nu
  // contează (harta se poate totuși muta și mări). Cronometrul pornește când numele a ajuns sus.
  game.locked = true;
  game.startedAt = null;
  game.pausedAt = null;
  updateValue();
  const g = game;
  const name = questionText(c, game.mode);
  game.shownAt = performance.now();
  playIntro(name, modeCaption(game.mode), game.mode === 'trivia', () => {
    if (game !== g || g.finished) return;
    g.startedAt = performance.now();
    g.locked = false;
  });
}

// ---------------------------------------------------------------------------
// Întrebarea apare întâi mare, în mijlocul ecranului, apoi zboară în bara de sus
// ---------------------------------------------------------------------------
const intro = { box: $('intro'), name: $('intro-name'), caption: $('intro-caption'), scrim: $('intro-scrim'), token: 0 };
const INTRO_IN_MS = 260;
const INTRO_HOLD_MS = 750;
const INTRO_HOLD_LONG_MS = 1500;
const INTRO_FLY_MS = 480;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

function cancelIntro() {
  intro.token++;
  intro.onDone = null;
  intro.box.getAnimations({ subtree: true }).forEach((a) => a.cancel());
  intro.box.hidden = true;
  ui.prompt.style.visibility = '';
}

// Termină animația pe loc (de ex. la un click pe hartă cât numele e încă în centru):
// numele sare direct în bara de sus și cronometrul pornește acum
function finishIntro() {
  const done = intro.onDone;
  if (!done) return false;
  cancelIntro();
  done();
  return true;
}

async function playIntro(text, caption, long, onDone) {
  cancelIntro();
  intro.onDone = onDone;
  const token = intro.token;
  const alive = () => token === intro.token;
  // Numele din bara de sus e pus de la început (ascuns), ca să știm unde trebuie să ajungă
  ui.prompt.textContent = text;
  ui.prompt.style.visibility = 'hidden';
  intro.caption.textContent = caption;
  intro.name.textContent = text;
  intro.name.classList.toggle('long', long);
  intro.box.hidden = false;
  let size;
  if (long) {
    // Întrebarea de trivia: pe mai multe rânduri, cât să ocupe cel mult jumătate din ecran
    size = Math.min(36, Math.max(24, window.innerWidth / 14));
    intro.name.style.fontSize = `${size}px`;
    while (intro.name.scrollHeight > intro.box.clientHeight * 0.45 && size > 16) {
      size -= 2;
      intro.name.style.fontSize = `${size}px`;
    }
  } else {
    // Numele mare încape pe o singură linie: micșorăm literele la numele lungi
    size = Math.min(52, Math.max(30, window.innerWidth / 9));
    intro.name.style.fontSize = `${size}px`;
    const maxWidth = intro.box.clientWidth * 0.9;
    while (intro.name.scrollWidth > maxWidth && size > 18) {
      size -= 2;
      intro.name.style.fontSize = `${size}px`;
    }
  }
  // O întrebare se citește mai greu decât un nume: stă puțin mai mult în centru
  const hold = long ? INTRO_HOLD_LONG_MS : INTRO_HOLD_MS;

  if (reduceMotion()) {
    await wait(hold);
  } else {
    const appear = { duration: INTRO_IN_MS, easing: 'cubic-bezier(0.2, 0.9, 0.3, 1.2)' };
    intro.name.animate(
      [
        { opacity: 0, transform: 'scale(0.8)', transformOrigin: '50% 50%' },
        { opacity: 1, transform: 'scale(1)', transformOrigin: '50% 50%' },
      ],
      appear,
    );
    intro.caption.animate([{ opacity: 0 }, { opacity: 1 }], { duration: INTRO_IN_MS });
    intro.scrim.animate([{ opacity: 0 }, { opacity: 1 }], { duration: INTRO_IN_MS });
    await wait(INTRO_IN_MS + hold);
    if (!alive()) return;
    // Zborul: de la numele mare din centru până la locul lui din bara de sus
    const from = intro.name.getBoundingClientRect();
    const to = ui.prompt.getBoundingClientRect();
    const scale = parseFloat(getComputedStyle(ui.prompt).fontSize) / size;
    const fly = { duration: INTRO_FLY_MS, easing: 'cubic-bezier(0.55, 0, 0.25, 1)', fill: 'forwards' };
    const moved = `translate(${to.left - from.left}px, ${to.top - from.top}px) scale(${scale})`;
    // Întrebarea lungă se împarte altfel pe rânduri sus, deci se estompează în timp ce zboară,
    // iar textul din bară apare treptat în locul ei
    const flight = intro.name.animate(
      long ? [{ transform: 'none', opacity: 1 }, { transform: moved, opacity: 0 }] : [{ transform: 'none' }, { transform: moved }],
      fly,
    );
    if (long) {
      ui.prompt.style.visibility = '';
      ui.prompt.animate([{ opacity: 0 }, { opacity: 0, offset: 0.4 }, { opacity: 1 }], { duration: INTRO_FLY_MS });
    }
    intro.caption.animate([{ opacity: 1 }, { opacity: 0 }], { ...fly, duration: INTRO_FLY_MS / 2 });
    intro.scrim.animate([{ opacity: 1 }, { opacity: 0 }], fly);
    try {
      await flight.finished;
    } catch {
      return; // animația a fost oprită (joc nou sau înapoi la meniu)
    }
  }
  if (alive()) finishIntro();
}

// Timpul de răspuns, la sutimi (exact cum îl primește serverul); 0 cât timp cronometrul așteaptă
// Cât timp e deschisă fereastra de greșeală, cronometrul stă pe loc (vezi pauseClock / resumeClock)
const elapsed = () => {
  if (game.startedAt === null) return 0;
  const now = game.pausedAt ?? performance.now();
  return Math.round((now - game.startedAt) / 10) / 100;
};
// Timpul real de la apariția întrebării, în miimi: departajează scorurile egale
const realMs = () => Math.round((game.pausedAt ?? performance.now()) - game.shownAt);
function pauseClock() {
  if (game.startedAt !== null && game.pausedAt == null) game.pausedAt = performance.now();
}
function resumeClock() {
  if (game.pausedAt == null) return;
  const pause = performance.now() - game.pausedAt; // timpul de pauză nu se pune la socoteală
  game.startedAt += pause;
  game.shownAt += pause;
  game.pausedAt = null;
}
// Serverul nu acceptă răspunsuri corecte mai rapide de 0,25 s
const MIN_ANSWER_SECONDS = 0.25;

// Cronometrul din bara de joc: timpul și valoarea țării, care scade cu fiecare clipă
function tick() {
  if (!game || game.finished) return;
  if (!game.locked) updateValue();
  requestAnimationFrame(tick);
}

// Cât valorează țara curentă (scade la fiecare greșeală)
function updateValue() {
  const secs = elapsed();
  ui.time.textContent = `${secs.toFixed(1)}s`;
  ui.value.textContent = `+${fmt(pointsFor(secs, game.wrong))}`;
}

// Răspunsul: cu mouse-ul la click; pe telefon/tabletă direct la ridicarea degetului.
// Pe telefon nu ne bazăm pe „click”: Safari pe iPhone îl trimite uneori abia la a doua
// atingere (prima doar „trece cu mouse-ul” peste țară și o face gri).
function tryAnswer(target) {
  const el = target?.closest?.('.playable');
  if (!el || !game || game.finished) return;
  // Un click cât numele e încă în mijlocul ecranului contează: animația se termină pe loc,
  // iar răspunsul are timpul minim (cronometrul pornea oricum abia după animație)
  finishIntro();
  if (game.locked) return;
  answer(el.getAttribute('data-key'));
}

const TAP_MAX_MOVE = 10; // px: dacă degetul s-a mișcat mai mult, harta a fost trasă, nu atinsă
const TAP_MAX_MS = 700;
const touches = new Map(); // degetele de pe ecran: id → { x, y, at }
let multiTouch = false; // două degete = zoom, nu răspuns
let ignoreClickUntil = 0;
root.on('pointerdown', (event) => {
  if (event.pointerType === 'mouse') return;
  touches.set(event.pointerId, { x: event.clientX, y: event.clientY, at: event.timeStamp });
  if (touches.size > 1) multiTouch = true;
});
root.on('pointerup', (event) => {
  if (event.pointerType === 'mouse') return;
  const start = touches.get(event.pointerId);
  touches.delete(event.pointerId);
  const wasMulti = multiTouch;
  if (touches.size === 0) multiTouch = false;
  if (!start || wasMulti) return;
  const moved = Math.hypot(event.clientX - start.x, event.clientY - start.y);
  if (moved > TAP_MAX_MOVE || event.timeStamp - start.at > TAP_MAX_MS) return;
  ignoreClickUntil = performance.now() + 800; // „click”-ul care vine după atingere nu mai contează
  // Țara de sub deget la ridicare (degetul poate fi alunecat puțin)
  tryAnswer(document.elementFromPoint(event.clientX, event.clientY) || event.target);
});
root.on('pointercancel', (event) => {
  touches.delete(event.pointerId);
  if (touches.size === 0) multiTouch = false;
});
root.on('click', (event) => {
  if (performance.now() < ignoreClickUntil) return;
  tryAnswer(event.target);
});

function answer(key) {
  const target = game.queue[game.index];
  if (key === target.key) {
    // „secs”, nu „t”: t(...) e funcția de traducere
    const secs = Math.max(elapsed(), MIN_ANSWER_SECONDS);
    const pts = pointsFor(secs, game.wrong);
    game.score += pts;
    game.correct.add(key);
    game.answers.push({ code: target.code, found: true, wrong: game.wrong, seconds: secs, ms: Math.max(realMs(), MIN_ANSWER_SECONDS * 1000) });
    ui.score.textContent = fmt(game.score);
    nodesFor(key).classed('correct', true);
    toast(t('game.correct', { pts: fmt(pts) }), 'good');
    game.locked = true;
    const g = game;
    setTimeout(() => game === g && !g.finished && nextQuestion(), 450);
    return;
  }
  if (game.correct.has(key)) return; // click pe o țară deja ghicită: nu contează
  game.wrong++;
  updateValue(); // timpul și valoarea, înainte de pauză
  pauseClock();
  game.locked = true;
  const g = game;
  const wrongNodes = nodesFor(key).classed('wrong', true); // țara greșită rămâne roșie până închizi fereastra
  const clicked = byKey.get(key);
  if (game.wrong >= MAX_WRONG) {
    reveal({ auto: false });
    showMistake(
      chosenText(clicked, game.mode),
      t('game.hereIs', { name: withCapital(target, game.mode) }),
      () => {
        wrongNodes.classed('wrong', false);
        if (game === g && !g.finished) endReveal(g);
      },
    );
  } else {
    const left = MAX_WRONG - game.wrong;
    showMistake(
      chosenText(clicked, game.mode),
      left === 1 ? t('game.tryAgain1') : t('game.tryAgainN', { n: left }),
      () => {
        wrongNodes.classed('wrong', false);
        if (game !== g || g.finished) return;
        resumeClock();
        g.locked = false;
      },
    );
  }
}

// Ce a ales jucătorul: „Ai ales Austria, care are capitala Viena.” la modul „Capitală”
function chosenText(c, m) {
  return m === 'capitals' && capitalName(c.code)
    ? t('game.youChose', { name: withCapital(c, m) })
    : t('game.thisIs', { name: countryName(c) });
}

// Fereastra de greșeală: rămâne deschisă până dai click/atingi oriunde pe ecran (sau apeși
// Enter, Spațiu ori Esc); cât e deschisă, cronometrul stă pe loc
const mistake = { box: $('mistake'), onClose: null };
const isTouch = () => window.matchMedia('(pointer: coarse)').matches;
function showMistake(title, text, onClose) {
  ui.toast.classList.remove('show');
  $('mistake-title').textContent = title;
  $('mistake-text').textContent = text;
  $('mistake-hint').textContent = t(isTouch() ? 'mistake.hintTouch' : 'mistake.hintClick');
  mistake.onClose = onClose;
  mistake.box.hidden = false;
  placeBelowHud($('mistake-box'));
  $('mistake-box').focus({ preventScroll: true });
}
function closeMistake({ silent = false } = {}) {
  if (mistake.box.hidden) return;
  mistake.box.hidden = true;
  const done = mistake.onClose;
  mistake.onClose = null;
  if (!silent) done?.();
}
// Stratul acoperă tot ecranul, așa că clickul care închide fereastra nu ajunge la hartă
mistake.box.addEventListener('click', (e) => {
  e.preventDefault();
  e.stopPropagation();
  // „Click”-ul trimis de browser după atingerea care a deschis fereastra n-o închide pe loc
  if (performance.now() < ignoreClickUntil) return;
  closeMistake();
});
document.addEventListener('keydown', (e) => {
  if (mistake.box.hidden || !['Escape', 'Enter', ' '].includes(e.key)) return;
  e.preventDefault();
  closeMistake();
});

// Arată țara corectă: harta o aduce în centru și țara clipește. La „Sari peste” harta revine
// singură la tot continentul; după 3 greșeli, abia când închizi fereastra de greșeală.
const REVEAL_MS = 2600;
function reveal({ auto = true } = {}) {
  const target = game.queue[game.index];
  const g = game;
  game.locked = true;
  game.answers.push({ code: target.code, found: false, wrong: game.wrong, ms: realMs() });
  focusCountry(target.key);
  nodesFor(target.key).classed('reveal', true);
  if (auto) setTimeout(() => game === g && !g.finished && endReveal(g), REVEAL_MS);
}
function endReveal(g) {
  nodesFor(g.queue[g.index].key).classed('reveal', false);
  animate(600).call(zoomBehavior.transform, homeTransform());
  nextQuestion();
}

$('btn-skip').addEventListener('click', () => {
  if (!game || game.finished) return;
  finishIntro();
  if (game.locked) return;
  toast(t('game.hereIs', { name: withCapital(game.queue[game.index], game.mode) }), 'info', REVEAL_MS);
  reveal();
});

// Numele apare la hover doar pe țările deja ghicite (altfel jocul ar fi prea ușor)
// Doar pentru mouse: pe telefon, o schimbare la „hover” l-ar face pe Safari să ceară două atingeri
root.on('pointermove', (event) => {
  if (event.pointerType !== 'mouse') return;
  const el = event.target.closest('.correct');
  if (!el) return ui.hoverName.classList.remove('show');
  const wrap = ui.hoverName.parentElement.getBoundingClientRect();
  ui.hoverName.textContent = withCapital(byKey.get(el.getAttribute('data-key')), game?.mode ?? mode, true);
  ui.hoverName.style.left = `${event.clientX - wrap.left}px`;
  ui.hoverName.style.top = `${event.clientY - wrap.top}px`;
  ui.hoverName.classList.add('show');
});
root.on('pointerleave', () => ui.hoverName.classList.remove('show'));

// ---------------------------------------------------------------------------
// Final de joc + clasament
// ---------------------------------------------------------------------------
function finishGame() {
  game.finished = true;
  game.locked = true;
  reportFinished(game.id);
  playableNodes().classed('playable', false);

  const total = game.queue.length;
  const hits = game.answers.filter((a) => a.found);
  const mistakes = game.answers.reduce((s, a) => s + a.wrong, 0);
  const firstTry = hits.filter((a) => a.wrong === 0).length;
  const missed = game.queue.filter((c) => !game.correct.has(c.key));

  ui.progressFill.style.width = '100%';
  countUp($('end-score'), game.score);
  $('end-correct').textContent = `${hits.length}/${total}`;
  $('end-accuracy').textContent = `${Math.round((firstTry / total) * 100)}%`;
  $('end-mistakes').textContent = String(mistakes);
  const times = hits.map((a) => a.seconds);
  $('end-avg').textContent = times.length ? `${(times.reduce((x, y) => x + y, 0) / times.length).toFixed(1)}s` : '–';
  $('end-missed').innerHTML = missed.length
    ? `<b>${escapeHtml(t('end.practice'))}</b> ${missed.map((c) => escapeHtml(withCapital(c, game.mode, true))).join('; ')}`
    : t('end.perfect');
  $('end-rank').textContent = '';
  $('save-error').textContent = '';
  $('save-form').hidden = false;
  $('btn-save').disabled = false;
  $('player-name').value = loadName();
  $('end-board').innerHTML = '';
  show(ui.end);
  setTimeout(() => $('player-name').focus(), 50);
}

$('save-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!game || game.submitted) return;
  const name = $('player-name').value.trim().slice(0, NAME_MAX_LENGTH);
  if (!name) return $('player-name').focus();
  // Verificare imediată (serverul verifică oricum din nou)
  if (isInappropriateName(name)) {
    $('save-error').textContent = t('end.badName');
    return $('player-name').select();
  }
  $('save-error').textContent = '';
  saveName(name);
  $('btn-save').disabled = true;
  try {
    const res = await submitScore({ gameId: game.id, name, score: game.score, answers: game.answers, region: game.region, mode: game.mode });
    game.submitted = true;
    $('save-form').hidden = true;
    $('end-rank').textContent = t('end.rank', {
      rank: res.rank,
      total: res.total,
      board: boardLabel(game.region, game.mode),
      local: res.local ? t('end.rankLocal') : '',
    });
    renderBoard($('end-board'), res.top, res.id, res.local);
  } catch (err) {
    $('btn-save').disabled = false;
    $('save-error').textContent = serverMessage(err.message) || t('end.saveFailed');
  }
});

function renderBoard(container, rows, highlightId, local) {
  const note = local ? `<p class="board-note">${escapeHtml(t('board.localNote'))}</p>` : '';
  if (!rows.length) {
    container.innerHTML = note + `<p class="empty">${escapeHtml(t('board.empty'))}</p>`;
    return;
  }
  container.innerHTML =
    note +
    `<ol class="board">${rows
      .map(
        (r, i) => `<li class="${r.id === highlightId ? 'me' : ''}">
          <span class="pos">${i + 1}</span>
          <span class="who">
            <span class="name">${escapeHtml(r.name)}</span>
            <span class="meta">${Number(r.correct) || 0}/${Number(r.total ?? r.correct) || 0} ${escapeHtml(t('board.countries'))} · <span class="when">${escapeHtml(scoreWhen(r.date))}</span></span>
          </span>
          <span class="pts">${fmt(Number(r.score) || 0)}${Number.isInteger(r.timeMs) ? `<small>${fmtTime(r.timeMs)}</small>` : ''}</span>
        </li>`,
      )
      .join('')}</ol>`;
}

let boardRegion = region;
let boardMode = mode;
async function openBoard(r = region, m = mode) {
  boardRegion = r;
  boardMode = m;
  show(ui.board);
  renderModePicker($('board-modes'), boardMode, (id) => openBoard(boardRegion, id));
  renderRegionPicker($('board-regions'), boardRegion, (id) => openBoard(id, boardMode));
  $('board-regions').querySelector('[aria-pressed="true"]')?.scrollIntoView({ inline: 'center', block: 'nearest' });
  const box = $('board-list');
  const count = $('board-count');
  box.innerHTML = `<p class="empty">${escapeHtml(t('board.loading'))}</p>`;
  count.textContent = '';
  try {
    const res = await fetchLeaderboard(r, m);
    if (boardRegion !== r || boardMode !== m) return; // între timp s-a ales alt continent sau mod
    count.textContent = gamesLabel(Number(res.total) || 0);
    renderBoard(box, res.top, null, res.local);
  } catch {
    box.innerHTML = `<p class="empty">${escapeHtml(t('board.failed'))}</p>`;
  }
}

// „1 joc terminat”, „5 jocuri terminate”, „20 de jocuri terminate” (în engleză: „1 game played”, „5 games played”)
function gamesLabel(n) {
  if (lang === 'en') return n === 1 ? '1 game played' : `${fmt(n)} games played`;
  if (n === 1) return '1 joc terminat';
  const de = n === 0 || n % 100 < 20 ? '' : 'de ';
  return `${fmt(n)} ${de}jocuri terminate`;
}

// Alegerea modului de joc (ecranul de start și clasamentul): două butoane alăturate
function renderModePicker(container, selected, onPick) {
  container.innerHTML = Object.entries(MODES)
    .map(
      ([id]) =>
        `<button type="button" data-mode="${id}" aria-pressed="${id === selected}">${escapeHtml(t(`mode.${id}`))}</button>`,
    )
    .join('');
  container.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => onPick(b.dataset.mode)));
}

// Butoanele mici de continent din ecranul de clasament
function renderRegionPicker(container, selected, onPick) {
  container.innerHTML = Object.entries(REGIONS)
    .map(
      ([id]) =>
        `<button type="button" class="region-btn" data-region="${id}" aria-pressed="${id === selected}"><span>${escapeHtml(regionLabel(id))}</span></button>`,
    )
    .join('');
  container.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => onPick(b.dataset.region)));
}

// Meniul derulant de continente din ecranul de start
const regionButton = $('region-button');
const regionMenu = $('region-menu');

function renderMenu() {
  renderModePicker($('mode-picker'), mode, (id) => {
    setMode(id);
    renderMenu();
  });
  renderLangPicker();
  $('region-value').textContent = regionLabel(region);
  regionMenu.innerHTML = Object.entries(REGIONS)
    .map(
      ([id]) => `<button type="button" class="popup-item" role="option" data-region="${id}" aria-selected="${id === region}">
        <svg class="sym popup-check" aria-hidden="true"><use href="#i-check" /></svg>
        <span>${escapeHtml(regionLabel(id))}</span>
      </button>`,
    )
    .join('');
}

// Butonul de limbă (RO / EN) din colțul ecranului de start
function renderLangPicker() {
  const box = $('lang-picker');
  box.innerHTML = Object.entries(LANGS)
    .map(([id, label]) => `<button type="button" data-lang="${id}" lang="${id}" aria-pressed="${id === lang}">${label}</button>`)
    .join('');
  box.querySelectorAll('button').forEach((b) =>
    b.addEventListener('click', () => {
      if (b.dataset.lang === lang) return;
      setLang(b.dataset.lang);
      applyStatic();
      renderMenu();
      $('lang-picker').querySelector(`[data-lang="${lang}"]`)?.focus();
    }),
  );
}

function openRegionMenu() {
  regionMenu.hidden = false;
  regionButton.setAttribute('aria-expanded', 'true');
  (regionMenu.querySelector('[aria-selected="true"]') || regionMenu.firstElementChild)?.focus();
}
function closeRegionMenu(focusButton = true) {
  if (regionMenu.hidden) return;
  regionMenu.hidden = true;
  regionButton.setAttribute('aria-expanded', 'false');
  if (focusButton) regionButton.focus();
}

regionButton.addEventListener('click', () => (regionMenu.hidden ? openRegionMenu() : closeRegionMenu()));
regionMenu.addEventListener('click', (e) => {
  const item = e.target.closest('[data-region]');
  if (!item) return;
  setRegion(item.dataset.region);
  renderMenu();
  closeRegionMenu();
  drawMap(region);
});
regionMenu.addEventListener('keydown', (e) => {
  const items = [...regionMenu.querySelectorAll('.popup-item')];
  const i = items.indexOf(document.activeElement);
  if (e.key === 'ArrowDown') items[(i + 1) % items.length].focus();
  else if (e.key === 'ArrowUp') items[(i - 1 + items.length) % items.length].focus();
  else if (e.key === 'Home') items[0].focus();
  else if (e.key === 'End') items[items.length - 1].focus();
  else if (e.key === 'Escape' || e.key === 'Tab') closeRegionMenu(e.key === 'Escape');
  else return;
  e.preventDefault();
});
// Click în afara meniului: se închide
document.addEventListener('pointerdown', (e) => {
  if (!regionMenu.hidden && !$('region-popup').contains(e.target)) closeRegionMenu(false);
});

function loadName() {
  try {
    return localStorage.getItem('country-founder:name') || '';
  } catch {
    return '';
  }
}
function saveName(name) {
  try {
    localStorage.setItem('country-founder:name', name);
  } catch {
    /* stocarea poate fi indisponibilă */
  }
}

function toMenu() {
  if (game) game.finished = true;
  cancelIntro();
  ui.toast.classList.remove('show');
  closeMistake({ silent: true });
  game = null;
  drawMap(region);
  renderMenu();
  show(ui.start);
}

$('btn-start').addEventListener('click', startGame);
$('btn-again').addEventListener('click', startGame);
$('btn-menu').addEventListener('click', toMenu);
$('btn-quit').addEventListener('click', toMenu);
$('btn-restart').addEventListener('click', () => game && !game.finished && startGame());
$('btn-board').addEventListener('click', () => openBoard(region, mode));
$('btn-board-back').addEventListener('click', toMenu);
$('btn-board-play').addEventListener('click', () => {
  setRegion(boardRegion);
  setMode(boardMode);
  startGame();
});
applyStatic();
drawMap(region);
renderMenu();
show(ui.start);
