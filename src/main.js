import { geoEqualEarth, geoAzimuthalEqualArea, geoPath } from 'd3-geo';
import { select } from 'd3-selection';
import { zoom as d3zoom, zoomIdentity } from 'd3-zoom';
import 'd3-transition';
import { feature } from 'topojson-client';
import topo from 'world-atlas/countries-50m.json';
import COUNTRIES from './data/countries.json';
import { MAX_WRONG, DIFFICULTY, pointsFor, NAME_MAX_LENGTH, REGIONS, DEFAULT_REGION, questionsFor } from './config.js';
import { fetchLeaderboard, submitScore } from './leaderboard.js';
import './style.css';

// ---------------------------------------------------------------------------
// Harta
// ---------------------------------------------------------------------------
const WIDTH = 1000;
const HEIGHT = 600;
// Spațiu lăsat liber în jurul continentului: sus e bara de joc, în dreapta butoanele de zoom
const PAD = { top: 125, right: 70, bottom: 25, left: 25 };
const TINY_AREA = 30; // px² pe harta neîmărită: sub acest prag, țara primește un cerc

const featureKey = (f) => (f.id ? f.id : `name:${f.properties.name}`);
const features = feature(topo, topo.objects.countries).features;
const byKey = new Map(COUNTRIES.map((c) => [c.key, c]));
const poolFor = (regionId) => COUNTRIES.filter((c) => regionId === 'world' || c.region === regionId);

const $ = (id) => document.getElementById(id);
const svg = select('#map').attr('viewBox', `0 0 ${WIDTH} ${HEIGHT}`);
const root = svg.append('g');
let path;
let currentK = 1;

// Forma de încadrat pentru un continent: dreptunghiul bbox sau toate țările lui
function regionShape(regionId) {
  const { bbox } = REGIONS[regionId];
  if (bbox) {
    const [w, s, e, n] = bbox;
    const pts = [];
    for (let i = 0; i <= 24; i++) {
      const lon = w + ((e - w) * i) / 24;
      const lat = s + ((n - s) * i) / 24;
      pts.push([lon, s], [lon, n], [w, lat], [e, lat]);
    }
    return { type: 'MultiPoint', coordinates: pts };
  }
  return { type: 'FeatureCollection', features: features.filter((f) => byKey.get(featureKey(f))?.region === regionId) };
}

// Lumea: proiecția Equal Earth. Un continent: proiecție azimutală centrată pe el,
// ca formele țărilor să nu fie deformate.
function projectionFor(regionId) {
  const extent = [[PAD.left, PAD.top], [WIDTH - PAD.right, HEIGHT - PAD.bottom]];
  if (regionId === 'world') return geoEqualEarth().fitExtent(extent, { type: 'Sphere' });
  const [lon, lat] = REGIONS[regionId].center;
  return geoAzimuthalEqualArea().rotate([-lon, -lat]).clipAngle(100).fitExtent(extent, regionShape(regionId));
}

function drawMap(regionId) {
  path = geoPath(projectionFor(regionId));
  const inRegion = (f) => {
    const c = byKey.get(featureKey(f));
    return !!c && (regionId === 'world' || c.region === regionId);
  };
  root.selectAll('*').remove();
  root.append('path').attr('class', 'sphere').attr('d', path({ type: 'Sphere' }));
  root
    .append('g')
    .selectAll('path')
    .data(features)
    .join('path')
    .attr('class', (f) => (inRegion(f) ? 'country' : 'country other'))
    .attr('data-key', featureKey)
    .attr('d', path);

  // Cercuri pentru statele prea mici ca să fie nimerite cu click (Vatican, Monaco, insule...)
  const tiny = features.filter((f) => inRegion(f) && path.area(f) < TINY_AREA);
  root
    .append('g')
    .selectAll('circle')
    .data(tiny)
    .join('circle')
    .attr('class', 'country marker')
    .attr('data-key', featureKey)
    .attr('cx', (f) => path.centroid(f)[0])
    .attr('cy', (f) => path.centroid(f)[1]);
  updateMarkers();
  svg.call(zoomBehavior.transform, homeTransform());
}

