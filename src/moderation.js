// Filtru pentru nume nepotrivite în clasament (română și engleză).
// Folosit de joc (mesaj imediat), de serverul Node.js și de Worker-ul Cloudflare.
//
// Cum funcționează:
//  1. numele e adus la o formă simplă: litere mici, fără diacritice, cifrele și
//     simbolurile folosite ca litere sunt înlocuite (0→o, 1→i, 3→e, 4→a, 5→s, @→a, $→s…);
//  2. cuvintele din SUBSTRINGS sunt căutate oriunde în nume (sunt destul de specifice ca
//     să nu apară întâmplător în nume normale);
//  3. cuvintele din WORDS sunt căutate doar ca cuvinte întregi (altfel ar bloca nume
//     normale: „Dickens”, „Hitchcock”, „Mercur”, „Sugestie”, „Essex”);
//  4. literele separate („f u c k”, „p.u.l.a”) sunt lipite la loc și verificate.
//
// Listele sunt păstrate în formă simplă (fără diacritice). Pentru a adăuga un cuvânt,
// scrie-l cu litere mici, fără diacritice, în lista potrivită.

// Apar oriunde în nume
const SUBSTRINGS = [
  // engleză
  'fuck', 'fuk', 'fck', 'fvck', 'shit', 'bitch', 'biatch', 'nigger', 'nigga', 'faggot',
  'whore', 'slut', 'pussy', 'asshole', 'arsehole', 'bastard', 'motherf', 'wank', 'twat', 'retard',
  'blowjob', 'handjob', 'dildo', 'jizz', 'pornhub', 'penis', 'vagina', 'hitler', 'rapist', 'kkk',
  'cocksuck', 'dickhead', 'bollock', 'shithead', 'douche',
  // română
  'pula', 'pizd', 'futai', 'futut', 'futem', 'futumi', 'futuma', 'futui', 'muist', 'muiec', 'coaie',
  'curvel', 'curvar', 'curvasar', 'tarfa', 'sloboz', 'labagi', 'gaoaz', 'bulang', 'poponar',
  'homalau', 'cacat', 'jidan', 'bozgor', 'mortiimati', 'mortiimatii', 'dumnezeiimati',
];

// Doar cuvinte întregi
const WORDS = [
  // engleză
  'ass', 'arse', 'cunt', 'cunts', 'dick', 'dicks', 'cock', 'cocks', 'cum', 'sex', 'sexy', 'tits',
  'boob', 'boobs', 'fag', 'fags', 'nazi', 'nazis', 'rape', 'piss', 'hoe', 'hoes', 'anal', 'scum',
  'chink', 'kike', 'coon', 'porn', 'porno', 'kk',
  // română
  'fut', 'futu', 'futi', 'futa', 'fute', 'muie', 'muia', 'coi', 'coaiele', 'cur', 'curu', 'curul',
  'curva', 'curve', 'curvo', 'laba', 'labe', 'sugi', 'suge', 'suga', 'pisat', 'pis', 'rahat',
  'cioara', 'cioroi', 'mortii', 'bulan', 'bou', 'boule', 'tampit', 'tampita', 'dobitoc', 'idiot',
  'idioata', 'handicapat', 'handicapata', 'retardat', 'retardata',
];

// Cuvinte normale care conțin din întâmplare o bucată interzisă (sunt scoase înainte de verificare)
const ALLOWED = ['shiitake', 'copula', 'scapula', 'populara', 'populare', 'spulber', 'scunthorpe', 'assassin'];

const LEET = { 0: 'o', 1: 'i', 2: 'z', 3: 'e', 4: 'a', 5: 's', 6: 'g', 7: 't', 8: 'b', 9: 'g', '@': 'a', $: 's', '!': 'i', '|': 'i', '€': 'e', '£': 'l' };

// Forma simplă: litere mici, fără diacritice, cu cifre/simboluri înlocuite cu litere
function simplify(text) {
  return String(text)
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '') // diacritice
    .toLowerCase()
    .replace(/[0-9@$!|€£]/g, (ch) => LEET[ch] ?? ch)
    .replace(/(.)\1{2,}/g, '$1$1'); // „fuuuuck” → „fuuck”
}

const WORD_SET = new Set(WORDS);
const hasSubstring = (s) => SUBSTRINGS.some((w) => s.includes(w));
// Varianta cu literele dublate reduse („fuuck” → „fuck”)
const squeeze = (s) => s.replace(/(.)\1+/g, '$1');

/** Întoarce true dacă numele conține un cuvânt nepotrivit. */
export function isInappropriateName(name) {
  let s = simplify(name);
  for (const w of ALLOWED) s = s.split(w).join(' ');
  const tokens = s.split(/[^a-z]+/).filter(Boolean);
  const joined = tokens.join('');

  // 1. bucăți interzise oriunde (și în numele lipit, ca „f.u.c.k” sau „pu_la”)
  if (hasSubstring(s) || hasSubstring(joined) || hasSubstring(squeeze(joined))) return true;

  // 2. cuvinte interzise, ca întreg
  for (const t of tokens) {
    if (WORD_SET.has(t) || WORD_SET.has(squeeze(t))) return true;
  }

  // 3. litere separate prin spații sau puncte („f u c k”, „c.u.r.v.a”): le lipim
  let run = '';
  for (const t of [...tokens, '']) {
    if (t.length === 1) {
      run += t;
      continue;
    }
    if (run.length >= 2 && (WORD_SET.has(run) || hasSubstring(run))) return true;
    run = '';
  }
  return false;
}

export const _lists = { SUBSTRINGS, WORDS };
