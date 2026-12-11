# Country Founder

Quiz de geografie cu harta lumii. Pe hartă se văd doar granițele țărilor. Jucătorul alege un **continent** (Europa, Asia, Africa, America de Nord, America de Sud, Oceania sau toată lumea), iar harta se centrează pe el. Apoi primește pe rând **până la 30 de țări** și trebuie să dea click pe fiecare. Țările găsite se colorează în verde. La final, scorul intră într-un **clasament separat pentru fiecare continent**.

Statele prea mici ca să fie nimerite cu click pe harta continentului nu intră în joc (de exemplu, Vaticanul, Monaco, Singapore sau insulele mici din Caraibe și Pacific). Pragul se calculează separat pentru fiecare hartă: Slovenia intră în jocul pe Europa, dar nu și în „Toată lumea”, unde e prea mică. Pragurile sunt în `src/geo.js`, iar `npm run data` afișează lista țărilor excluse.

Continentele cu mai puțin de 30 de țări în joc au sesiuni mai scurte: America de Nord 15, America de Sud 12, Oceania 6.

## Cum se calculează punctajul

Timpul de răspuns nu contează. Fiecare țară găsită valorează puncte după dificultate:

| Dificultate | Puncte |
|---|---|
| ★☆☆ țară cunoscută | 1.000 |
| ★★☆ mai puțin cunoscută | 1.500 |
| ★★★ mică sau greu de găsit | 2.000 |

Fiecare greșeală înjumătățește punctele țării. După 3 greșeli, țara e arătată și valorează 0 puncte. „Sari peste” arată și el țara, tot cu 0 puncte.

Formula se află în [`src/config.js`](src/config.js) și o folosesc atât jocul, cât și serverul.

## Clasamentul

Clasamentul se salvează pe server, într-un singur fișier: **`data/clasament.json`**. Fișierul are câte o listă pentru fiecare continent, ordonată de la cel mai bun scor:

```json
{
  "europe": [
    { "name": "Alex", "score": 41500, "correct": 29, "total": 30, "date": "2026-12-11T17:02:00.000Z", "id": "…" }
  ],
  "asia": [],
  "africa": []
}
```

Când cineva deschide clasamentul în joc, serverul citește direct acest fișier. Dacă modifici fișierul de mână, de exemplu ca să ștergi un nume nepotrivit, schimbarea apare imediat, fără repornirea serverului. Se păstrează cele mai bune 1.000 de scoruri pe continent. Calea fișierului se poate schimba cu variabila de mediu `SCORES_FILE`. Fișierul nu intră în git.

## Rulare locală

Ai nevoie de [Node.js](https://nodejs.org) 20 sau mai nou.

```bash
npm install
npm run dev        # http://localhost:3000, cu reîncărcare automată
```

Pentru producție:

```bash
npm run build      # creează folderul dist/
npm start          # servește site-ul și API-ul pe portul 3000 (sau $PORT)
```

Alte comenzi:

```bash
npm test           # testele pentru punctaj și validarea scorurilor
npm run data       # regenerează src/data/countries.json (nume, regiuni, dificultate)
```

## Publicare pe GitHub Pages

La fiecare push pe ramura `main`, GitHub Actions construiește jocul și îl publică la
**https://alexandrustoian.github.io/country-founder/** (configurarea e în `.github/workflows/pages.yml`).

Pe GitHub Pages nu rulează serverul Node.js, deci clasamentul e local: fiecare jucător își vede scorurile salvate în browserul lui. Pentru un clasament comun, jocul trebuie găzduit împreună cu serverul (vezi „Rulare locală”).

Ca să funcționeze, o singură dată: în repository, la **Settings → Pages → Build and deployment → Source**, alege **GitHub Actions**.

## Structura proiectului

```
index.html              pagina jocului
src/main.js             harta (D3), logica jocului, ecranele
src/config.js           continentele, numărul de țări și formula de punctaj
src/geo.js              proiecțiile hărții și pragul pentru țări prea mici
src/leaderboard.js      comunicarea cu API-ul de clasament
src/style.css           stilurile
src/data/countries.json cele 196 de țări din joc (generat de scripts/build-data.mjs)
server/index.js         serverul Express: site + API
server/validate.js      verificarea scorurilor trimise
server/store.js         clasamentul, salvat în data/clasament.json
server/games.js         sesiunile de joc (serverul alege țările)
```

## Securitate

- **Scorurile nu pot fi inventate.** Fiecare joc începe cu o sesiune creată de server (`POST /api/games`), în care serverul alege țările. La salvare, serverul verifică:
  - că sesiunea există, n-a expirat (2 ore) și n-a mai fost salvată;
  - că țările sunt exact cele alese de el, în aceeași ordine;
  - că punctajul corespunde răspunsurilor.
- **Limite pe adresă IP** pentru cereri, ca să nu poată fi umplut clasamentul în masă.
- **Numele din clasament** nu pot conține HTML sau caractere invizibile. Jocul afișează orice text primit de la server ca text, niciodată ca HTML.
- **Headere de securitate** în producție: Content-Security-Policy, `nosniff`, interzicerea încadrării paginii în alte site-uri.
- **Erorile** nu afișează detalii interne.
- **Fără secrete în cod:** proiectul nu folosește parole sau chei. Fișierele `.env` și `data/` (scorurile) sunt excluse din git.

Dacă serverul rulează în spatele unui proxy (de exemplu Hostinger, Render sau Nginx), setează `TRUST_PROXY=1`, ca limitele pe IP să folosească adresa reală a vizitatorului. Fără proxy, lasă variabila nesetată.

## API

- `GET /api/leaderboard?region=europe&limit=20`: cele mai bune scoruri pentru un continent (`europe`, `asia`, `africa`, `northAmerica`, `southAmerica`, `oceania`, `world`).
- `POST /api/games`: începe o sesiune, cu `{ region }`. Răspunsul e `{ id, codes }`, adică țările alese de server.
- `POST /api/scores`: salvează scorul unei sesiuni, cu `{ gameId, name, score, answers: [{ code, found, wrong }] }`.

Scorurile se salvează în `data/clasament.json` (vezi mai sus).

Dacă site-ul e servit fără server (de exemplu, doar fișierele statice din `dist/`), clasamentul trece automat pe o variantă locală, salvată în browser.

## Date

- Harta vine din [world-atlas](https://github.com/topojson/world-atlas), pe baza datelor Natural Earth 1:50m.
- Numele țărilor vin din [i18n-iso-countries](https://github.com/michaelwittig/node-i18n-iso-countries).
- Lista are 196 de țări; Tuvalu lipsește din harta la scara 1:50m.
