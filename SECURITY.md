# Securitate

## Cum raportezi o problemă de securitate

Dacă găsești o vulnerabilitate în joc, în server sau în Worker-ul de clasament, **nu o publica într-un issue**. Folosește raportarea privată de pe GitHub: tab-ul **Security** → **Report a vulnerability**. Îți răspund cât de repede pot.

## Ce protecții are proiectul

- **Fără secrete în cod.** Cheia GitHub folosită de clasament există doar ca secret în Cloudflare (`GITHUB_TOKEN`). Repository-ul nu conține parole, chei sau tokenuri.
- **Scoruri verificate pe server.** Serverul (sau Worker-ul) alege țările fiecărui joc, semnează sesiunea și recalculează punctajul. Scorurile inventate, repetate sau trimise prea repede sunt respinse.
- **Limite de cereri** pe adresă IP. Clasamentul e ținut scurt timp în cache. Când GitHub se apropie de limita de cereri, statisticile se opresc, ca scorurile să se salveze în continuare.
- **Doar site-ul jocului** poate trimite scoruri (verificare de origine, CORS), iar cererile trebuie să fie JSON.
- **Content-Security-Policy:** pagina poate rula doar scripturi proprii și poate trimite cereri doar spre Worker-ul de clasament.
- **Numele din clasament** sunt curățate (fără HTML, fără caractere invizibile), filtrate pentru cuvinte nepotrivite în română și engleză (`src/moderation.js`, inclusiv variante mascate ca `p1zd4` sau `f.u.c.k`) și afișate întotdeauna ca text.
- **Publicarea automată** (GitHub Actions) are permisiuni minime, iar acțiunile sunt fixate pe commit-uri exacte.
- **Dependabot** și **CodeQL** verifică automat dependențele și codul.
- **Ramurile `main` și `clasament`** sunt protejate printr-o regulă GitHub (ruleset): nu pot fi șterse, iar istoricul lor nu poate fi rescris (force push).

## Recomandări pentru întreținere

- Cheia GitHub a Worker-ului are acces **doar** la `country-founder-clasament`, cu dreptul **Contents: Read and write**. Reînnoiește-o înainte să expire și șterge cheile vechi.
- Clasamentul stă într-un repository de date separat (`country-founder-clasament`), așa că o cheie compromisă nu poate modifica jocul.
