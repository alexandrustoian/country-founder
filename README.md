# Clasamentul Country Founder

Ramura asta conține doar fișierul **`clasament.json`**, cu scorurile jucătorilor, câte o listă pentru fiecare continent, ordonată de la cel mai bun scor.

Fișierul e actualizat automat de Worker-ul Cloudflare la fiecare scor salvat (vezi `worker/` pe ramura `main`). Îl poți edita și de mână, de exemplu ca să ștergi un nume nepotrivit. Schimbarea apare imediat în joc.

Fișierul **`statistici.json`** numără jocurile **începute**, **terminate** și cu scor **salvat**, în total și pe continente. Se actualizează singur. Numerele pornesc de la momentul în care a fost adăugat Worker-ul cu statistici.

Codul jocului e pe ramura `main`.
