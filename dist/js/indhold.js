// Her redigerer du tekst og billeder. Filstier tager udgangspunkt i dist/.
// Angiv en billedsti i "billede", hvis et skærmbillede skal erstatte en illustration.
// Tilføj en case ved at kopiere et helt objekt. Brug et unikt id uden mellemrum.
const kontakt = {
  email: 'laurapoyner@hotmail.com',
  foto: 'seenbypoyner',
  github: 'Laurapoyner'
};

const projekter = [
  {
    id: 'huset',
    titel: 'HUSET Men & Women',
    kategori: 'Hjemmesider',
    kort: 'En hjemmeside, hvor butikken selv kan skifte billeder, brands og åbningstider.',
    illustration: 'web',
    billede: '',
    fag: ['Nuxt', 'Vue.js', 'MongoDB', 'CMS'],
    opgave: 'I en tøjbutik skifter både sortimentet og åbningstiderne med sæsonen. Jeg ville gøre det lige så nemt at opdatere hjemmesiden som at skifte et skilt i vinduet.',
    loesning: 'Jeg byggede et administrationsmodul, hvor medarbejderne kan sammensætte sider af tekst, billeder og gallerier. De kan ændre åbningstider og brands ét sted og se ændringerne på hjemmesiden uden at skulle redigere i koden.',
    rolle: 'Jeg stod for brugerflade, udvikling, database og opsætning af domænet.',
    link: 'https://husethvs-cms.onrender.com/',
    linktekst: 'Besøg HUSET'
  },
  {
    id: 'lageranalyse',
    titel: 'Salg & lager',
    kategori: 'Systemer',
    kort: 'Et analyseværktøj, der samler salgs- og lagerdata fra forskellige kassesystemer.',
    illustration: 'lager',
    billede: '',
    fag: ['Dataanalyse', 'Dataintegration', 'UX'],
    opgave: 'Hvilke varer skal vi købe hjem igen, og hvad ligger der for meget af på lageret? Et skift af kassesystem gjorde det svært at sammenligne tallene med tidligere sæsoner.',
    loesning: 'Jeg samlede historiske og aktuelle tal i ét værktøj. Man kan gå fra et overblik over en kollektion til én farve og størrelse, så indkøberen kan se, om det er hele modellen eller kun en bestemt variant, der sælger.',
    rolle: 'Jeg kortlagde behovene i butikken, sammenholdt data fra de to systemer og udviklede analysevisningen.'
  },
  {
    id: 'opfyldning',
    titel: 'Fra salg til opfyldning',
    kategori: 'Systemer',
    kort: 'En digital plukliste til de varer, der skal fra lageret ud i butikken.',
    illustration: 'mobil',
    billede: '',
    fag: ['REST API', 'Automatisering', 'Mobildesign'],
    opgave: 'Når den sidste trøje i en bestemt størrelse er solgt fra stativet, skal en ny findes på lageret. I en travl butik er den slags let at overse.',
    loesning: 'Jeg koblede kassens salgsdata til en digital opfyldningsliste. Medarbejderne kan se præcis hvilken model, farve og størrelse de skal finde, og krydse varerne af undervejs.',
    rolle: 'Jeg fandt muligheden for at hente data via et API og udviklede arbejdsgangen fra salg til færdig liste.'
  },
  {
    id: 'flagtraening',
    titel: 'Træningsplan til flag football',
    kategori: 'Hjemmesider',
    kort: 'En webapp til at finde øvelser og holde styr på tiden ude på banen.',
    illustration: 'playbook',
    billede: '',
    fag: ['JavaScript', 'Mobil UX', 'QR-koder'],
    opgave: 'En træner kan have en god plan hjemmefra, men pludselig står der kun otte spillere på banen. Så er det rart at kunne finde en øvelse, der passer til dem, der er mødt op.',
    loesning: 'Jeg har lavet et øvelsesbibliotek, hvor træneren kan sortere efter blandt andet angreb, forsvar og antal spillere. Til selve træningen har jeg arbejdet med tidtagning, video med tidskoder og deling via QR-koder.',
    rolle: 'Jeg har omsat min erfaring som spiller til en webapp, der kan bruges direkte fra telefonen.',
    link: 'https://flagfootball-workoutplan.onrender.com/',
    linktekst: 'Prøv træningssystemet'
  }
];

