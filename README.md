# Găsește țara

*(repository: `country-founder`)*

Quiz de geografie cu harta lumii. Pe hartă se văd doar granițele țărilor. Jucătorul alege un **continent** (Europa, Asia, Africa, America de Nord, America de Sud, Oceania sau toată lumea), iar harta se centrează pe el. Apoi primește pe rând **20 de țări** (mai puține pe continentele mici) și trebuie să dea click pe fiecare. Țările găsite se colorează în verde. La final, scorul intră într-un **clasament separat pentru fiecare continent**.

Jocul are trei **moduri**, alese pe ecranul de start: **Numele țării** (primești numele țării), **Capitală** (primești numele capitalei și cauți țara ei) și **Trivia** (primești o întrebare de cultură generală, de ex. „În ce țară s-a născut Mozart?”, și cauți țara). Capitalele, în română, sunt în `src/capitals.js`. Țările la care capitala are aproape același nume ca țara (de exemplu Kuweit, Panama sau Mexic) nu apar în modul „Capitală”. Întrebările de trivia (peste 1.000, în română și engleză) sunt în **`public/trivia.json`**, câte o listă pentru fiecare țară, după codul ei ISO, cu câte o întrebare pe rând: `["text în română", "text în engleză"]`. Fișierul se poate edita direct pe GitHub: după salvare, site-ul se actualizează singur. Jocul descarcă fișierul doar când începe un joc Trivia și ține minte, în browser, ce întrebări a primit jucătorul, ca să le aleagă întâi pe cele nevăzute. În modul „Trivia” apar doar țările care au întrebări în fișier. **O țară nouă** adăugată în fișier apare în jocurile cu clasament online abia după ce actualizezi Worker-ul (`npm run build:worker` și lipești din nou `worker/worker.js` în Cloudflare). Întrebările noi pentru țări care există deja apar imediat. Fiecare mod are clasamentul lui: în fișierul de clasament, modul „Capitală” folosește chei ca `capitale:europe`, iar modul „Trivia” chei ca `trivia:europe`.

Jocul e în **română** (implicit) sau **engleză**, cu butonul **RO / EN** din colțul ecranului de start; alegerea e ținută minte în browser. Toate textele, numele țărilor și ale capitalelor se schimbă odată cu limba. Traducerile sunt în `src/i18n.js`, numele țărilor în engleză în `src/data/countries.json` (câmpul `en`), iar capitalele în engleză în `src/capitals.js` (`CAPITALS_EN_DIFF`). Clasamentele sunt aceleași pentru ambele limbi.

Statele prea mici ca să fie nimerite cu click pe harta continentului nu intră în joc (de exemplu, Vaticanul, Monaco, Singapore sau insulele mici din Caraibe și Pacific). Pragul se calculează separat pentru fiecare hartă: Slovenia intră în jocul pe Europa, dar nu și în „Toată lumea”, unde e prea mică. Pragurile sunt în `src/geo.js`, iar `npm run data` afișează lista țărilor excluse. Cipru e scos separat din toate jocurile, fiind prea greu de nimerit (lista `EXCLUDED` din `src/config.js`).

Țări pe sesiune: Europa, Asia, Africa și Toată lumea 20, America de Nord 15, America de Sud 10, Oceania 5 (setarea `questions` din `src/config.js`).

## Cum se calculează punctajul

Toate țările valorează la fel. Contează doar **timpul** și **greșelile**:

- **Timp:** maximum **1.000 de puncte** pe țară, care scad liniar, la fiecare sutime de secundă, până la **100 de puncte** la 15 secunde. Un răspuns corect dat și mai târziu valorează tot 100.
- **Greșeli:** fiecare greșeală scade **1/3** din puncte. După o greșeală rămân 2/3, după două rămâne 1/3, iar după a treia țara e arătată și valorează 0. „Sari peste” arată și el țara, tot cu 0 puncte.

```
puncte = (100 + 900 × max(0, 1 − secunde/15)) × (1 − greșeli/3)
```

**La puncte egale** contează timpul total real, în miimi de secundă (`timeMs`). El se măsoară de când apare fiecare întrebare pe ecran, deci și în timpul animației, când cronometrul pentru puncte încă stă pe 0; fereastra de greșeală nu se pune. De aceea, doi jucători cu punctajul maxim (19.700 la 20 de țări) sunt totuși departajați. Scorurile vechi, fără timp salvat, stau sub cele cu timp.

