// Întrebările pentru modul „Trivia” stau în public/trivia.json (se pot edita direct pe GitHub):
//   { "FR": [["În ce țară se află Turnul Eiffel?", "In which country is the Eiffel Tower?"], ...], ... }
// Cheia e codul ISO al țării-răspuns; fiecare întrebare e [română, engleză].
// Jocul descarcă fișierul doar când începe primul joc Trivia.
//
// Ca întrebările să nu se repete des, browserul ține minte ce întrebări a primit jucătorul
// pentru fiecare țară și le alege întâi pe cele încă nevăzute. Când le-a văzut pe toate ale
// unei țări, lista ei o ia de la capăt (fără să repete imediat ultima întrebare).

let cache = null;
export async function loadTrivia() {
  if (cache) return cache;
  const res = await fetch(`${import.meta.env.BASE_URL}trivia.json`, { cache: 'no-cache' });
  if (!res.ok) throw new Error(`trivia.json: ${res.status}`);
  const data = await res.json();
  // Doar intrări valide: [text în română, text în engleză]
  cache = Object.fromEntries(
    Object.entries(data)
      .map(([code, list]) => [code, Array.isArray(list) ? list.filter((q) => Array.isArray(q) && q[0] && q[1]) : []])
      .filter(([, list]) => list.length),
  );
  return cache;
}

const SEEN_KEY = 'country-founder:trivia-seen';
// Un cod scurt pentru o întrebare (după textul în română), ca lista din browser să fie mică
function questionId(q) {
  let h = 5381;
  for (const ch of q[0]) h = ((h * 33) ^ ch.codePointAt(0)) >>> 0;
  return h.toString(36);
}
function readSeen() {
  try {
    const v = JSON.parse(localStorage.getItem(SEEN_KEY) || '{}');
    return v && typeof v === 'object' ? v : {};
  } catch {
    return {};
  }
}
function writeSeen(seen) {
  try {
    localStorage.setItem(SEEN_KEY, JSON.stringify(seen));
  } catch {
    /* stocarea poate fi indisponibilă */
  }
}

// Alege o întrebare pentru țară: una nevăzută, dacă mai există. Întoarce [română, engleză] sau null.
export function pickQuestion(trivia, code) {
  const list = trivia?.[code];
  if (!list?.length) return null;
  const seen = readSeen();
  const ids = list.map(questionId);
  const seenHere = new Set(Array.isArray(seen[code]) ? seen[code] : []);
  let options = list.map((q, i) => i).filter((i) => !seenHere.has(ids[i]));
  if (!options.length) {
    // Le-a văzut pe toate: o luăm de la capăt, dar nu cu ultima primită
    const last = seen[code]?.at(-1);
    options = list.map((q, i) => i).filter((i) => list.length === 1 || ids[i] !== last);
    seen[code] = [];
  }
  const i = options[Math.floor(Math.random() * options.length)];
  seen[code] = [...(Array.isArray(seen[code]) ? seen[code] : []).filter((id) => ids.includes(id)), ids[i]];
  writeSeen(seen);
  return list[i];
}
