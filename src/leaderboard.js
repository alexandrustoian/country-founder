// Clasamentul online. Jocul vorbește cu:
//   - Worker-ul Cloudflare, dacă VITE_API_URL e setat la construire (GitHub Pages);
//   - altfel, serverul Node.js de pe același site (/api), dacă există.
// Fără niciunul, cade pe un clasament local, salvat în browser.

import { compareScores, totalTimeMs } from './config.js';

const API_BASE = (import.meta.env?.VITE_API_URL || '').replace(/\/$/, '');
const TOP = 20;
const LOCAL_KEY = 'country-founder:local-scores';

class ApiUnavailable extends Error {}
const UNKNOWN_MODE = 'Mod de joc necunoscut.'; // mesajul serverului pentru un mod pe care nu-l știe

async function api(path, options) {
  let res;
  try {
    res = await fetch(API_BASE + path, { headers: { 'Content-Type': 'application/json' }, ...options });
  } catch {
    throw new ApiUnavailable();
  }
  const isJson = (res.headers.get('content-type') || '').includes('application/json');
  if (!isJson) throw new ApiUnavailable(); // nu există server de API
  const body = await res.json();
  if (!res.ok) throw new Error(body.error || 'Eroare la server.');
  return body;
}

// Cere serverului o sesiune de joc (serverul alege țările).
// Fără server, întoarce null și jocul alege țările singur (clasament local).
// Un server mai vechi, care nu știe de modul „Capitală”, nu trimite înapoi `mode`:
// atunci modul „Capitală” se joacă tot cu clasament local.
const sameMode = (res, mode) => (res.mode ?? 'countries') === mode;

export async function createGame(region, mode = 'countries') {
  try {
    const session = await api('/api/games', { method: 'POST', body: JSON.stringify({ region, mode }) });
    return sameMode(session, mode) ? session : null;
  } catch (err) {
    // Un Worker încă neactualizat nu știe de un mod nou (de ex. „Trivia”): jocul merge
    // atunci tot, cu clasament local, până la actualizarea Worker-ului
    if (!(err instanceof ApiUnavailable) && err.message !== UNKNOWN_MODE) throw err;
    return null;
  }
}

// Anunță serverul că jocul s-a terminat (doar pentru statistici). Nu așteaptă
// răspunsul și nu afișează erori: jocul merge la fel și dacă cererea eșuează.
export function reportFinished(gameId) {
  if (!gameId) return;
  try {
    fetch(`${API_BASE}/api/games/finish`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ gameId }),
      keepalive: true,
    }).catch(() => {});
  } catch {
    /* fără statistici */
  }
}

export async function fetchLeaderboard(region, mode = 'countries') {
  try {
    const q = new URLSearchParams({ limit: TOP, region, mode });
    const res = await api(`/api/leaderboard?${q}`);
    if (!sameMode(res, mode)) throw new ApiUnavailable();
    return { ...res, local: false };
  } catch (err) {
    if (!(err instanceof ApiUnavailable) && err.message !== UNKNOWN_MODE) throw err;
    const rows = readLocal(region, mode);
    return { top: localTop(rows), total: rows.length, local: true };
  }
}

export async function submitScore({ gameId, name, score, answers, region, mode = 'countries' }) {
  if (!gameId) return submitLocal({ name, score, answers, region, mode }); // joc fără server
  const res = await api(`/api/scores?limit=${TOP}`, { method: 'POST', body: JSON.stringify({ gameId, name, score, answers }) });
  return { ...res, local: false };
}

// ---------------------------------------------------------------------------
// Varianta locală
// ---------------------------------------------------------------------------
function readAllLocal() {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_KEY)) || [];
  } catch {
    return [];
  }
}
const readLocal = (region, mode) =>
  readAllLocal().filter((r) => (r.region ?? 'world') === region && (r.mode ?? 'countries') === mode);

function writeLocal(rows) {
  try {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(rows.slice(0, 200)));
  } catch {
    /* stocarea poate fi indisponibilă */
  }
}

const sortRows = (rows) => rows.sort(compareScores);
const localTop = (rows) => sortRows(rows).slice(0, TOP);

function submitLocal({ name, score, answers, region, mode }) {
  const entry = {
    id: `local-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name,
    score,
    correct: answers.filter((a) => a.found).length,
    total: answers.length,
    timeMs: totalTimeMs(answers),
    region,
    mode,
    date: new Date().toISOString(),
  };
  writeLocal(sortRows([...readAllLocal(), entry]));
  const rows = sortRows([...readLocal(region, mode)]);
  return { id: entry.id, rank: rows.findIndex((r) => r.id === entry.id) + 1, total: rows.length, top: rows.slice(0, TOP), local: true };
}