Formula se află în [`src/config.js`](src/config.js) și o folosesc jocul, serverul și Worker-ul. La salvare se verifică și că timpii declarați nu însumează mai mult decât a durat de fapt jocul pe server.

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
**https://pauzadejoc.ro/** (configurarea e în `.github/workflows/pages.yml`; domeniul e setat în Settings → Pages → Custom domain). Vechea adresă pauzadejoc.ro/country-founder/ trimite tot aici.

Pe GitHub Pages nu rulează serverul Node.js. Fără alte setări, clasamentul e local, iar fiecare jucător își vede scorurile salvate în browserul lui. Pentru un clasament online comun, vezi secțiunea următoare (Cloudflare Worker).

Ca să funcționeze, o singură dată: în repository, la **Settings → Pages → Build and deployment → Source**, alege **GitHub Actions**.

## Clasament online pentru GitHub Pages (Cloudflare Worker)

GitHub Pages găzduiește doar fișiere statice, deci jocul de acolo nu poate salva singur scoruri. Pentru un clasament comun folosim un **Worker Cloudflare**, adică un mic program online, gratuit pentru un joc ca ăsta:

```
Jocul (GitHub Pages) → Worker Cloudflare (ține cheia GitHub secretă, verifică scorul) → country-founder-clasament (clasament.json)
```

- Scorurile se salvează în **`clasament.json`**, în repository-ul de date privat **`country-founder-clasament`**, separat de cod (câte o listă pe continent). Cheia Worker-ului are acces **doar** la acel repository, deci nu poate modifica jocul. Ramura `clasament` din acest repository e doar o arhivă a datelor vechi.
- Butonul „Clasament” arată **top 10** pe continentul ales, citit din același fișier, și **numărul de jocuri terminate** pe acel continent (jocuri cu scor salvat, din `statistici.json`).
- Fișierul păstrează cele mai bune **200 de scoruri pe continent**, pentru că API-ul GitHub citește conținutul fișierelor doar până la 1 MB.
- **Statistici** (doar pentru tine, pe GitHub): fișierul **`statistici.json`**, în același repository de date, numără jocurile **începute**, **terminate** (chiar dacă scorul nu e salvat) și cu scor **salvat**, în total și pe continente. Conține doar numere, fără date personale.
- Worker-ul folosește aceeași verificare a scorurilor ca serverul Node.js (`src/validation.js`).
- Codul e în `worker/src/index.js`, iar `worker/worker.js` e varianta într-un singur fișier, gata de lipit în Cloudflare. O regenerezi cu `npm run build:worker`.

### Pași de configurare, o singură dată

**1. Cheia GitHub, folosită doar de Worker**
1. Intră pe github.com → poza de profil → **Settings** → **Developer settings** → **Personal access tokens** → **Fine-grained tokens** → **Generate new token**.
2. Completează câmpurile:
   - **Token name:** `country-founder-clasament`;
   - **Expiration:** de exemplu un an;
   - **Repository access:** **Only select repositories** → `country-founder-clasament` (repository-ul de date, nu cel cu codul);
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

Setări opționale ale Worker-ului (ca variabile simple): `GITHUB_REPO`, `GITHUB_BRANCH`, `LEADERBOARD_PATH`, `STATS_PATH`, `ALLOWED_ORIGINS`, plus secretul `SESSION_SECRET`. Valorile implicite sunt `alexandrustoian/country-founder-clasament`, ramura `main` și site-urile `https://pauzadejoc.ro`, `https://www.pauzadejoc.ro` și `https://alexandrustoian.github.io`.

## Structura proiectului

```
index.html              pagina jocului
src/main.js             harta (D3), logica jocului, ecranele
src/config.js           continentele, modurile de joc, numărul de țări și formula de punctaj
src/capitals.js         capitalele țărilor, în română și engleză (modul „Capitală”)
public/trivia.json      întrebările de cultură generală, în română și engleză (modul „Trivia”)
src/trivia.js           citirea întrebărilor și ținerea minte a celor deja văzute
src/i18n.js             traducerile (română / engleză), butonul de limbă și ?lang=en
public/whist/index.html tabelul de scor pentru whist (RO / EN), o singură pagină, fără build
public/robots.txt       reguli pentru motoarele de căutare
public/sitemap.xml      lista paginilor (RO și EN), pentru Search Console
public/og-image.jpg     imaginea de previzualizare a linkului
src/geo.js              proiecțiile hărții și pragul pentru țări prea mici
src/leaderboard.js      comunicarea cu API-ul de clasament
src/style.css           stilurile
src/data/countries.json cele 196 de țări din joc (generat de scripts/build-data.mjs)
server/index.js         serverul Express: site + API
server/validate.js      verificarea scorurilor trimise
server/store.js         clasamentul, salvat în data/clasament.json
server/games.js         sesiunile de joc (serverul alege țările)
src/validation.js       verificarea scorurilor, comună pentru server și Worker
src/moderation.js       filtrul de nume nepotrivite (română și engleză)
worker/src/index.js     Worker-ul Cloudflare (clasament online pentru GitHub Pages)
worker/worker.js        Worker-ul într-un singur fișier, gata de lipit în Cloudflare
```

