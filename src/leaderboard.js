// Clasamentul: folosește serverul Node.js (/api) când există.
// Dacă site-ul rulează fără server (de ex. doar fișiere statice), cade pe un
// clasament local, salvat în browser.

const TOP = 20;
const LOCAL_KEY = 'country-founder:local-scores';

class ApiUnavailable extends Error {}

async function api(path, options) {
  let res;
  try {
    res = await fetch(path, { headers: { 'Content-Type': 'application/json' }, ...options });
  } catch {
    throw new ApiUnavailable();
  }
  const isJson = (res.headers.get('content-type') || '').includes('application/json');
  if (!isJson) throw new ApiUnavailable(); // nu există server de API
  const body = await res.json();
  if (!res.ok) throw new Error(body.error || 'Eroare la server.');
  return body;
}

export async function fetchLeaderboard() {
  try {
    return { ...(await api(`/api/leaderboard?limit=${TOP}`)), local: false };
  } catch (err) {
    if (!(err instanceof ApiUnavailable)) throw err;
    return { top: localTop(readLocal()), local: true };
  }
}

export async function submitScore({ name, score, answers }) {
  try {
    const res = await api('/api/scores', { method: 'POST', body: JSON.stringify({ name, score, answers }) });
    return { ...res, local: false };
  } catch (err) {
    if (!(err instanceof ApiUnavailable)) throw err;
    return submitLocal({ name, score, answers });
  }
}

// ---------------------------------------------------------------------------
// Varianta locală
// ---------------------------------------------------------------------------
function readLocal() {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_KEY)) || [];
  } catch {
    return [];
  }
}

function writeLocal(rows) {
  try {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(rows.slice(0, 200)));
  } catch {
    /* stocarea poate fi indisponibilă */
  }
}

const sortRows = (rows) => rows.sort((a, b) => b.score - a.score || a.date.localeCompare(b.date));
const localTop = (rows) => sortRows(rows).slice(0, TOP);

function submitLocal({ name, score, answers }) {
  const entry = {
    id: `local-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name,
    score,
    correct: answers.filter((a) => a.seconds !== null).length,
    date: new Date().toISOString(),
  };
  const rows = sortRows([...readLocal(), entry]);
  writeLocal(rows);
  return { id: entry.id, rank: rows.indexOf(entry) + 1, total: rows.length, top: rows.slice(0, TOP), local: true };
}
