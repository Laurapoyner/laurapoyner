// Her redigerer du tekst og billeder. Filstier tager udgangspunkt i dist/.
// Billeder og videoer ligger i dist/billeder og dist/video.
// Tilføj en case ved at kopiere et helt objekt. Brug et unikt id uden mellemrum.
const kontakt = {
  email: 'hej@laurapoyner.dk',
  foto: 'seenbypoyner',
  github: 'Laurapoyner',
  linkedin: 'https://www.linkedin.com/in/laurapoyner/'
};

const projekter = [
  {
    id: 'west-coast-combat',
    titel: 'West Coast Combat',
    kategori: 'Hjemmesider',
    kort: 'Jeg byggede MMA-klubbens hjemmeside, fotograferede og filmede træningen og satte westcoastcombat.dk op.',
    billede: 'billeder/west-coast-combat-computer.webp',
    mobil: 'billeder/west-coast-combat-mobil.webp',
    alt: 'West Coast Combats forside med video fra MMA-træningen i Ringkøbing',
    fag: ['Webdesign', 'Webudvikling', 'Foto', 'Video', 'Domæneopsætning'],
    opgave: 'Hvordan foregår en MMA-træning, og kan jeg være med som nybegynder? Det ville jeg gerne give svar på, allerede inden man træder ind i træningssalen hos West Coast Combat i Ringkøbing.',
    loesning: 'Jeg lod en video fra træningen fylde forsiden. Herfra kan man gå direkte til hold og træningstider, finde ud af, hvordan man aftaler en prøvetræning, eller melde sig ind. På mobilen har jeg placeret teksten under selve sparringen, så man stadig kan følge bevægelserne.',
    rolle: 'Jeg stod selv for hele hjemmesiden fra design og udvikling til opsætning af domænet westcoastcombat.dk. Jeg tog også billederne og optog og klippede videoerne fra træningen.',
    link: 'https://westcoastcombat.dk/',
    linktekst: 'Besøg West Coast Combat',
    foto: 'sparring',
    henvisning: 'Se foto fra træningen'
  },
  {
    id: 'copenhagen-bowl',
    titel: 'Copenhagen Bowl',
    kategori: 'Hjemmesider',
    kort: 'Fra den første Google-søgning til holdtilmelding, livescore og livestreams.',
    billede: 'billeder/copenhagen-bowl-computer.webp',
    mobil: 'billeder/copenhagen-bowl-mobil-hel.webp',
    alt: 'Forsiden til Copenhagen Bowl 2027 med holdtilmelding og link til turneringens YouTube-kanal',
    fag: ['Webudvikling', 'SEO', 'Holdtilmelding', 'SportApp API'],
    opgave: 'Før et hold beslutter sig for at tage til København, skal det kunne finde turneringen, se hvilken division det passer ind i og læse reglerne. Når holdet er klar, skal det være nemt at tilmelde sig.',
    loesning: 'Jeg har arbejdet med søgemaskineoptimering (SEO), så hold kan finde Copenhagen Bowl, når de søger efter flag football-turneringer. På forsiden har jeg samlet dato, spillested og en tydelig vej til tilmelding. Under turneringen kan spillere og tilskuere følge kampprogram, livescore og stillinger via SportApps API eller se udvalgte kampe på livestream.',
    rolle: 'Jeg udvikler og driver hjemmesiden og står for SEO og integrationen med SportApp. Jeg deler ansvaret for turneringens sociale medier med andre frivillige.',
    link: 'https://copenhagenbowl.com/',
    linktekst: 'Besøg Copenhagen Bowl',
    grafik: 'copenhagen-bowl',
    henvisning: 'Se eksempler fra Instagram'
  },
  {
    id: 'huset',
    titel: 'HUSET Hvide Sande',
    kategori: 'Hjemmesider',
    kort: 'Jeg redesignede HUSETs hjemmeside, så man kan vælge mellem de to butikker direkte fra forsiden.',
    billede: 'billeder/huset-computer.webp',
    mobil: 'billeder/huset-mobil.webp',
    alt: 'HUSETs nye forside med teksten ”Klædt på til Vestkysten”, bølger i baggrunden og links til HUSET og Husets Outlet',
    fag: ['Redesign', 'Webudvikling', 'Tre sprog'],
    opgave: 'Som tidligere medejer af HUSET kender jeg de spørgsmål, vi ofte fik i butikken. Hvilke mærker fører I? Og hvor ligger jeres outlet?',
    loesning: 'Jeg gav HUSET og Husets Outlet hver sin knap på forsiden. Herfra kan man se, hvilke mærker den enkelte butik fører, og få vist vej til døren. Med bølgerne i baggrunden og overskriften ”Klædt på til Vestkysten” ville jeg give besøgende en fornemmelse af Hvide Sande, allerede inden de kommer til byen.',
    rolle: 'Jeg stod for design, udvikling og opsætning på butikkens eget domæne. Jeg tilpassede siden til både mobil og computer og gjorde den tilgængelig på dansk, tysk og engelsk.',
    link: 'https://www.husethvs.dk/',
    linktekst: 'Besøg HUSET'
  },
  {
    id: 'holstebro-dragons',
    titel: 'Holstebro Dragons',
    kategori: 'Hjemmesider',
    kort: 'En klubside under udvikling. Holdsport holder træningstiderne ajour, og klubben kan opdatere galleriet direkte fra Google Drev.',
    billede: 'billeder/holstebro-dragons-computer.webp',
    mobil: 'billeder/holstebro-dragons-mobil-hel.webp',
    alt: 'Holstebro Dragons’ forside med to spillere i klubbens røde og sorte farver',
    fag: ['Webdesign', 'Webudvikling', 'Foto', 'Holdsport', 'Google Drev'],
    opgave: 'Når en træning flytter fra tirsdag til onsdag, skal en frivillig så rette tiden to steder? Det ville jeg gerne spare klubben for. Det skulle også være nemt at dele billeder fra sidelinjen, selv hvis man aldrig har redigeret en hjemmeside før.',
    loesning: 'Hjemmesiden henter automatisk hold og træningstider fra Holdsport. Når klubben ændrer noget dér, følger hjemmesiden med. Galleriet fungerer på samme måde med Google Drev. En frivillig kan oprette en mappe til søndagens kamp og lægge billederne i den. Så dukker de automatisk op i galleriet.',
    rolle: 'Jeg har designet og udviklet hjemmesiden og selv taget alle billederne på den. Jeg har også koblet siden til Holdsport og Google Drev, så de frivillige kan opdatere indholdet i de værktøjer, de allerede bruger.'
  },
  {
    id: 'lageranalyse',
    titel: 'Salg & lager',
    kategori: 'Systemer',
    kort: 'Hvilke varer skal vi bestille igen? Jeg koblede data fra kassesystemets API med tidligere sæsoners salg og lager.',
    illustration: 'lager',
    salg: 'Sammenlign omsætning, antal solgte varer og bruttoavance med samme periode sidste år, fordelt på butikker, mærker og varegrupper.',
    lager: 'Se lagerets alder, hvor meget kapital varerne binder, og hvor stor en andel der er solgt på 3, 6 eller 12 måneder.',
    fag: ['API-integration', 'Dataanalyse', 'Indkøb'],
    opgave: 'Da HUSET skiftede kassesystem, blev det svært at sammenligne nye salgstal med tidligere sæsoner. Før næste indkøb skulle vi kunne se, hvad der solgte godt, og hvor vi havde købt for meget hjem.',
    loesning: 'Systemet henter automatisk salgs- og lagerdata via kassesystemets API og samler dem med historiske data fra det tidligere system. Indkøberen kan gå fra et mærke til en enkelt model og se, om den sorte trøje skal genbestilles i alle størrelser eller kun i medium.',
    rolle: 'Jeg byggede integrationen og udviklede begge visninger. I lageranalysen sørgede jeg for, at også varer uden salg kommer med. De er nemme at overse, hvis man kun tager udgangspunkt i det, der er gået gennem kassen.',
    relateret: 'projekter#opfyldning',
    henvisning: 'Se, hvordan salget bliver til en plukliste'
  },
  {
    id: 'opfyldning',
    titel: 'Fra salg til opfyldning',
    kategori: 'Systemer',
    kort: 'En digital plukliste til de varer, der skal fra lageret ud i butikken.',
    format: 'plukliste',
    billede: 'billeder/opfyldning-mobil.webp',
    varefoto: 'billeder/opfyldning-varer.webp',
    mobilvideo: 'video/opfyldning-mobil.mp4',
    alt: 'HUSETs opfyldningsliste på mobilen med dagens status, produktfoto, farve, størrelse og antal',
    fag: ['REST API', 'Automatisering', 'Mobildesign'],
    opgave: 'Når den sidste trøje i en bestemt størrelse er solgt fra stativet, skal en ny findes på lageret. I en travl butik er den slags let at overse.',
    loesning: 'Systemet henter automatisk dagens salg via kassesystemets API. På mobilen kan medarbejderne vælge afdeling, se et billede af varen og finde den rigtige farve og størrelse. De registrerer hver vare, efterhånden som de finder den.',
    rolle: 'Jeg udviklede integrationen og den mobile plukliste. Jeg gjorde det også muligt at se, hvad der stadig mangler, og hvilke varer der skal kontrolleres, fordi lageret står til nul.'
  },
  {
    id: 'flagtraening',
    titel: 'Træningsplan til flag football',
    kategori: 'Webapps',
    kort: 'En mobilvenlig webapp, der hjælper nye spillere og trænere med at finde øvelser og planlægge deres første træning.',
    billede: 'billeder/flagtraening-computer.webp',
    mobil: 'billeder/flagtraening-mobil-hel.webp',
    alt: 'Forsiden af Flag Træningssystem med video fra banen og genveje til øvelser og træningsplaner',
    fag: ['JavaScript', 'Database', 'Mobil UX', 'QR-koder'],
    opgave: 'Mange vil gerne prøve flag football, men det kan være svært at komme i gang med en ny sport på egen hånd. Hvilke øvelser skal man starte med, og hvordan sætter man dem sammen til en hel træning?',
    loesning: 'I øvelsesbiblioteket kan man finde øvelser til angreb og forsvar og filtrere efter, hvor mange spillere der er med. Man kan også oprette sine egne øvelser, gemme dem i en database og bruge dem igen i flere træningsplaner.',
    rolle: 'Jeg har brugt min erfaring som spiller til at udvikle en webapp, der også er nem at bruge på mobilen. Ude på banen kan man se videoklip med tidskoder, holde styr på tiden og dele træningsplanen via en QR-kode. Systemet er stadig under udvikling.'
  }
];