// Cercurile au mereu aceeași mărime pe ecran (ca pinii din Apple Maps), oricât de mult mărești harta.
// Pe ecrane tactile sunt puțin mai mari, ca să poată fi atinse ușor cu degetul.
const coarsePointer = window.matchMedia('(pointer: coarse)').matches;
function updateMarkers() {
  const { clientWidth: cw, clientHeight: ch } = svg.node();
  const scale = Math.min(cw / WIDTH, ch / HEIGHT) || 1;
  root.selectAll('circle.marker').attr('r', (coarsePointer ? 9 : 7) / (scale * currentK));
}
window.addEventListener('resize', updateMarkers);

const nodesFor = (key) => root.selectAll(`[data-key="${CSS.escape(String(key))}"]`);
const playableNodes = () => root.selectAll('.country:not(.other)');

// ---------------------------------------------------------------------------
// Zoom
// ---------------------------------------------------------------------------
const zoomBehavior = d3zoom()
  .scaleExtent([1, 40])
  .translateExtent([[-150, -150], [WIDTH + 150, HEIGHT + 150]])
  .clickDistance(5)
  .on('zoom', (event) => {
    currentK = event.transform.k;
    root.attr('transform', event.transform);
    updateMarkers();
  });
svg.call(zoomBehavior).on('dblclick.zoom', null);
$('zoom-in').addEventListener('click', () => svg.transition().duration(250).call(zoomBehavior.scaleBy, 1.8));
$('zoom-out').addEventListener('click', () => svg.transition().duration(250).call(zoomBehavior.scaleBy, 1 / 1.8));
$('zoom-reset').addEventListener('click', () => svg.transition().duration(400).call(zoomBehavior.transform, homeTransform()));

// Pe ecrane înguste (telefon în portret) harta pornește mărită, ca să umple mai mult din ecran
function homeTransform() {
  const { clientWidth: cw, clientHeight: ch } = svg.node();
  if (!cw || !ch) return zoomIdentity;
  const s = Math.min(cw / WIDTH, ch / HEIGHT);
  const k = Math.max(1, Math.min(2.6, (0.6 * ch) / (HEIGHT * s)));
  if (k === 1) return zoomIdentity;
  const cx = (PAD.left + WIDTH - PAD.right) / 2;
  const cy = (PAD.top + HEIGHT - PAD.bottom) / 2;
  return zoomIdentity.translate(WIDTH / 2, HEIGHT / 2).scale(k).translate(-cx, -cy);
}

// ---------------------------------------------------------------------------
// Interfață
// ---------------------------------------------------------------------------
const ui = {
  hud: $('hud'),
  prompt: $('prompt-name'),
  difficulty: $('prompt-difficulty'),
  progress: $('stat-progress'),
  time: $('stat-time'),
  value: $('stat-value'),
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
    return r && REGIONS[r] ? r : DEFAULT_REGION;
  } catch {
    return DEFAULT_REGION;
  }
}
function setRegion(r) {
  region = r;
  try {
    localStorage.setItem('country-founder:region', r);
  } catch {
    /* stocarea poate fi indisponibilă */
  }
}
const countLabel = (n) => (n === 1 ? '1 țară' : n < 20 ? `${n} țări` : `${n} de țări`);

const fmt = (n) => n.toLocaleString('ro-RO');
const stars = (d) => '★'.repeat(d) + '☆'.repeat(3 - d);

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);
}

function show(screen) {
  for (const s of [ui.start, ui.end, ui.board]) s.hidden = s !== screen;
  ui.hud.hidden = screen !== null;
}

const TOAST_ICONS = { good: '#i-check', bad: '#i-xmark', info: '#i-forward' };
function toast(text, kind) {
  ui.toastText.textContent = text;
  ui.toastIcon.setAttribute('href', TOAST_ICONS[kind] || '#i-check');
  ui.toast.className = `toast material show ${kind}`;
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => (ui.toast.className = 'toast material'), 1700);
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

function startGame() {
  const pool = poolFor(region);
  game = {
    region,
    queue: shuffle(pool.slice()).slice(0, questionsFor(pool.length)),
    index: -1,
    score: 0,
    answers: [], // { code, seconds, wrong, points } — trimise serverului pentru verificare
    correct: new Set(),
    wrong: 0,
    startedAt: 0,
    locked: false,
    finished: false,
    submitted: false,
  };
  drawMap(region);
  playableNodes().classed('playable', true);
  ui.score.textContent = '0';
  ui.hudCaption.textContent = `${REGIONS[region].label} · Găsește`;
  show(null);
  svg.call(zoomBehavior.transform, homeTransform());
  nextQuestion();
  requestAnimationFrame(tick);
}