const cases = [
  {
    id: 'talentcamp',
    titel: 'Kvindelandsholdet i flag football',
    kategori: 'Rekruttering',
    kort: 'En reel, der inviterer nye spillere med til en åben landsholdstræning.',
    illustration: 'reel',
    billede: '',
    fag: ['Instagram Reels', 'Videoredigering', 'Tekst'],
    opgave: 'Hvordan får man en atlet, der aldrig har spillet flag football, til at overveje at prøve kræfter med landsholdet?',
    loesning: 'Jeg klippede en personlig fortælling sammen med spilsekvenser og billeder fra EM. Jeg gav budskabet om, at alle kan begynde, en central plads. Tid og sted står i en diskret grafik, så man stadig kan se spillerne og deres reaktioner.',
    rolle: 'Jeg medvirkede selv, klippede videoen og skrev opslaget på dansk og engelsk.'
  },
  {
    id: 'copenhagen-bowl',
    titel: 'Copenhagen Bowl',
    kategori: 'Event',
    kort: 'Kommunikation på tværs af sociale medier og turneringens hjemmeside.',
    illustration: 'bowl',
    billede: '',
    fag: ['Sociale medier', 'Web', 'Eventkommunikation'],
    opgave: 'Når spillere og hold samles til en international turnering, er der både praktiske spørgsmål og forventninger til oplevelsen på banen.',
    loesning: 'Jeg arbejder med samspillet mellem hjemmesiden og de sociale medier. På hjemmesiden kan deltagerne finde information igen. På sociale medier kan jeg fortælle om holdene og vise glimt fra turneringen.',
    rolle: 'Jeg har ansvar for sociale medier og web i det frivillige team bag Copenhagen Bowl.'
  },
  {
    id: 'huset-live',
    titel: 'Live fra HUSET',
    kategori: 'E-commerce',
    kort: 'Live-shopping, hvor kunderne kan se tøjet i bevægelse og stille spørgsmål.',
    illustration: 'live',
    billede: '',
    fag: ['Live-shopping', 'Sprii', 'Shopify'],
    opgave: 'I den fysiske butik kan kunden mærke et materiale eller spørge, hvordan en skjorte sidder. Det er sværere at vurdere ud fra et enkelt produktbillede.',
    loesning: 'Med live-shopping kunne vi vise tøjet på, kombinere styles og svare på spørgsmål, mens kunderne så med. Jeg arbejdede med koblingen mellem det indhold, vi delte, og de produkter, kunderne kunne købe.',
    rolle: 'Som medejer havde jeg ansvar for webshop og digital markedsføring og arbejdede med både indhold og den tekniske opsætning.'
  }
];

// Tilføj dine fotos her. Slet demo-felterne på de fotos, du selv har taget.
// Det første billede bruges også på forsiden. Kategorierne dannes automatisk.
const fotos = [
  { id: 'strandportraet', fil: 'billeder/demo-portraet.webp', kategori: 'Portræt', alt: 'Sort-hvidt portræt i vinden ved havet', demo: true },
  { id: 'kamp', fil: 'billeder/demo-loeb.webp', kategori: 'Sport', alt: 'Flag football-spiller i løb med bolden', demo: true },
  { id: 'klitter', fil: 'billeder/demo-kyst.webp', kategori: 'Natur', alt: 'En sti gennem klitterne i aftenlys', demo: true },
  { id: 'hold', fil: 'billeder/demo-hold.webp', kategori: 'Sport', alt: 'Spillere i røde trøjer samlet før kampstart', demo: true },
  { id: 'mode', fil: 'billeder/demo-mode.webp', kategori: 'Portræt', alt: 'Mand i lys skjorte i skarpt sollys', demo: true },
  { id: 'detalje', fil: 'billeder/demo-bold.webp', kategori: 'Sport', alt: 'En hånd om en amerikansk fodbold i sort-hvid', demo: true }
];