const cases = [
  {
    id: 'talentcamp',
    titel: 'Fra nybegynder til landsholdet',
    kategori: 'Video',
    ogsaa: ['SoMe'],
    kort: 'Jeg filmede og klippede en reel om min egen vej til kvindelandsholdet i flag football.',
    film: [
      { titel: 'Fra nybegynder til landsholdet', tid: '0:38', video: 'video/talentcamp.mp4', billede: 'billeder/landsholdet.webp', alt: 'Laura smiler i sin røde landsholdstrøje' }
    ],
    fag: ['Optagelse', 'Videoklipning', 'Instagram Reels'],
    opgave: 'Hvordan får man nogen til at møde op til en åben landsholdstræning i en sport, de aldrig har prøvet?',
    loesning: 'Jeg fortalte, hvor skeptisk jeg selv var, første gang nogen foreslog mig at prøve flag football. Jeg klippede min fortælling sammen med glimt fra træning og kamp, så nye spillere også kunne se, hvad de gik ind til.',
    rolle: 'Jeg stod selv for hele produktionen. Jeg udviklede idéen, filmede alt materialet og klippede videoen, som jeg også selv medvirker i. Jeg lavede også grafik og undertekster og skrev opslaget på dansk og engelsk.'
  },
  {
    id: 'em-paris',
    titel: 'EM i flag football · Paris 2025',
    kategori: 'SoMe',
    ogsaa: ['Grafisk design'],
    kort: 'Som SoMe-ansvarlig for Danmark dækkede jeg både kvinde- og herrelandsholdet under EM i Paris.',
    billede: 'billeder/em-kamp.webp',
    alt: 'Kampoptakt · Danmark mod Polen',
    format: 'opslag',
    serie: [
      ['billeder/em-portraet.webp', 'Spillerprofil · Agnete Kiørboe'],
      ['billeder/em-resultat.webp', 'Slutresultat · Danmark vandt 32–28 over Polen'],
      ['billeder/em-trup.webp', 'Den danske EM-trup'],
      ['billeder/em-program.webp', 'Kampprogram · gruppespillet'],
      ['billeder/em-interview.webp', 'Efter EM · cheftræner Lars Abrahamsen om sit højdepunkt']
    ],
    fag: ['Canva', 'Eventdækning', 'Grafisk design'],
    opgave: 'De, der fulgte med hjemmefra, skulle kunne se, hvem der var udtaget, hvornår Danmark spillede, og hvordan kampene gik.',
    loesning: 'Inden EM lavede jeg skabeloner i Canva til kampoptakter og resultater. Fra sidelinjen kunne jeg overføre et af mine billeder fra kampen til telefonen, sætte det ind i skabelonen og tilføje resultatet. Så kunne jeg dele opslaget lige efter slutfløjt uden at skulle have computeren frem.',
    rolle: 'Jeg stod for Danmarks samlede dækning på sociale medier. Før EM præsenterede jeg trupperne og spillerne. Under EM lavede jeg optakter og resultatopslag til hver kamp for både kvinde- og herrelandsholdet. Efter EM delte jeg cheftrænerens svar på tre spørgsmål i en karrusel. Her viser jeg et udpluk af opslagene om kvindelandsholdet, blandt andet fra kampen mod Polen.'
  },
  {
    id: 'huset-annoncer',
    titel: 'Digital annoncering for HUSET',
    kategori: 'Annoncering',
    ogsaa: ['SoMe', 'E-commerce'],
    kort: 'To eksempler på mine annoncer for HUSET Hvide Sande – live-shopping og efterårsjakker.',
    format: 'annoncer',
    billede: 'billeder/huset-preblack.webp',
    alt: 'Live-shopping',
    serie: [['billeder/huset-jakker.webp', 'Efterårsjakker']],
    fag: ['Meta Ads', 'Google Ads', 'E-commerce'],
    opgave: 'Hvordan får vi kunder til at opdage vores nye jakker på Facebook og finde dem i webshoppen, når de søger på Google?',
    rolle: 'Som medejer af HUSET Hvide Sande stod jeg for annonceringen på Facebook og Google. Jeg oprettede og justerede løbende kampagnerne. Her viser jeg to af de annoncer, jeg lavede – én for live-shopping og én for efterårsjakker.',
    loesning: 'På Facebook brugte jeg video og karruseller til at vise efterårsjakker og lede kunderne videre til webshoppen. Jeg kørte også salgskampagner, brugte retargeting til at nå tidligere besøgende og promoverede Reels og live-shopping.',
    google: 'Jeg kørte søgeannoncer på butikkens navn og arbejdede med Google Shopping og Performance Max. Her var kampagnerne blandt andet opdelt efter mærker og varegrupper.',
    analytics: 'I Google Analytics 4 kan jeg følge, hvordan kunderne finder webshoppen, og se, hvor i købsforløbet de falder fra.',
    soegeeksempel: {
      titel: 'Efterårsjakker til kvinder | HUSET Hvide Sande',
      beskrivelse: 'Se sæsonens jakker hos HUSET. Vælg mellem lette overgangsjakker og varme modeller til kolde dage.'
    },
    relateret: 'some-cases#huset-live',
    henvisning: 'Se, hvordan vi arbejdede med live-shopping'
  },
  {
    id: 'rookie-day',
    titel: 'Rookie Day · Flag Football Danmark',
    kategori: 'Video',
    ogsaa: ['SoMe'],
    kort: 'Kan jeg komme alene? Skal jeg have spillet før? Jeg filmede, klippede og udgav fire videoer til Rookie Day for Flag Football Danmark.',
    film: [
      { titel: 'Man behøver ikke kende nogen', tid: '0:34', video: 'video/rookie-1.mp4', billede: 'billeder/rookie-1.webp', alt: 'En spiller springer op og griber bolden med begge hænder' },
      { titel: 'Ingen erfaring nødvendig', tid: '0:29', video: 'video/rookie-2.mp4', billede: 'billeder/rookie-2.webp', alt: 'En spiller i en hvid Tigers-trøje fortæller om flag football' },
      { titel: 'Sådan fungerer det', tid: '0:26', video: 'video/rookie-3.mp4', billede: 'billeder/rookie-3.webp', alt: 'Spillere i bevægelse på en flag football-bane set fra oven' },
      { titel: 'Fællesskab og mix', tid: '0:28', video: 'video/rookie-4.mp4', billede: 'billeder/rookie-4.webp', alt: 'En spiller løber med bolden forbi to modspillere i rødt' }
    ],
    fag: ['Optagelse', 'Videoklipning', 'Udgivelse'],
    opgave: 'Det kan være svært at møde op til sin første træning, især hvis man kommer alene. Til Rookie Day ville vi give nye spillere en idé om, hvem de ville møde, og hvad der skulle ske på banen.',
    loesning: 'Jeg klippede spillernes egne fortællinger sammen med optagelser fra banen. I de første to videoer fortæller de om at starte uden at kende nogen eller have spillet før. De næste to viser, hvordan spillet fungerer, og hvordan det er at spille på et mixhold.',
    rolle: 'Jeg stod selv for alle optagelserne, klippede alle fire videoer og udgav dem på Flag Football Danmarks sociale medier.'
  },
  {
    id: 'segway',
    titel: 'Segway Hvide Sande',
    kategori: 'Grafisk design',
    kort: 'Jeg designede visitkort og takkekort på tre sprog. Fra takkekortet kan gæsterne gå direkte til Tripadvisor og anmelde turen.',
    billede: 'billeder/segway-tur-da.webp',
    alt: 'Guidede Segway-ture på dansk',
    format: 'kort',
    serie: [
      ['billeder/segway-tak-da.webp', 'Tak for turen på dansk'],
      ['billeder/segway-tur-de.webp', 'Guidede Segway-ture på tysk'],
      ['billeder/segway-tak-de.webp', 'Tak for turen på tysk'],
      ['billeder/segway-tur-en.webp', 'Guidede Segway-ture på engelsk'],
      ['billeder/segway-tak-en.webp', 'Tak for turen på engelsk']
    ],
    fag: ['Layout', 'Billedbehandling', 'QR-koder'],
    opgave: 'Ejeren af Segway Hvide Sande ville gerne have flere gæster til at anmelde deres tur på Tripadvisor. Gæsterne skulle også nemt kunne se, hvor turene gik hen, hvor længe de varede, og hvilke sprog guiden talte.',
    loesning: 'Jeg lavede et takkekort med en QR-kode, så gæsterne kunne gå direkte til Tripadvisor efter turen. På visitkortet brugte jeg en bølge til at adskille strandbilledet fra de praktiske oplysninger. De samme ikoner går igen på alle tre sprog.',
    rolle: 'Jeg lavede layout, billedkomposition og de seks versioner på dansk, tysk og engelsk.'
  },
  {
    id: 'dragons-proevetraening',
    titel: 'Gratis prøvetræning hos Holstebro Dragons',
    kategori: 'Video',
    ogsaa: ['Annoncering', 'SoMe'],
    kort: 'Jeg filmede ungdomsspillerne på min iPhone og brugte videoen i en annonce, der inviterede nye spillere med til træning.',
    film: [
      { titel: 'Bliv en Dragon', sport: 'Holstebro Dragons', tid: '0:38', video: 'video/dragons-proevetraening.mp4', billede: 'billeder/dragons-proevetraening.webp', alt: 'En ungdomsspiller i grå Dragons-trøje gør klar til at sætte bolden i spil' }
    ],
    serie: [['billeder/dragons-feed.webp', 'Facebook-feed'], ['billeder/dragons-story.webp', 'Instagram']],
    fag: ['Meta Ads Manager', 'Video', 'Rekruttering'],
    opgave: 'Hvordan ser en træning i amerikansk fodbold egentlig ud? Det ville vi vise børn og unge, før de meldte sig til en gratis prøvetræning hos Holstebro Dragons.',
    loesning: 'Jeg lod en spiller stå klar med bolden lige foran kameraet. Derefter følger man spillerne gennem øvelserne på banen. Fra annoncen på Facebook og Instagram kunne man gå direkte til tilmeldingen.',
    rolle: 'Jeg filmede træningen med min iPhone, klippede videoen og satte annoncen op i Meta Ads Manager.',
    grafik: 'holstebro-dragons',
    henvisning: 'Se eksempler på grafik'
  },
  {
    id: 'aarhus-tigers',
    titel: 'Aarhus Tigers Flag Football',
    kategori: 'SoMe',
    ogsaa: ['Grafisk design'],
    kort: 'Et udpluk af mine opslag om kampdage, resultater og rekruttering for Aarhus Tigers.',
    billede: 'billeder/tigers-gameweek.webp',
    alt: 'Kampuge · modstandere og spilletider i Odense',
    format: 'opslag',
    serie: [
      ['billeder/tigers-trup.webp', 'Holdopstilling · 11. april'],
      ['billeder/tigers-resultat.webp', 'Resultater fra to kampe'],
      ['billeder/tigers-rekruttering.webp', 'Spillere søges til Copenhagen Bowl']
    ],
    fag: ['Canva', 'Sportsgrafik', 'Rekruttering'],
    opgave: 'Hvem er med på holdet, hvor spiller vi, og hvordan gik det? De spørgsmål går igen, hver gang Aarhus Tigers skal i kamp.',
    loesning: 'Jeg lavede skabeloner i klubbens grønne farver. Fra kamp til kamp kunne jeg skifte billederne ud og opdatere modstandere, spilletider og holdopstilling. Efter kampene brugte jeg en fast skabelon, hvor resultaterne fyldte mest.',
    rolle: 'Jeg designede skabelonerne i Canva. Her viser jeg eksempler fra en kampdag og et opslag, jeg lavede for at finde ekstra spillere til Copenhagen Bowl.'
  },
  {
    id: 'copenhagen-bowl',
    titel: 'Copenhagen Bowl',
    kategori: 'SoMe',
    ogsaa: ['Grafisk design'],
    kort: 'Instagram-grafik til de internationale hold ved Copenhagen Bowl 2026.',
    billede: 'billeder/bowl-divisioner.webp',
    alt: 'Divisioner · Women og Co-ed',
    format: 'opslag',
    serie: [
      ['billeder/bowl-elite.webp', 'Deltagende hold i Elite'],
      ['billeder/bowl-puljer.webp', 'Competitive · pulje A til D']
    ],
    fag: ['Canva', 'Instagram', 'Grafisk design'],
    opgave: 'Med 110 hold til Copenhagen Bowl skulle deltagerne hurtigt kunne finde deres eget hold og se, hvem de skulle møde.',
    loesning: 'Jeg lavede skabeloner til holdlister og puljer, som jeg kunne genbruge på tværs af divisionerne. Flag viser, hvor holdene kommer fra, og hver pulje har sin egen boks, så den er nem at læse på mobilen.',
    rolle: 'Jeg deler ansvaret for turneringens sociale medier med andre frivillige. Her viser jeg et udpluk af min grafik til holdpræsentationer og puljeinddeling.',
    relateret: 'projekter#copenhagen-bowl',
    henvisning: 'Se hjemmesiden og integrationen med SportApp'
  },
  {
    id: 'herrelandsholdet',
    titel: 'Herrelandsholdet i flag football',
    forside: 'Bag om holdet',
    kategori: 'Video',
    ogsaa: ['SoMe'],
    kort: 'Fire korte videoer om trænerens arbejde, spillernes fysiske tests og livet som forsvarsspiller på landsholdet.',
    film: [
      { titel: 'Mød cheftræneren', tid: '1:19', video: 'video/herrer-0.mp4', billede: 'billeder/herrer-0.webp', alt: 'Herrelandsholdets cheftræner i sort landsholdstrøje' },
      { titel: 'Fysiske tests', tid: '1:13', video: 'video/herrer-1.mp4', billede: 'billeder/herrer-1.webp', alt: 'En spiller med nummer 28 sprinter mod kameraet' },
      { titel: 'Fart og retningsskift', tid: '0:59', video: 'video/herrer-2.mp4', billede: 'billeder/herrer-2.webp', alt: 'Sportsfysiolog Daniel Karkov fra Team Danmark' },
      { titel: 'At spille safety', tid: '1:45', video: 'video/herrer-3.mp4', billede: 'billeder/herrer-3.webp', alt: 'Benjamin Boraghi i den røde landsholdstrøje' }
    ],
    fag: ['Interview', 'Videoklipning', 'Undertekster'],
    opgave: 'Vi ville give et indblik i, hvordan herrelandsholdet i flag football træner. Hvad arbejder cheftræneren med, hvad tester man på banen, og hvordan oplever en spiller sin rolle på holdet?',
    loesning: 'Jeg klippede interviews med cheftræneren, en sportsfysiolog fra Team Danmark og en spiller sammen med optagelser fra træningen. Når de fortæller om fart og retningsskift, kan man se spillerne udføre øvelserne.',
    rolle: 'Det var min første opgave med videoklipning. Jeg klippede de fire videoer og lærte undervejs, hvor meget lyden betyder i et interview. Siden har jeg investeret i mikrofoner til mine optagelser.'
  },
  {
    id: 'holstebro-dragons',
    titel: 'Holstebro Dragons',
    kategori: 'SoMe',
    ogsaa: ['Grafisk design'],
    kort: 'Kampoptakter, kåringer og nyt fra klubben i Dragons’ røde og sorte farver.',
    billede: 'billeder/dragons-kampdag.webp',
    alt: 'Kampdag i Holstebro · Dragons mod Herlev Rebels',
    format: 'opslag',
    serie: [
      ['billeder/dragons-samarbejde.webp', 'Samarbejdet mellem Dragons og Razorbacks i 2025'],
      ['billeder/dragons-lys.webp', 'Tilskud til et nyt lysanlæg fra Holstebro Kommune'],
      ['billeder/dragons-pris.webp', 'Årets seniorspiller i angrebet · Lasse Paibjerg'],
      ['billeder/dragons-rekruttering.webp', 'Klubben søger en SoMe-ansvarlig']
    ],
    fag: ['Grafisk design', 'Klubkommunikation', 'SoMe'],
    opgave: 'Hvordan får man en nyhed om et lysanlæg og en optakt til en kamp til at ligne opslag fra den samme klub?',
    loesning: 'Jeg lavede skabeloner med røde felter, store hvide bogstaver og klubbens drage. Til hver kamp kunne jeg skifte spillerbilleder og kampinfo ud. De samme grafiske elementer gik igen i klubbens nyheder, som her i opslaget om det nye lysanlæg.',
    rolle: 'Jeg stod for Holstebro Dragons’ sociale medier. Her viser jeg et udpluk af den grafik, jeg lavede til blandt andet kampe, spillerkåringer og rekruttering.',
    relateret: 'some-cases#dragons-proevetraening',
    henvisning: 'Se videoannoncen for ungdomsholdet'
  },
  {
    id: 'stuttgart-scorpions',
    titel: 'Stuttgart Scorpions',
    kategori: 'SoMe',
    ogsaa: ['Grafisk design'],
    kort: 'Tre eksempler på engelsksprogede opslag for kvindernes flag football-hold i Stuttgart.',
    billede: 'billeder/stuttgart-hold.webp',
    alt: 'Join the Team · invitation til nye spillere',
    format: 'opslag',
    serie: [
      ['billeder/stuttgart-freja.webp', 'Signed · Freja Overby som ny quarterback'],
      ['billeder/stuttgart-landshold.webp', 'National Team · Carla Törner og Anne Streil på det tyske landshold']
    ],
    fag: ['Grafisk design', 'Billedkomposition', 'Rekruttering'],
    opgave: 'Klubben ville invitere nye spillere med og samtidig fortælle om de kvinder, der allerede repræsenterede holdet.',
    loesning: 'I “Join the Team” samlede jeg seks spillere i bevægelse omkring invitationen. I opslaget om Freja Overby fylder hendes navn mest, mens de tyske flagfarver binder de to landsholdsspillere sammen i det tredje opslag.',
    rolle: 'Jeg designede de tre opslag til Stuttgart Scorpions’ kvindehold og arbejdede med fritlagte spillerbilleder, typografi og klubbens farver.'
  },
  {
    id: 'huset-live',
    titel: 'Live-shopping hos HUSET',
    kategori: 'E-commerce',
    kort: 'Jeg var vært på Facebook Live og stod for teknikken bag salget i Sprii og Shopify.',
    format: 'livesalg',
    billede: 'billeder/huset-live-collage.webp',
    alt: 'Laura viser tøj på Facebook Live. Ved siden af nederdelen med koden “ja tak 177” ses HUSETs svar om en udsolgt top og to seere, der skriver “Goodiebag”.',
    fag: ['Facebook Live', 'Værtsrolle', 'Sprii', 'Shopify'],
    opgave: 'Hvordan sidder blusen, og hvilken størrelse skal jeg vælge? Vi ville give kunderne derhjemme mulighed for at se tøjet i bevægelse og stille de samme spørgsmål som i butikken.',
    loesning: 'Jeg viste tøjet på Facebook Live og svarede på spørgsmål undervejs. For at bestille denimnederdelen på billedet kunne kunderne skrive “ja tak 177” og deres størrelse i kommentarfeltet. Efter udsendelsen delte vi en story om, at man stadig kunne bestille via optagelsen.',
    rolle: 'Som medejer af HUSET Hvide Sande var jeg vært på udsendelserne. Jeg stod også for annonceringen og koblede Sprii til vores Shopify-webshop. Senere byggede jeg et filter i vores analyseværktøj, så vi kunne sammenligne salget fra live-shopping med det øvrige webshopsalg.',
    relateret: 'projekter#lageranalyse',
    henvisning: 'Læs om salgs- og lageranalysen'
  }
];