function nextQuestion() {
  game.index++;
  if (game.index >= game.queue.length) return finishGame();
  const c = game.queue[game.index];
  game.wrong = 0;
  game.locked = false;
  game.startedAt = performance.now();
  ui.prompt.textContent = c.ro;
  ui.difficulty.textContent = stars(c.difficulty);
  ui.difficulty.title = `Dificultate: ${DIFFICULTY[c.difficulty].label} (×${DIFFICULTY[c.difficulty].multiplier} puncte)`;
  ui.difficulty.dataset.level = c.difficulty;
  ui.progress.textContent = `${game.index + 1}/${game.queue.length}`;
  ui.progressFill.style.width = `${(game.index / game.queue.length) * 100}%`;
}

// Timpul e rotunjit la sutimi, exact cum îl primește serverul
const elapsed = () => Math.round((performance.now() - game.startedAt) / 10) / 100;

function tick() {
  if (!game || game.finished) return;
  if (!game.locked) {
    const t = elapsed();
    const c = game.queue[game.index];
    ui.time.textContent = `${t.toFixed(1)}s`;
    ui.value.textContent = `+${fmt(pointsFor(t, c.difficulty, game.wrong))}`;
  }
  requestAnimationFrame(tick);
}

root.on('click', (event) => {
  const el = event.target.closest('.playable');
  if (!el || !game || game.locked || game.finished) return;
  answer(el.getAttribute('data-key'));
});

function answer(key) {
  const target = game.queue[game.index];
  if (key === target.key) {
    const t = elapsed();
    const pts = pointsFor(t, target.difficulty, game.wrong);
    game.score += pts;
    game.correct.add(key);
    game.answers.push({ code: target.code, seconds: t, wrong: game.wrong, points: pts });
    ui.score.textContent = fmt(game.score);
    nodesFor(key).classed('correct', true);
    toast(`Corect! +${fmt(pts)}`, 'good');
    game.locked = true;
    setTimeout(nextQuestion, 450);
    return;
  }
  if (game.correct.has(key)) return; // click pe o țară deja ghicită: nu contează
  game.wrong++;
  const n = nodesFor(key).classed('wrong', true);
  setTimeout(() => n.classed('wrong', false), 500);
  const clicked = byKey.get(key);
  if (game.wrong >= MAX_WRONG) {
    toast(`Aceasta e ${clicked.ro}. Uite unde e ${target.ro}.`, 'bad');
    reveal();
  } else {
    toast(`Aceasta e ${clicked.ro}. Mai încearcă!`, 'bad');
  }
}

function reveal() {
  const target = game.queue[game.index];
  game.locked = true;
  game.answers.push({ code: target.code, seconds: null, wrong: game.wrong, points: 0 });
  const n = nodesFor(target.key).classed('reveal', true);
  setTimeout(() => {
    n.classed('reveal', false);
    nextQuestion();
  }, 1900);
}

$('btn-skip').addEventListener('click', () => {
  if (!game || game.locked || game.finished) return;
  toast(`Uite unde e ${game.queue[game.index].ro}.`, 'info');
  reveal();
});

// Numele apare la hover doar pe țările deja ghicite (altfel jocul ar fi prea ușor)
root.on('mousemove', (event) => {
  const el = event.target.closest('.correct');
  if (!el) return ui.hoverName.classList.remove('show');
  const wrap = ui.hoverName.parentElement.getBoundingClientRect();
  ui.hoverName.textContent = byKey.get(el.getAttribute('data-key')).ro;
  ui.hoverName.style.left = `${event.clientX - wrap.left}px`;
  ui.hoverName.style.top = `${event.clientY - wrap.top}px`;
  ui.hoverName.classList.add('show');
});
root.on('mouseleave', () => ui.hoverName.classList.remove('show'));

