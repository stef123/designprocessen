# Designprocessens anatomi

Ett övningsverktyg om double diamond, design thinking och designmetoder från Högskolan Väst, fritt att använda i alla kurser och utbildningar. Samma upplägg som Webbsidans anatomi: Utforska, Metoder, Öva, Case och Ordlista.

## Filer

- `index.html` – sidans struktur och flikarna
- `style.css` – utseendet (färger högst upp i `:root`)
- `app.js` – logiken: diamanten, korten, övningarna, ordlistan
- `mallar/` – utskriftsmallar i A4 liggande, som HTML och PDF
- `data.js` – **allt innehåll**: faser, metodkort, övningar, case och ordlista. Redigera här för att ändra texter eller lägga till metoder och övningsfrågor.

## Publicera på GitHub Pages

1. Skapa ett repo, till exempel `designprocessens-anatomi`, och lägg de fyra filerna i roten.
2. Settings → Pages → Source: *Deploy from a branch*, välj `main` och `/ (root)`.
3. Sidan hamnar på `https://<användarnamn>.github.io/designprocessens-anatomi/`.

Inget byggsteg behövs. Sidan fungerar också om man öppnar `index.html` direkt.

## Data och databas

Sidan är helt statisk. Studenternas övningsresultat sparas bara i deras egen webbläsare (localStorage). Vill du samla in svar eller se studenternas framsteg behövs en extern tjänst, till exempel Supabase eller Firebase, eftersom GitHub Pages inte kan köra någon server eller databas.

## Logotyp

Högskolan Västs logotyp ligger i `img/`: den vita versionen (`university-west-logo-white.png`) visas i det mörka sidhuvudet, den blå (`university-west-logo-blue.png`) finns för ljusa bakgrunder.

## Idébank – metoder att lägga till senare

- Discover: kontextuell observation/skugga, enkät, konkurrentanalys, dagboksstudie, intressentkarta
- Define: jobs to be done, 5 varför, problemträd
- Develop: brainwriting (6-3-5), worst possible idea, storyboard, moodboard
- Deliver: wireframe → klickbar prototyp, A/B-test, tillgänglighetsgranskning
