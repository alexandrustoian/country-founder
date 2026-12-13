# Găsește țara

*(repository: `country-founder`)*

Quiz de geografie cu harta lumii. Pe hartă se văd doar granițele țărilor. Jucătorul alege un **continent** (Europa, Asia, Africa, America de Nord, America de Sud, Oceania sau toată lumea), iar harta se centrează pe el. Apoi primește pe rând **20 de țări** (mai puține pe continentele mici) și trebuie să dea click pe fiecare. Țările găsite se colorează în verde. La final, scorul intră într-un **clasament separat pentru fiecare continent**.

Statele prea mici ca să fie nimerite cu click pe harta continentului nu intră în joc (de exemplu, Vaticanul, Monaco, Singapore sau insulele mici din Caraibe și Pacific). Pragul se calculează separat pentru fiecare hartă: Slovenia intră în jocul pe Europa, dar nu și în „Toată lumea”, unde e prea mică. Pragurile sunt în `src/geo.js`, iar `npm run data` afișează lista țărilor excluse.

Țări pe sesiune: Europa, Asia, Africa și Toată lumea 20, America de Nord 15, America de Sud 10, Oceania 5 (setarea `questions` din `src/config.js`).

## Cum se calculează punctajul

Toate țările valorează la fel. Contează doar **timpul** și **greșelile**:

- **Timp:** maximum **1.000 de puncte** pe țară, care scad liniar, la fiecare sutime de secundă, până la **100 de puncte** la 15 secunde. Un răspuns corect dat și mai târziu valorează tot 100.
- **Greșeli:** fiecare greșeală scade **1/3** din puncte. După o greșeală rămân 2/3, după două rămâne 1/3, iar după a treia țara e arătată și valorează 0. „Sari peste” arată și el țara, tot cu 0 puncte.

```
puncte = (100 + 900 × max(0, 1 − secunde/15)) × (1 − greșeli/3)
```

Pentru că timpul e măsurat la sutimi, două scoruri egale sunt foarte rare. Formula se află în [`src/config.js`](src/config.js) și o folosesc jocul, serverul și Worker-ul. La salvare se verifică și că timpii declarați nu însumează mai mult decât a durat de fapt jocul pe server.

## Clasamentul

Clasamentul se salvează pe server, într-un singur fișier: **`data/clasament.json`**. Fișierul are câte o listă pentru fiecare continent, ordonată de la cel mai bun scor:

```json
{
  "europe": [
    { "name": "Alex", "score": 41500, "correct": 19, "total": 20, "date": "2026-12-11T17:02:00.000Z", "id": "…" }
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

Pe GitHub Pages nu rulează serverul Node.js. Fără alte setări, clasamentul e local, iar fiecare jucător își vede scorurile salvate în browserul lui. Pentru un clasament online comun, vezi secțiunea următoare (Cloudflare Worker).

Ca să funcționeze, o singură dată: în repository, la **Settings → Pages → Build and deployment → Source**, alege **GitHub Actions**.

## Clasament online pentru GitHub Pages (Cloudflare Worker)

GitHub Pages găzduiește doar fișiere statice, deci jocul de acolo nu poate salva singur scoruri. Pentru un clasament comun folosim un **Worker Cloudflare**, adică un mic program online, gratuit pentru un joc ca ăsta:

```
Jocul (GitHub Pages) → Worker Cloudflare (ține cheia GitHub secretă, verifică scorul) → clasament.json pe GitHub
```

- Scorurile se salvează în **`clasament.json`**, pe ramura **`clasament`** a acestui repository (câte o listă pe continent). Scrierile pe ramura asta nu republică site-ul.
- Butonul „Clasament” arată **top 10** pe continentul ales, citit din același fișier, și **numărul de jocuri terminate** pe acel continent (jocuri cu scor salvat, din `statistici.json`).
- Fișierul păstrează cele mai bune **200 de scoruri pe continent**, pentru că API-ul GitHub citește conținutul fișierelor doar până la 1 MB.
- **Statistici** (doar pentru tine, pe GitHub): fișierul **`statistici.json`**, pe aceeași ramură, numără jocurile **începute**, **terminate** (chiar dacă scorul nu e salvat) și cu scor **salvat**, în total și pe continente. Conține doar numere, fără date personale.
- Worker-ul folosește aceeași verificare a scorurilor ca serverul Node.js (`src/validation.js`).
- Codul e în `worker/src/index.js`, iar `worker/worker.js` e varianta într-un singur fișier, gata de lipit în Cloudflare. O regenerezi cu `npm run build:worker`.

### Pași de configurare, o singură dată

**1. Cheia GitHub, folosită doar de Worker**
1. Intră pe github.com → poza de profil → **Settings** → **Developer settings** → **Personal access tokens** → **Fine-grained tokens** → **Generate new token**.
2. Completează câmpurile:
   - **Token name:** `country-founder-clasament`;
   - **Expiration:** de exemplu un an;
   - **Repository access:** **Only select repositories** → `country-founder`;
   - **Permissions → Repository permissions → Contents:** **Read and write**. Restul rămâne „No access”.
3. Apasă **Generate token** și copiază cheia (începe cu `github_pat_`). Nu o pune nicăieri altundeva decât în Cloudflare, la pasul 2.

**2. Worker-ul în Cloudflare**
1. Fă-ți cont pe dash.cloudflare.com.
2. Mergi la **Workers & Pages** → **Create** → **Create Worker**. Pune numele `country-founder-api` și apasă **Deploy**.
3. Apasă **Edit code**. Șterge tot codul din editor și lipește conținutul fișierului [`worker/worker.js`](worker/worker.js) (pe GitHub, butonul **Raw** → selectezi tot → copiezi). Apoi apasă **Deploy**.
4. Mergi la **Settings** → **Variables and Secrets** → **Add**:
   - **Type:** Secret;
   - **Name:** `GITHUB_TOKEN`;
   - **Value:** cheia de la pasul 1.

   Apasă **Deploy**.
5. Copiază adresa Worker-ului, de forma `https://country-founder-api.<numele-tău>.workers.dev`. Dacă o deschizi în browser, trebuie să vezi `"configured":true`.

**3. Legarea jocului de Worker**
1. În repository: **Settings** → **Secrets and variables** → **Actions** → tab-ul **Variables** → **New repository variable**.
2. Pune **Name:** `API_URL` și **Value:** adresa Worker-ului.
3. Pornește publicarea: **Actions** → **Publicare pe GitHub Pages** → **Run workflow**.

Gata: jocul de pe GitHub Pages salvează scorurile online, iar „Clasament” arată top 10.

Setări opționale ale Worker-ului (ca variabile simple): `GITHUB_REPO`, `GITHUB_BRANCH`, `LEADERBOARD_PATH`, `ALLOWED_ORIGINS`. Valorile implicite sunt cele ale acestui repository și ale site-ului `https://alexandrustoian.github.io`.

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
src/validation.js       verificarea scorurilor, comună pentru server și Worker
worker/src/index.js     Worker-ul Cloudflare (clasament online pentru GitHub Pages)
worker/worker.js        Worker-ul într-un singur fișier, gata de lipit în Cloudflare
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