// ---------------------------------------------------------------------------
// Final de joc + clasament
// ---------------------------------------------------------------------------
function finishGame() {
  game.finished = true;
  game.locked = true;
  playableNodes().classed('playable', false);

  const total = game.queue.length;
  const hits = game.answers.filter((a) => a.seconds !== null);
  const avg = hits.length ? hits.reduce((s, a) => s + a.seconds, 0) / hits.length : 0;
  const firstTry = hits.filter((a) => a.wrong === 0).length;
  const missed = game.queue.filter((c) => !game.correct.has(c.key));

  ui.progressFill.style.width = '100%';
  countUp($('end-score'), game.score);
  $('end-correct').textContent = `${hits.length}/${total}`;
  $('end-accuracy').textContent = `${Math.round((firstTry / total) * 100)}%`;
  $('end-avg').textContent = `${avg.toFixed(1)}s`;
  $('end-missed').innerHTML = missed.length
    ? `<b>De exersat:</b> ${missed.map((c) => escapeHtml(c.ro)).join(', ')}`
    : '<b>Perfect!</b> Ai găsit toate țările.';
  $('end-rank').textContent = '';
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
  saveName(name);
  $('btn-save').disabled = true;
  try {
    const res = await submitScore({ name, score: game.score, answers: game.answers, region: game.region });
    game.submitted = true;
    $('save-form').hidden = true;
    $('end-rank').textContent =
      `Ești pe locul ${res.rank} din ${res.total} în ${REGIONS[game.region].label}${res.local ? ' (clasament local)' : ''}.`;
    renderBoard($('end-board'), res.top, res.id, res.local);
  } catch (err) {
    $('btn-save').disabled = false;
    toast(err.message || 'Scorul nu a putut fi salvat.', 'bad');
  }
});

function renderBoard(container, rows, highlightId, local) {
  const note = local ? '<p class="board-note">Clasament local, salvat doar în acest browser.</p>' : '';
  if (!rows.length) {
    container.innerHTML = note + '<p class="empty">Încă nu e niciun scor. Fii primul!</p>';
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
            <span class="meta">${r.correct}/${r.total ?? r.correct} țări · ${new Date(r.date).toLocaleDateString('ro-RO')}</span>
          </span>
          <span class="pts">${fmt(r.score)}</span>
        </li>`,
      )
      .join('')}</ol>`;
}

let boardRegion = region;
async function openBoard(r = region) {
  boardRegion = r;
  show(ui.board);
  renderRegionPicker($('board-regions'), boardRegion, (id) => openBoard(id), false);
  $('board-regions').querySelector('[aria-pressed="true"]')?.scrollIntoView({ inline: 'center', block: 'nearest' });
  const box = $('board-list');
  box.innerHTML = '<p class="empty">Se încarcă…</p>';
  try {
    const res = await fetchLeaderboard(r);
    if (boardRegion !== r) return; // între timp s-a ales alt continent
    renderBoard(box, res.top, null, res.local);
  } catch {
    box.innerHTML = '<p class="empty">Clasamentul nu a putut fi încărcat.</p>';
  }
}

// Butoanele de alegere a continentului (meniu și clasament)
function renderRegionPicker(container, selected, onPick, withCounts) {
  container.innerHTML = Object.entries(REGIONS)
    .map(([id, r]) => {
      const n = poolFor(id).length;
      const sub = withCounts ? `<small>${countLabel(questionsFor(n))}${n > questionsFor(n) ? ` din ${n}` : ''}</small>` : '';
      return `<button type="button" class="region-btn" data-region="${id}" aria-pressed="${id === selected}">
        <span>${escapeHtml(r.label)}</span>${sub}</button>`;
    })
    .join('');
  container.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => onPick(b.dataset.region)));
}

function renderMenu() {
  renderRegionPicker(
    $('region-grid'),
    region,
    (id) => {
      setRegion(id);
      drawMap(id);
      renderMenu();
    },
    true,
  );
}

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
  game = null;
  drawMap(region);
  renderMenu();
  show(ui.start);
}

$('btn-start').addEventListener('click', startGame);
$('btn-again').addEventListener('click', startGame);
$('btn-menu').addEventListener('click', toMenu);
$('btn-quit').addEventListener('click', toMenu);
$('btn-board').addEventListener('click', () => openBoard(region));
$('btn-board-back').addEventListener('click', toMenu);
$('btn-board-play').addEventListener('click', () => {
  setRegion(boardRegion);
  startGame();
});
drawMap(region);
renderMenu();
show(ui.start);
