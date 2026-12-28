# Laura Poyner · Portfolio

Åbn `dist/index.html` i en browser eller brug Live Server i VS Code. Siderne er lavet i HTML, CSS og almindelig JavaScript. Alle billeder og skrifttyper følger med. Du skal ikke installere npm-pakker.

## Sådan opdaterer du siden

| Når du vil ændre | Redigér |
| --- | --- |
| Intro, kompetencer og forsideportræt | `dist/index.html` |
| Projekter, SoMe-cases, billeder og kontaktlinks | `dist/js/indhold.js` |
| Om mig, CV og frivilligt arbejde | `dist/om-mig.html` |
| Farver og layout | `dist/css/stil.css` |
| Menu, visning af cases og fotogalleri | `dist/js/site.js` |

### Tilføj fotos

1. Læg dine fotos i `dist/billeder/`. Brug f.eks. WebP eller JPG og filnavne med små bogstaver og bindestreger. En lang side på 1.600–2.000 pixel er et godt udgangspunkt.
2. Åbn `dist/js/indhold.js`. Tilføj en linje i listen `fotos` for hvert billede. Angiv en kort beskrivelse af motivet i `alt`.
3. Det første billede i listen vises også på forsiden.

```js
{ id: 'kamp-i-valby', fil: 'billeder/kamp-i-valby.webp', kategori: 'Sport', alt: 'En spiller griber bolden i endzonen i Valby' },
```

Du kan frit blande høj- og bredformat. Galleriet beskærer forhåndsvisningerne og viser hele billedet, når man åbner det. Kategorierne dannes ud fra listen.

### Del en ny case

Kopiér et objekt i `projekter` eller `cases` i samme fil. Ret titel og tekster, og giv casen et kort, unikt `id` uden mellemrum. Feltet `billede` kan indeholde en sti som `billeder/butik.webp`. Til en mobil plukliste kan du bruge formatet `plukliste`. Brug kun illustrationen med fiktive tal til Salg & lager. Skærmbilleder fra analysesystemet skal holdes ude af porteføljen, også i andre cases. Brug helst et bredt skærmbillede uden kundeoplysninger eller interne nøgletal. I en SoMe-case kan du også bruge et opslag i højformat.

Hvis en case passer under flere filtre, kan du sætte `kategori: 'SoMe'` og `ogsaa: ['Grafisk design']` på samme case. Den vises én gang i oversigten og kan findes under begge filtre.

Brug et bredt skærmbillede i `billede` og et højformat i `mobil` til alle projekter i kategorierne `Hjemmesider` og `Webapps`. Udfyld `alt` med en kort beskrivelse af motivet. Se Copenhagen Bowl som eksempel. Begge visninger vises på projektkortet og kan åbnes i fuld størrelse inde i casen.

For en serie skal du angive første grafik i `billede` med en beskrivelse i `alt`. Tilføj resten i `serie` som par af filsti og beskrivelse. Se Segway for brede kort og Copenhagen Bowl for lodrette opslag.

Til en videocase vælger du kategorien `Video` og udfylder listen `film`. Hvert klip har en `titel`, en varighed i `tid` (m:ss), en sti til `video` (MP4 med H.264 og AAC i `dist/video`) samt et `billede` uden undertekster med en beskrivelse i `alt`. Første klip leverer forsidebilledet. Ved flere klip vises en videovælger som i Rookie Day.

Angiv felterne `link` og `linktekst` for at linke til en hjemmeside, en reel eller et opslag. Udelad dem ved interne projekter. Åbn casen og kopiér adressen for at dele den. Bevar eksisterende id’er, så tidligere delte links stadig virker.

### Portræt og grafik

Forsiden bruger det fritlagte portræt fra CV’et. Ved udskiftning egner et lodret billede med gennemsigtig baggrund og luft over hovedet sig bedst. Sportsbilledet er fra samme CV. Navnet og de to håndskrevne overskrifter ligger som SVG-grafik i `dist/ikoner/`. Brødteksten bruger DM Sans, hvis licens følger med i `dist/fonte/`.

## Udgivelse på Render

Projektet er et **Static Site**. Koden ligger i [Laurapoyner/laurapoyner](https://github.com/Laurapoyner/laurapoyner). Den valgte branch er `main`, publiceringsmappen er `dist`, og kontrolkommandoen er `node tjek.mjs`.

Kør gerne `node tjek.mjs` fra projektets rod, før du sender ændringer til GitHub. Kontrollen fanger bl.a. manglende billeder og ugyldige id’er. Når automatisk udgivelse er slået til, starter en opdatering på Render ved push til `main`. Du kan følge status under **Events** på Render.

Alle filer i dette repository er offentligt tilgængelige. Undlad at lægge originale dokumenter med private oplysninger eller interne salgsdata ind i projektet.