## Motoare de căutare (Google, Bing)

Site-ul are `public/robots.txt` (indexarea e permisă) și `public/sitemap.xml`, cu cele două variante ale paginii: română (`https://pauzadejoc.ro/`) și engleză (`https://pauzadejoc.ro/?lang=en`). `index.html` are adresa oficială (canonical), legăturile `hreflang` între limbi și etichete Open Graph pentru previzualizarea linkului, cu imaginea `public/og-image.jpg` (1200×630). În engleză, `src/i18n.js` schimbă titlul, descrierea, canonical și Open Graph. Butonul RO / EN schimbă și adresa din bara browserului, așa că un link copiat se deschide în aceeași limbă.

Înregistrarea la motoarele de căutare se face o singură dată, manual:

1. **Google Search Console** (search.google.com/search-console): adaugă proprietatea de tip *Domeniu* `pauzadejoc.ro` și verifică-o cu înregistrarea TXT în DNS. Apoi, la *Sitemapuri*, trimite `sitemap.xml`, iar la *Inspecția adresei URL* cere indexarea pentru `https://pauzadejoc.ro/`.
2. **Bing Webmaster Tools** (bing.com/webmasters): importă site-ul din Search Console. Bing alimentează și DuckDuckGo, Yahoo și Ecosia.

Când se schimbă mult conținutul, actualizează `lastmod` din `sitemap.xml`.

## Securitate

Detaliile sunt în [SECURITY.md](SECURITY.md). Pe scurt:

- **Fără secrete în cod:** cheia GitHub a clasamentului există doar ca secret în Cloudflare.
- **Scoruri verificate:** serverul sau Worker-ul alege țările, semnează sesiunea, recalculează punctajul și respinge scorurile inventate, repetate sau trimise prea repede.
- **Protecție la abuz:** limite de cereri pe IP, cache de 20 de secunde pentru clasament și oprirea statisticilor când GitHub se apropie de limita de cereri.
- **Doar site-ul jocului** poate trimite scoruri, iar cererile trebuie să fie JSON.
- **Filtru de nume** în română și engleză (`src/moderation.js`). Prinde și variante mascate (`p1zd4`, `f.u.c.k`, cu sau fără diacritice) și nu blochează nume normale ca Paula, Dickens sau Mercur. Cuvinte noi se adaugă în listele din fișier.
- **Content-Security-Policy** pe site și headere de securitate pe serverul Node.js.
- **GitHub Actions** cu permisiuni minime și acțiuni fixate pe commit-uri; **Dependabot** și **CodeQL** verifică automat dependențele și codul.

Dacă serverul Node.js rulează în spatele unui proxy (de exemplu Hostinger, Render sau Nginx), setează `TRUST_PROXY=1`, ca limitele pe IP să folosească adresa reală a vizitatorului.

## API

- `GET /api/leaderboard?region=europe&mode=capitals&limit=20`: cele mai bune scoruri pentru un continent (`europe`, `asia`, `africa`, `northAmerica`, `southAmerica`, `oceania`, `world`) și un mod de joc (`countries`, implicit, sau `capitals`).
- `POST /api/games`: începe o sesiune, cu `{ region, mode }`. Răspunsul e `{ id, mode, codes }`, adică țările alese de server.
- `POST /api/scores`: salvează scorul unei sesiuni, cu `{ gameId, name, score, answers: [{ code, found, wrong, seconds, ms }] }`.

Scorurile se salvează în `data/clasament.json` (vezi mai sus).

Dacă site-ul e servit fără server (de exemplu, doar fișierele statice din `dist/`), clasamentul trece automat pe o variantă locală, salvată în browser.

## Date

- Harta vine din [world-atlas](https://github.com/topojson/world-atlas), pe baza datelor Natural Earth 1:50m.
- Numele țărilor vin din [i18n-iso-countries](https://github.com/michaelwittig/node-i18n-iso-countries).
- Lista are 196 de țări; Tuvalu lipsește din harta la scara 1:50m.