// Første foto bruges også på forsiden. Kategorierne dannes automatisk.
const fotos = [
  { id: 'razorbacks', fil: 'billeder/razorbacks.webp', kategori: 'Sport', alt: 'En spiller fra Razorbacks springer over en tackling i kampen mod Tigers' },
  { id: 'spillerportraet', fil: 'billeder/spillerportraet.webp', kategori: 'Portræt', alt: 'Flag football-spiller i gul trøje med bolden under armen' },
  { id: 'strandloeb', fil: 'billeder/strandloeb.webp', kategori: 'Dyr', alt: 'En hvid hund i fuldt løb langs vandkanten' },
  { id: 'sparring', fil: 'billeder/sparring.webp', kategori: 'Sport', alt: 'To udøvere træner spark og parader på måtten' },
  { id: 'smil', fil: 'billeder/smil.webp', kategori: 'Portræt', alt: 'Et smil over skulderen i lyset fra vinduet' },
  { id: 'flag', fil: 'billeder/flag.webp', kategori: 'Sport', alt: 'En spiller løfter bolden, mens en forsvarer griber efter flaget' },
  { id: 'spidey-squad', fil: 'billeder/spidey-squad.webp', kategori: 'Portræt', alt: 'En smilende spiller med fletninger og sort Spidey Squad-trøje i sollyset' },
  { id: 'klitter', fil: 'billeder/klitter.webp', kategori: 'Portræt', alt: 'To børn og en hund i modlys i klitterne' },
  { id: 'raptors', fil: 'billeder/raptors.webp', kategori: 'Sport', alt: 'En quarterback i nissehue gør klar til at kaste' },
  { id: 'kram', fil: 'billeder/kram.webp', kategori: 'Portræt', alt: 'Et tæt kram foran den mørke baggrund' },
  { id: 'hvalp-i-graes', fil: 'billeder/hvalp-i-graes.webp', kategori: 'Dyr', alt: 'En hvid hvalp står med spidsede ører i græsset' },
  { id: 'haekloeb', fil: 'billeder/haekloeb.webp', kategori: 'Sport', alt: 'En løber i lyserødt springer over en hæk' },
  { id: 'fokus', fil: 'billeder/fokus.webp', kategori: 'Portræt', alt: 'Koncentration under en pause i kampsportstræningen' },
  { id: 'strandtur', fil: 'billeder/strandtur.webp', kategori: 'Portræt', alt: 'To børn og en hund ved havet med vindmøller i baggrunden' },
  { id: 'lyseroed', fil: 'billeder/lyseroed.webp', kategori: 'Portræt', alt: 'En smilende pige i lyserød trøje med hånden mod kinden på sort baggrund' },
  { id: 'forsvar', fil: 'billeder/forsvar.webp', kategori: 'Sport', alt: 'En forsvarsspiller springer op for at blokere et kast' },
  { id: 'hvalp', fil: 'billeder/hvalp.webp', kategori: 'Dyr', alt: 'En hvalp hviler i aftensolen med bolden bag sig' }
];
