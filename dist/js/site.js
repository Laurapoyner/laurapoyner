'use strict';

const $ = selector => document.querySelector(selector);
const side = document.body.dataset.side;
const menu = [
  ['forside', 'Forside', 'index.html'],
  ['projekter', 'Hjemmesider & webapps', 'projekter.html'],
  ['some-cases', 'SoMe & grafik', 'some-cases.html'],
  ['billeder', 'Billeder', 'billeder.html'],
  ['om', 'Om mig', 'om-mig.html']
];

const tegn = {
  mail: '<rect x="2" y="4.5" width="20" height="15" rx="3"/><path d="m3 6 9 7 9-7"/>',
  instagram: '<g stroke-width="2.05"><rect x="1.8" y="1.8" width="20.4" height="20.4" rx="6"/><circle cx="12" cy="12" r="4.8"/></g><circle cx="18.05" cy="5.95" r="1.36" fill="currentColor" stroke="none"/>',
  linkedin: '<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M2.6 1h18.8A1.6 1.6 0 0 1 23 2.6v18.8a1.6 1.6 0 0 1-1.6 1.6H2.6A1.6 1.6 0 0 1 1 21.4V2.6A1.6 1.6 0 0 1 2.6 1ZM6 4.1a1.92 1.92 0 1 0 0 3.84A1.92 1.92 0 1 0 6 4.1ZM4.35 9.4v10.35h3.3V9.4Zm5.4 0v10.35h3.26v-5.12c0-1.35.27-2.67 1.98-2.67 1.69 0 1.72 1.56 1.72 2.76v5.03h3.25v-5.69c0-2.79-.6-4.94-3.85-4.94-1.57 0-2.63.87-3.07 1.68h-.06V9.4Z"/>',
  github: '<path fill="currentColor" stroke="none" d="M12 .7a11.6 11.6 0 0 0-3.67 22.61c.58.1.79-.25.79-.56v-2.16c-3.23.7-3.91-1.37-3.91-1.37-.53-1.34-1.3-1.7-1.3-1.7-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.2 1.77 1.2 1.04 1.77 2.71 1.26 3.38.96.1-.75.41-1.26.74-1.55-2.58-.29-5.29-1.29-5.29-5.74 0-1.27.45-2.31 1.19-3.12-.12-.29-.52-1.48.11-3.08 0 0 .98-.31 3.19 1.19a11 11 0 0 1 5.82 0c2.21-1.5 3.18-1.19 3.18-1.19.64 1.6.24 2.79.12 3.08.74.81 1.19 1.85 1.19 3.12 0 4.46-2.72 5.44-5.3 5.73.42.36.79 1.06.79 2.15v3.19c0 .31.21.67.8.56A11.6 11.6 0 0 0 12 .7Z"/>',
  op: '<path d="M12 21V3m-7 7 7-7 7 7"/>',
  web: '<path d="m7 6-5 6 5 6m10-12 5 6-5 6M14 3l-4 18"/>',
  foto: '<rect x="2" y="6" width="20" height="15" rx="3"/><path d="m7 6 2-3h6l2 3"/><circle cx="12" cy="13" r="4"/>',
  video: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M3 9h18M8 3l3 6m3-6 3 6m-7 3v6l5-3z"/>',
  del: '<rect x="7" y="7" width="13.5" height="14" rx="2.5"/><path d="M4 16h-.5A1.5 1.5 0 0 1 2 14.5v-10A1.5 1.5 0 0 1 3.5 3H14a1.5 1.5 0 0 1 1.5 1.5"/>',
  luk: '<path d="M5 5l14 14M19 5 5 19"/>',
  menu: '<path d="M2 5h20M2 12h20M2 19h20"/>',
  sted: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>'
};
function ikon(name) {
  return `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${tegn[name]}</svg>`;
}

// Små illustrationer til fagområder, kurser og CV.
const tegninger = {
  kode: `<rect x="8" y="12" width="48" height="39" rx="5" fill="white"/>
    <path fill="#90ade0" d="M8 22v-5q0-5 5-5h38q5 0 5 5v5Z"/>
    <path d="M14 17h1m5 0h1m5 0h1M23 31l-6 5 6 5m18-10 6 5-6 5m-6-13-6 16"/>`,
  data: `<path fill="white" d="M12 18v27a16 7 0 0 0 32 0V18"/>
    <ellipse cx="28" cy="18" rx="16" ry="7" fill="#90ade0"/>
    <path d="M12 27a16 7 0 0 0 32 0M12 36a16 7 0 0 0 32 0"/>
    <circle cx="45" cy="42" r="12" fill="#fffae4"/>
    <path d="M39 42a6 6 0 0 1 11-3m0-4v5h-5m6 3a6 6 0 0 1-11 3m0 4v-5h5"/>`,
  butik: `<path fill="white" d="M13 25h38v27H13z"/>
    <path fill="#90ade0" d="M15 12h34l6 12a6 6 0 0 1-12 0 5.5 6 0 0 1-11 0 5.5 6 0 0 1-11 0 6 6 0 0 1-12 0Z"/>
    <path d="m21 24 3-12m8 12V12m11 12-3-12M20 52V36h10v16"/>
    <rect x="36" y="36" width="9" height="9" rx="1" fill="#ffdf88"/>`,
  medier: `<g transform="rotate(-12 29 28)"><rect x="11" y="12" width="36" height="32" fill="white" rx="3"/>
    <circle cx="21" cy="21" r="4" fill="#ffdf88"/><path fill="#90ade0" d="m12 35 10-7 5 4 9-10 10 11v6H12z"/></g>
    <rect x="26" y="30" width="31" height="23" rx="4" fill="#3e5f9d"/><path fill="white" d="M38 35v13l10-6.5z"/>`,
  arbejde: `<path d="M24 20v-6a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v6"/>
    <rect x="9" y="19" width="46" height="32" rx="5" fill="white"/>
    <path fill="#90ade0" d="M9 29v-5q0-5 5-5h36q5 0 5 5v5q-22 13-46 0Z"/>
    <rect x="28" y="32" width="8" height="8" rx="2" fill="#ffdf88"/>`,
  uddannelse: `<path fill="white" d="M16 28v15q16 12 32 0V28Z"/>
    <path fill="#90ade0" d="m5 25 27-12 27 12-27 12Z"/><path d="m32 25 21 3v15"/>
    <path fill="#ffdf88" d="M50 49q3-14 6 0Z"/>`,
  maal: `<circle cx="29" cy="35" r="21" fill="white"/><circle cx="29" cy="35" r="14" fill="#90ade0"/>
    <circle cx="29" cy="35" r="7" fill="white"/><path d="m29 35 17-17"/>
    <path fill="#ffdf88" d="M43 21v-6l9-8v6h6l-9 8z"/>`,
  dialog: `<path fill="#90ade0" d="M26 27h23q7 0 7 7v9q0 6-7 6v6l-9-6H26q-6 0-6-6V33q0-6 6-6Z"/>
    <path fill="white" d="M16 11h20q8 0 8 8v11q0 7-8 7H25l-10 7v-7q-7 0-7-7V19q0-8 8-8Z"/>
    <path fill="#90ade0" d="M26 31q-15-9-7-13 4-2 7 2 3-4 7-2 8 4-7 13Z"/>`,
  annonce: `<path fill="#90ade0" d="m16 34 6 17h8l-5-17Z"/>
    <path fill="white" d="M14 23h10l20-11v34L24 36H14a6.5 6.5 0 0 1 0-13Z"/>
    <path fill="#90ade0" d="M24 23h-9v13h9Z"/><path d="m50 20 5-4m-4 13h7m-8 9 5 4"/>`,
  klik: `<rect x="8" y="12" width="43" height="32" rx="4" fill="white"/>
    <path d="M15 20h23M15 27h13M15 34h7"/>
    <path fill="#90ade0" d="m30 26 26 12-10 3 8 10-6 4-8-11-5 9Z"/>
    <path d="m42 25 4-4m-9 1v-5"/>`,
  analyse: `<rect x="11" y="37" width="10" height="15" rx="4" fill="#ffdf88"/>
    <rect x="27" y="25" width="10" height="27" rx="4" fill="white"/>
    <rect x="43" y="12" width="10" height="40" rx="4" fill="#90ade0"/>
    <path d="m11 26 8-8 5 3 10-11m-7 0h7v7"/>`,
  soeg: `<path fill="#90ade0" d="m37 42 13 13a4 4 0 0 0 6-6L43 36Z"/>
    <circle cx="27" cy="27" r="18" fill="white"/><path d="m16 33 8-8 5 4 8-9m-7 0h7v7"/>`
};
document.querySelectorAll('[data-tegning]').forEach(felt => {
  felt.insertAdjacentHTML('afterbegin', `<svg class="tegning" width="48" height="48" viewBox="0 0 64 64" aria-hidden="true">${tegninger[felt.dataset.tegning]}</svg>`);
});
if (side === 'om') {
  const visIkon = new IntersectionObserver(visninger => {
    for (const {target, isIntersecting} of visninger) {
      if (!isIntersecting) continue;
      target.classList.add('synlig');
      visIkon.unobserve(target);
    }
  }, {threshold:.6});
  document.querySelectorAll('.resume-grid .tegning').forEach(svg => visIkon.observe(svg));
}

function tekst(s) {
  return String(s ?? '').replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}
const profiler = {
  instagram: [`https://www.instagram.com/${kontakt.foto}/`, '@' + kontakt.foto],
  github: [`https://github.com/${kontakt.github}`, 'GitHub'],
  linkedin: [kontakt.linkedin, 'LinkedIn']
};
function profil(type, stil = 'footer-link') {
  const [url, navn] = profiler[type];
  const label = type === 'instagram' ? ` aria-label="Instagram ${navn}"` : '';
  return `<a class="${stil}" href="${tekst(url)}"${label} target="_blank" rel="noopener noreferrer">${ikon(type)}${tekst(navn)}</a>`;
}

$('#top').innerHTML = `<div class="wrap bar">
  <a class="brand" href="index.html" aria-label="Laura Poyner – Forside"><img width="94" height="64" src="ikoner/lp.svg" alt="LP"></a>
  <nav aria-label="Hovedmenu" id="menu">${menu.map(([key,label,link]) =>
    `<a href="${link}" ${key===side?'aria-current="page"':''}>${tekst(label)}<span class="menu-streg" aria-hidden="true"></span></a>`).join('')}</nav>
  <a class="button contact" href="#kontakt">${ikon('mail')}Kontakt</a>
  <button type="button" class="menu-toggle" aria-label="Åbn menu" aria-controls="menu" aria-expanded="false">${ikon('menu')}</button>
</div>`;

$('#kontakt').innerHTML = `<div class="strandfelt">
    <video class="strandfilm" muted playsinline loop preload="none" aria-hidden="true"></video>
    ${glasKnap('Afspil strandvideo')}
    <div class="wrap contact-grid">
      <div>
        <h2>Kontakt</h2>
        <p>Har du et projekt i tankerne eller lyst til at mødes over en kop kaffe?</p>
      </div>
      <div class="contact-right">
        <a class="email" href="mailto:${kontakt.email}">${kontakt.email}</a>
        <button type="button" id="kopier">${ikon('del')}<span aria-live="polite">Kopiér mailadresse</span></button>
      </div>
    </div>
  </div>
  <div class="wrap">
    <div class="colophon">
      <span>© ${new Date().getFullYear()} Laura Poyner</span>
      <span>${ikon('sted')}Hvide Sande, Danmark</span>
      <div class="profiler">
        ${profil('instagram')}
        ${profil('github')}
        ${profil('linkedin')}
      </div>
      <a class="footer-link" href="#top">${ikon('op')}Til toppen</a>
    </div>
  </div>`;
if ($('#foto-profil')) $('#foto-profil').innerHTML = profil('instagram','button');
if ($('#kode-profil')) $('#kode-profil').innerHTML = profil('github','textlink');
if ($('#cv-profil')) $('#cv-profil').innerHTML = profil('linkedin','textlink');

const menuKnap = $('.menu-toggle');
function visMenu(open) {
  menuKnap.setAttribute('aria-expanded', open);
  menuKnap.setAttribute('aria-label', open?'Luk menu':'Åbn menu');
  menuKnap.innerHTML = ikon(open?'luk':'menu');
  $('#menu').classList.toggle('open', open);
}
menuKnap.addEventListener('click', () => visMenu(!$('#menu').classList.contains('open')));
document.addEventListener('click', e => {
  if ($('#menu').classList.contains('open') && !menuKnap.contains(e.target) && !e.composedPath().includes(menuKnap)) visMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key==='Escape' && $('#menu').classList.contains('open')) {
    visMenu(false);
    menuKnap.focus();
  }
});
$('#kopier').addEventListener('click', async () => {
  const label = $('#kopier span');
  try {
    await navigator.clipboard.writeText(kontakt.email);
    label.textContent = 'Mailadresse kopieret';
  } catch {
    const range = document.createRange();
    range.selectNodeContents($('.email'));
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    label.textContent = 'Adressen er markeret. Vælg Kopiér.';
  }
  window.setTimeout(() => { label.textContent='Kopiér mailadresse'; }, 3500);
});

// Samme portræt på forsiden og i afspilleren. Teksten forbliver skarp i alle størrelser.
function videoforside(item, titel = item.titel, tid = item.tid) {
  return `<span class="film">
    <img src="${tekst(item.billede)}" alt="${tekst(item.alt)}">
    <span class="film-tekst">
      <span class="film-sport">${tekst(item.sport || 'Flag football')}</span>
      <strong>${tekst(titel)}</strong>
      <span class="play"><svg aria-hidden="true" viewBox="0 0 24 24"><path fill="currentColor" d="M7 4v16l13-8z"/></svg>${tekst(tid)}</span>
    </span>
  </span>`;
}

const webfilm = new Set(['huset', 'west-coast-combat', 'copenhagen-bowl']);
const mindreBevaegelse = matchMedia('(prefers-reduced-motion: reduce)');

// Start først ved stranden, og husk en pause, når man scroller væk og tilbage.
function strandvideo() {
  const film = $('.strandfilm');
  const knap = $('.strandfelt .vis-webfilm');
  const bred = matchMedia('(min-width: 781px)');
  let plakat;
  let synlig = false;
  let automatisk = !mindreBevaegelse.matches && !navigator.connection?.saveData;
  function vaelgUdsnit() {
    const format = bred.matches ? '-kyst' : '';
    plakat = `billeder/strand-plakat${format}.webp`;
    if (automatisk) film.removeAttribute('poster');
    else film.poster = plakat;
    knap.hidden = false;
    film.src = `video/strandtur${format}.mp4`;
    opdater();
  }
  function opdater() {
    if (!synlig || document.hidden || !automatisk) return film.pause();
    film.play().catch(fejl => {
      if (fejl.name !== 'AbortError') film.poster = plakat;
      visStatus();
    });
  }
  function visStatus() {
    film.classList.toggle('spiller', !film.paused);
    knap.setAttribute('aria-label', film.paused ? 'Afspil strandvideo' : 'Sæt strandvideo på pause');
  }
  film.addEventListener('playing', visStatus);
  film.addEventListener('pause', visStatus);
  film.addEventListener('error', () => {
    film.poster = plakat;
    knap.hidden = true;
  });
  knap.addEventListener('click', () => {
    automatisk = film.paused;
    opdater();
  });
  mindreBevaegelse.addEventListener('change', () => {
    automatisk = !mindreBevaegelse.matches && !navigator.connection?.saveData;
    opdater();
  });
  document.addEventListener('visibilitychange', opdater);
  bred.addEventListener('change', vaelgUdsnit);
  vaelgUdsnit();
  new IntersectionObserver(([entry]) => {
    synlig = entry.isIntersecting;
    opdater();
  }).observe(film);
}
strandvideo();

const mobilfoto = item => webfilm.has(item.id) ? `billeder/${item.id}-mobil-hel.webp` : item.mobil;
const touchVisning = matchMedia('(hover: none) and (pointer: coarse)');
let iFokus, vent, ramme;
const eksempler = '.item .med-webfilm, .feature .med-webfilm, .feature .med-glimt';

// På touch får kun det projekt, man dvæler ved, en lydløs forhåndsvisning.
function opdaterFokus() {
  ramme = 0;
  let valgt = null;
  if (touchVisning.matches && !mindreBevaegelse.matches && !document.hidden &&
      !document.querySelector('dialog[open]') && !navigator.connection?.saveData) {
    let afstand = innerHeight * .28;
    for (const par of document.querySelectorAll(eksempler)) {
      const {top, bottom, height} = par.closest('.media').getBoundingClientRect();
      const synlig = Math.min(innerHeight, bottom) - Math.max(0, top);
      const fraMidten = Math.abs((top + bottom - innerHeight) / 2);
      if (height && synlig >= Math.min(height, innerHeight) * .65 &&
          (fraMidten < afstand || (valgt && fraMidten === afstand && par === iFokus))) {
        valgt = par;
        afstand = fraMidten;
      }
    }
  }
  if (iFokus === valgt) return;
  clearTimeout(vent);
  iFokus?.dispatchEvent(new Event('stop-eksempel'));
  iFokus = valgt;
  if (valgt) vent = setTimeout(() => {
    if (valgt.isConnected && !document.hidden && !document.querySelector('dialog[open]')) {
      valgt.dispatchEvent(new Event('start-eksempel'));
    }
  }, 250);
}
function planlaegFokus() {
  if (!ramme) ramme = requestAnimationFrame(opdaterFokus);
}
if ($('#udvalg') || side === 'projekter') {
  window.addEventListener('scroll', () => { if (touchVisning.matches) planlaegFokus(); }, {passive:true});
  window.addEventListener('resize', planlaegFokus);
  window.addEventListener('pageshow', planlaegFokus);
  touchVisning.addEventListener('change', planlaegFokus);
}

// På en tablet kan alle tre felter ligge på samme række. Vis ét ad gangen.
function naesteEksempel(felt) {
  const kort = felt.closest('.feature');
  if (!touchVisning.matches || !kort || iFokus !== felt) return;
  const naeste = kort.nextElementSibling?.querySelector('.med-glimt');
  if (!naeste || naeste.closest('.feature').offsetTop !== kort.offsetTop) return;
  vent = setTimeout(() => {
    if (iFokus === felt && !document.hidden && !document.querySelector('dialog[open]')) {
      iFokus = naeste;
      naeste.dispatchEvent(new Event('start-eksempel'));
    }
  }, 650);
}

function bindEksempel(motiv, start, stop) {
  const kort = motiv.closest('.item, .feature');
  kort.onpointerenter = e => {
    if (e.pointerType === 'mouse' && !touchVisning.matches && !mindreBevaegelse.matches &&
        !navigator.connection?.saveData && !document.hidden && !document.querySelector('dialog[open]')) start();
  };
  kort.onpointerleave = () => { if (!touchVisning.matches) stop(); };
  motiv.addEventListener('start-eksempel', start);
}

// Hent først optagelserne, når nogen vil se dem.
function bindWebfilm(rod) {
  rod.querySelectorAll('.med-webfilm').forEach(par => {
    const felt = par.closest('.item, .feature, .web-par');
    const knap = felt.querySelector('.vis-webfilm');
    const forside = felt.classList.contains('feature');
    let valgtManuelt = false;
    const videoer = [...par.querySelectorAll('video')];
    let aktiv = 0;
    let skift;
    function stop() {
      aktiv = 0;
      valgtManuelt = false;
      clearTimeout(skift);
      par.classList.remove('spiller');
      videoer.forEach(v => {
        v.pause();
        v.classList.remove('klar');
      });
      knap?.setAttribute('aria-label', 'Afspil video');
    }
    function afspil(v) {
      if (!v.src) v.src = v.dataset.fil;
      v.muted = true;
      if (v.ended) v.currentTime = 0;
      v.play().catch(err => {
        if (err.name !== 'AbortError') stop();
      });
    }
    function start() {
      if (par.classList.contains('spiller')) return;
      par.classList.add('spiller');
      knap?.setAttribute('aria-label', 'Sæt video på pause');
      if (!par.querySelector('.klar')) videoer.forEach(v => { if (v.src) v.currentTime = 0; });
      afspil(videoer[aktiv]);
    }
    // Hold sidste billede stille, mens den anden skærm spiller.
    videoer.forEach((v, i) => {
      v.onplaying = () => { if (!v.paused) v.classList.add('klar'); };
      v.onended = () => {
        if (!v.ended || !par.classList.contains('spiller')) return;
        if (i === 1 && (!knap || forside) && touchVisning.matches) {
          skift = setTimeout(() => { stop(); naesteEksempel(par); }, 900);
          return;
        }
        aktiv = 1 - i;
        skift = setTimeout(() => afspil(videoer[aktiv]), i === 0 ? 350 : 900);
      };
    });
    if (knap) {
      knap.onclick = () => {
        valgtManuelt = true;
        if (!par.classList.contains('spiller')) return start();
        clearTimeout(skift);
        videoer.forEach(v => v.pause());
        par.classList.remove('spiller');
        knap.setAttribute('aria-label', 'Fortsæt video');
      };
    }
    if (!knap || forside) {
      bindEksempel(par, () => { if (!valgtManuelt) start(); }, () => { if (!valgtManuelt) stop(); });
    }
    par.addEventListener('stop-eksempel', stop);
  });
  planlaegFokus();
}

function stopEksempler() {
  clearTimeout(vent);
  iFokus = null;
  document.querySelectorAll('.med-webfilm, .med-glimt').forEach(par => par.dispatchEvent(new Event('stop-eksempel')));
}
document.addEventListener('visibilitychange', () => document.hidden ? stopEksempler() : planlaegFokus());
mindreBevaegelse.addEventListener('change', () => { stopEksempler(); planlaegFokus(); });

// Samme skærmbilleder i oversigten og i casen. Kun i casen er de selvstændige links.
function enheder(item, aabn = false) {
  const film = webfilm.has(item.id);
  function skaerm(type, fil, navn) {
    const foto = `<img loading="${aabn ? 'eager' : 'lazy'}" src="${tekst(fil)}" alt="${tekst(item.alt)} på ${navn.toLowerCase()}">`;
    const billede = film ? `<span class="skaerm">${foto}<video data-fil="video/${item.id}-${navn.toLowerCase()}.mp4" muted playsinline preload="none" aria-hidden="true"></video></span>` : foto;
    if (!aabn) return `<span class="${type}">${billede}</span>`;
    return `<a class="${type}" href="${tekst(fil)}" aria-haspopup="dialog" aria-label="${navn} i fuld størrelse">${billede}</a>`;
  }
  return `<div class="enheder ${tekst(item.id)}${film?' med-webfilm':''}">
    ${skaerm('computer', item.billede, 'Computer')}
    ${skaerm('telefon', mobilfoto(item), 'Mobil')}
  </div>`;
}

// Fiktive tal. Ingen skærmbilleder fra det interne analysesystem.
function lagerIllustration() {
  const stock = `<div class="stock"><strong>Salg & lager</strong><div><b>Omsætning<br>178.430 kr.</b><b>Varer solgt<br>462</b><b>Lager<br>1.085 stk.</b></div>
    <svg viewBox="0 0 280 60"><path d="M0 10H280M0 30H280 M0 50H280" stroke="#e2e8f4"/><path d="M0 52L24 45 47 48 78 22 110 33 130 23 165 27 210 8 233 16 268 6" stroke="#3e5f9d" stroke-width="2.5" fill="none"/></svg>
    <div class="columns"><span>Modeller</span><span>Solgt</span><span>På lager</span><span>Skjorter</span><span>147</span><span>276</span></div></div>`;
  return `<div aria-hidden="true" class="mock lager"><div class="laptop">${stock}</div></div>`;
}

function motiv(item) {
  if (item.format === 'annoncer' && item.soegeeksempel) {
    const [fil, navn] = item.serie[0];
    return `<div class="annoncecover">
      <div><strong>Meta Ads</strong>
        <img loading="lazy" src="${tekst(fil)}" alt="Facebook-annonce for ${tekst(navn.toLowerCase())}">
      </div>
      <div><strong>Google Ads</strong>
        <div class="soegefelt"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>${tekst(navn.toLowerCase())} til kvinder</div>
        <div class="annonceudsnit"><small>Fiktiv søgeannonce</small>
          <span>${tekst(item.soegeeksempel.titel)}</span>
          ${tekst(item.soegeeksempel.beskrivelse)}
        </div>
      </div>
    </div>`;
  }
  if (item.illustration === 'lager') return lagerIllustration();
  if (item.fil) return `<img loading="lazy" class="photo" src="${tekst(item.fil)}" alt="${tekst(item.alt)}">`;
  if (item.film) return item.film.length === 1
    ? videoforside(item.film[0])
    : videoforside(item.film[0], item.forside || item.titel.split(' · ')[0], `${item.film.length} videoer`);
  if (item.mobil) return enheder(item);
  if (item.format === 'plukliste') return `<div class="plukliste"><img loading="lazy" src="${tekst(item.billede)}" alt="${tekst(item.alt)}"></div>`;
  if (item.billede) {
    const billeder = [item.billede, ...(item.serie || []).slice(0,2).map(([fil])=>fil)];
    return `<div class="cover ${tekst(item.format)}">
      ${billeder.map((fil,n)=>`<img loading="lazy" src="${tekst(fil)}" alt="${n?'':tekst(item.alt || item.titel)}">`).join('')}
    </div>`;
  }
}

function glasKnap(navn = 'Afspil video') {
  return `<button type="button" class="vis-webfilm" aria-label="${tekst(navn)}">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6 4.9a1.6 1.6 0 0 1 2.4-1.4l12 7.1a1.6 1.6 0 0 1 0 2.8l-12 7.1A1.6 1.6 0 0 1 6 19.1Z"/>
      <path d="M5 5a2 2 0 0 1 5 0v14a2 2 0 0 1-5 0ZM14 5a2 2 0 0 1 5 0v14a2 2 0 0 1-5 0Z"/>
    </svg>
  </button>`;
}

function filmvisning(klip) {
  return `<video controls playsinline preload="none" poster="${tekst(klip.billede)}"
    aria-label="${tekst(klip.titel)}" src="${tekst(klip.video)}"></video>`;
}

// Selve afspilleren er uafhængig af det korte, lydløse klip på forsiden.
function bindFilmglimt(felt) {
  felt.classList.add('med-glimt');
  const tekstfelt = felt.querySelector('.film-tekst');
  tekstfelt.before(Object.assign(document.createElement('video'), {
    className: 'glimt', muted: true, playsInline: true, preload: 'none'
  }));
  tekstfelt.querySelector('.play').prepend(felt.querySelector('button'));
  const klip = felt.querySelector('.glimt');
  klip.setAttribute('aria-hidden', 'true');
  function start() {
    if (!klip.src) klip.src = 'video/talentcamp-glimt.mp4';
    klip.currentTime = 0;
    klip.muted = true;
    klip.play().catch(() => {}); // Behold forsiden, hvis automatisk afspilning er slået fra.
  }
  function stop() {
    klip.pause();
    klip.classList.remove('vis');
  }
  klip.onplaying = () => { if (!klip.paused) klip.classList.add('vis'); };
  klip.onended = () => { stop(); naesteEksempel(felt); };
  bindEksempel(felt, start, stop);
  felt.addEventListener('stop-eksempel', stop);
}

function bindFotoglimt(felt) {
  felt.classList.add('med-glimt');
  const serie = ['spillerportraet', 'strandloeb'].map(id => fotos.find(f => f.id === id)).filter(Boolean).map(foto => {
    const img = new Image();
    img.className = 'glimt ' + foto.id;
    img.alt = '';
    img.dataset.fil = foto.fil;
    felt.append(img);
    return img;
  });
  let skift;
  function stop() {
    clearTimeout(skift);
    serie.forEach(img => {
      img.onload = null;
      img.classList.remove('vis');
    });
  }
  function vis(n) {
    const img = serie[n];
    if (!img) return stop();
    function klar() {
      img.classList.add('vis');
      skift = setTimeout(() => vis(n + 1), 2100);
    }
    if (img.complete && img.naturalWidth) return klar();
    img.onload = klar;
    img.onerror = stop;
    img.src = img.dataset.fil;
  }
  bindEksempel(felt, () => vis(0), stop);
  felt.addEventListener('stop-eksempel', stop);
}

if ($('#udvalg')) {
  const reel = cases.find(c => c.id === 'talentcamp');
  const felter = [
    ['web','Hjemmesider & webapps','Webudvikling, integrationer og automatisering',projekter[0],'projekter'],
    ['video','SoMe & grafik','Video, kampagner og grafisk design',reel,'some-cases'],
    ['foto','Billeder','Fotografering, billedredigering og video',fotos[0],'billeder']
  ];
  $('#udvalg').innerHTML = felter.filter(f=>f[3]).map(([icon,titel,beskrivelse,item,url]) =>
    `<article class="feature">
      <div class="media">${motiv(item)}${item.film || webfilm.has(item.id) ? glasKnap('Afspil ' + item.titel) : ''}</div>
      <h3><a href="${url}.html">${ikon(icon)}${tekst(titel)}</a></h3>
      <p>${beskrivelse}</p>
    </article>`).join('');
  bindWebfilm($('#udvalg'));
  const foto = $('#udvalg .photo');
  if (foto) bindFotoglimt(foto.parentElement);
  if (reel) {
    bindFilmglimt($('#udvalg .film').parentElement);
    const dialog = document.createElement('dialog');
    dialog.className = 'forside-film';
    dialog.setAttribute('aria-label', reel.titel);
    dialog.innerHTML = `<button type="button" autofocus>Luk ${ikon('luk')}</button>
      ${filmvisning(reel.film[0])}
      <a class="textlink" href="some-cases.html#talentcamp">Læs om videoen →</a>`;
    document.body.append(dialog);
    const film = dialog.querySelector('video');
    $('#udvalg .film button').onclick = () => {
      stopEksempler();
      dialog.showModal();
      film.play().catch(() => {});
    };
    dialog.querySelector('button').onclick = () => dialog.close();
    dialog.onclick = e => { if (e.target === dialog) dialog.close(); };
    dialog.onclose = () => { film.pause(); planlaegFokus(); };
  }
}

if (side === 'billeder') {
  const klip = cases.find(c => c.id === 'rookie-day')?.film[2];
  if (klip) {
    $('#foto-profil').insertAdjacentHTML('beforeend', `<a class="button" href="#rookie-video" aria-label="Videoeksempel fra Rookie Day">
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M3 2.4a1 1 0 0 1 1.5-.86l9.3 5.6a1 1 0 0 1 0 1.72l-9.3 5.6A1 1 0 0 1 3 13.6Z"/></svg>
      Videoeksempel
    </a>`);
    $('.collection').insertAdjacentHTML('afterend', `<section class="foto-film wrap" id="rookie-video" aria-labelledby="film-titel">
      ${filmvisning(klip)}
      <div>
        <p class="film-type">${ikon('video')} Flag Football Danmark · ${tekst(klip.tid)}</p>
        <h2 id="film-titel">Rookie Day</h2>
        <p>Hvordan spiller man flag football? Til Rookie Day lod jeg spillerne forklare det. Jeg klippede deres svar sammen med nærbilleder fra banen og droneoptagelser, så man kan følge både bolden og spillernes løb.</p>
        <p>Jeg filmede, klippede og udgav alle fire videoer i serien.</p>
        <a class="textlink" href="some-cases.html#videoer">Se flere videoer under SoMe &amp; grafik →</a>
      </div>
    </section>`);
    const film = $('.foto-film video');
    $('dialog').addEventListener('beforetoggle', () => film.pause());
  }
}

// Den aktuelle live-shopping-case og collagen vises sammen på SoMe-siden.
const livesalg = {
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
  relateret: 'projekter.html#lageranalyse',
  henvisning: 'Læs om salgs- og lageranalysen'
};

const husetRedesign = {
  kort: 'Jeg redesignede HUSETs hjemmeside, så man kan vælge mellem de to butikker direkte fra forsiden.',
  alt: 'HUSETs nye forside med teksten ”Klædt på til Vestkysten”, bølger i baggrunden og links til HUSET og Husets Outlet',
  fag: ['Redesign', 'Webudvikling', 'Tre sprog'],
  loesning: 'Jeg gav HUSET og Husets Outlet hver sin knap på forsiden. Herfra kan man se, hvilke mærker den enkelte butik fører, og få vist vej til døren. Med bølgerne i baggrunden og overskriften ”Klædt på til Vestkysten” ville jeg give besøgende en fornemmelse af Hvide Sande, allerede inden de kommer til byen.',
  rolle: 'Jeg stod for design, udvikling og opsætning på butikkens eget domæne. Jeg tilpassede siden til både mobil og computer og gjorde den tilgængelig på dansk, tysk og engelsk.'
};

// Delbare links som projekter.html#lageranalyse åbner den rigtige case.
if ($('#oversigt')) startOversigt();

function startOversigt() {
  const erFoto = side==='billeder';
  const liste = erFoto ? fotos : side==='projekter'
    ? projekter.map(item => item.id === 'huset' ? {...item, ...husetRedesign} : item)
    : cases.map(item => item.id === livesalg.id ? livesalg : item);
  const dialog = $('dialog');
  if (!liste.length) {
    $('#oversigt').textContent = erFoto ? 'Galleriet er på vej. Følg med på Instagram imens.' : 'Der er nye projekter på vej.';
    $('.toolbar').hidden = true;
    return;
  }
  const grid = $('#oversigt');
  const kategorierFor = item => [item.kategori, ...(item.ogsaa || [])];
  const kategorier = ['Alle', ...new Set(liste.flatMap(kategorierFor))];
  const note = $('.note');
  let synlige = liste;
  let index = 0;
  let aabnetHer = false;
  let startX = null;

  $('.filters').innerHTML = kategorier.map(k => `<button type="button" aria-pressed="false">${tekst(k)}</button>`).join('');
  $('.filters').addEventListener('click', e => {
    if (!e.target.matches('button')) return;
    if (location.hash === '#videoer' && e.target.textContent !== 'Video') {
      history.replaceState(null, '', location.pathname + location.search);
    }
    filtrer(e.target.textContent);
  });

  function filtrer(kategori) {
    stopEksempler();
    document.querySelectorAll('.filters button').forEach(b=>b.setAttribute('aria-pressed', b.textContent===kategori));
    synlige = liste.filter(i=>kategori==='Alle' || kategorierFor(i).includes(kategori));
    const antal = synlige.length;
    const navne = erFoto ? ['billede','billeder'] : side==='projekter' ? ['projekt','projekter'] : ['case','cases'];
    $('.result').textContent = antal+' '+navne[antal===1?0:1];
    note.hidden = true;
    grid.innerHTML = synlige.map(i=>`<a href="#${i.id}" class="item" aria-haspopup="dialog">
      <div class="media">${motiv(i)}${i.illustration ? '<span class="sample">Illustration</span>' : ''}</div>
      ${erFoto?'':`<div class="description"><span>${tekst(kategorierFor(i).join(' · '))}</span><h2>${tekst(i.titel)}</h2><p>${tekst(i.kort)}</p><span class="read">${side==='projekter'?'Se projekt':'Læs case'}</span></div>`}
    </a>`).join('');
    bindWebfilm(grid);
  }

  function afspiller(klip) {
    return `<video hidden controls playsinline preload="none" aria-label="${tekst(klip.titel)}" src="${tekst(klip.video)}"></video>
      <button class="afspil" type="button" aria-label="Afspil video · ${tekst(klip.titel)}">${videoforside(klip)}</button>`;
  }

  function filmnavn(film,n) {
    return `${n+1} af ${film.length} · ${film[n].titel}`;
  }

  function annonceeksempler(eksempler) {
    return `<div class="annoncepar">${eksempler.map(([sti,navn])=>
      `<a href="${tekst(sti)}" aria-haspopup="dialog" aria-label="Åbn annoncevisning for ${tekst(navn)} i fuld størrelse">
        <img src="${tekst(sti)}" alt="${tekst(navn)}"><span>${tekst(navn)}</span>
      </a>`).join('')}</div>`;
  }

  // Skriv eksemplet som tekst, så der aldrig skal bruges et skærmbillede fra en annoncekonto.
  function soegeannonce(eksempel) {
    return `<figure class="soegeannonce">
      <figcaption>Google Ads · Fiktiv søgeannonce</figcaption>
      <div class="soegeresultat">
        <small>Sponsoreret</small>
        <div class="afsender"><b aria-hidden="true">H</b><span>HUSET Hvide Sande<small>husethvs.dk</small></span></div>
        <strong>${tekst(eksempel.titel)}</strong>
        <p>${tekst(eksempel.beskrivelse)}</p>
      </div>
    </figure>`;
  }

  function webVisning(item) {
    return `<div class="media web-par">${enheder(item, true)}
        ${webfilm.has(item.id) ? glasKnap() : ''}
      </div>`;
  }

  function caseMedie(item) {
    if (item.format === 'livesalg') return `<a href="${tekst(item.billede)}" aria-haspopup="dialog" class="original" style="grid-template-columns: minmax(0, 1fr)">
      <div class="media livefoto" style="width:100%">${motiv(item)}</div>
      <span>Se livekommentarerne i større format</span>
    </a>`;
    if (item.format === 'annoncer') {
      const opslag = annonceeksempler([[item.billede, item.alt], ...item.serie]);
      return item.soegeeksempel ? opslag + soegeannonce(item.soegeeksempel) : opslag;
    }
    if (item.illustration === 'lager') return `<figure>
      <div class="media analysefoto">${lagerIllustration()}</div>
      <figcaption class="example-caption">Illustration med fiktive tal</figcaption>
    </figure>
    <dl class="indsigt"><dt>Salg</dt><dd>${tekst(item.salg)}</dd><dt>Lager</dt><dd>${tekst(item.lager)}</dd></dl>`;
    if (item.mobil) return webVisning(item);
    if (item.film) {
      const film = item.film;
      const player = `<div class="film-player">${afspiller(film[0])}</div>`;
      if (film.length === 1) return player;
      return `<div class="filmserie">${player}
        <div class="miniaturer" role="group" aria-label="Vælg video">
          ${film.map((klip,n)=>`<button type="button" data-klip="${n}" aria-pressed="${n===0}" aria-label="Vælg video ${tekst(filmnavn(film,n))}">
            <img src="${tekst(klip.billede)}" alt=""><span>${tekst(klip.tid)}</span>
          </button>`).join('')}
        </div>
        <p class="grafiknavn" aria-live="polite">${tekst(filmnavn(film,0))}</p>
      </div>`;
    }
    const fotoserie = [[item.billede, item.alt || item.titel], ...(item.serie || [])];
    return `<a class="original${item.format==='opslag'?' grafik':item.format==='plukliste'?' plukfoto':''}" href="${tekst(item.billede)}" aria-haspopup="dialog">
        <img src="${tekst(item.billede)}" alt="${tekst(item.alt || item.titel)}">
        <span>Åbn i fuld størrelse</span>
      </a>
      ${item.serie ? `<div class="miniaturer" role="group" aria-label="Vælg grafik">
        ${fotoserie.map(([fil,alt],n)=>`<button type="button" aria-pressed="${n===0}"><img src="${tekst(fil)}" alt="${tekst(alt)}"></button>`).join('')}
      </div><p class="grafiknavn" aria-live="polite">${tekst(item.alt || item.titel)}</p>` : ''}`;
  }
  // Behold casen og dens læseposition, mens billedet vises ovenpå.
  if (!erFoto) bindCasefoto(dialog);
  dialog.addEventListener('click', e=>{
    const start = e.target.closest('.afspil');
    if (start) {
      const film = dialog.querySelector('video');
      start.hidden = true;
      film.hidden = false;
      film.focus({preventScroll:true});
      film.play().catch(() => {
        if (film.error && film.isConnected) {
          const link = document.createElement('a');
          link.href = film.src;
          link.textContent = 'Åbn videoen direkte ↗';
          link.className = 'textlink';
          film.after(link);
        }
      });
      return;
    }
    const knap = e.target.closest('.miniaturer button');
    if (!knap) return;
    dialog.querySelectorAll('.miniaturer button').forEach(b=>b.setAttribute('aria-pressed', b===knap));
    if (knap.hasAttribute('data-klip')) {
      const film = synlige[index].film;
      const n = Number(knap.dataset.klip);
      dialog.querySelector('video').pause();
      $('.film-player').innerHTML = afspiller(film[n]);
      $('.grafiknavn').textContent = filmnavn(film,n);
      return;
    }
    const billede = knap.querySelector('img');
    $('.original').href = billede.src;
    $('.original img').src = billede.src;
    $('.original img').alt = billede.alt;
    $('.grafiknavn').textContent = billede.alt;
  });
  dialog.addEventListener('close', ()=>{
    stopEksempler();
    dialog.querySelector('video')?.pause();
    planlaegFokus();
  });

  function vis(n) {
    stopEksempler();
    dialog.querySelector('video')?.pause();
    index = (n+synlige.length)%synlige.length;
    const item = synlige[index];
    $('#visning').innerHTML = erFoto
      ? `<figure><img src="${tekst(item.fil)}" alt="${tekst(item.alt)}">
        <figcaption id="modal-heading">${tekst(item.alt)}</figcaption></figure>`
      : `<article class="case-content">
          <div class="case-visual">${caseMedie(item)}</div>
          <div class="case-text">
            <h2 id="modal-heading">${tekst(item.titel)}</h2>
            <ul class="tags">${item.fag.map(f=>`<li>${tekst(f)}</li>`).join('')}</ul>
            <h3>Opgaven</h3><p>${tekst(item.opgave)}</p>
            ${item.google ? `
              <h3>Min rolle</h3><p>${tekst(item.rolle)}</p>
              <h3>Meta Ads</h3><p>${tekst(item.loesning)}</p>
              <h3>Google Ads</h3><p>${tekst(item.google)}</p>` : `
              <h3>Min løsning</h3><p>${tekst(item.loesning)}</p>
              <h3>Min rolle</h3><p>${tekst(item.rolle)}</p>`}
            ${item.analytics ? `<h3>Google Analytics 4</h3><p>${tekst(item.analytics)}</p>` : ''}
            ${item.film && item.serie ? annonceeksempler(item.serie) : ''}
            ${item.link?`<a class="button" href="${tekst(item.link)}" target="_blank" rel="noopener noreferrer">${tekst(item.linktekst||'Se mere')}</a>`:''}
            ${item.foto || item.grafik ? `<button type="button" class="eksempel" aria-haspopup="dialog" data-eksempel="${tekst(item.foto || item.grafik)}">${ikon('foto')}${tekst(item.henvisning)}</button>` : ''}
            ${item.relateret?`<p><a class="textlink" href="${tekst(item.relateret)}">${tekst(item.henvisning)} →</a></p>`:''}
          </div>
        </article>`;
    bindWebfilm(dialog);
    $('#nummer').textContent=`${index+1} af ${synlige.length}`;
    dialog.classList.toggle('lightbox',erFoto);
    $('.viewer-nav').hidden = synlige.length<2;
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
  }

  function fraAdresse() {
    const id = location.hash.slice(1);
    if (side === 'some-cases' && id === 'videoer') {
      if (dialog.open) dialog.close();
      aabnetHer = false;
      filtrer('Video');
      $('.toolbar').scrollIntoView({behavior:'instant'});
      return;
    }
    if (!liste.some(i=>i.id===id)) {
      if (dialog.open) dialog.close();
      aabnetHer = false;
      return;
    }
    if (!synlige.some(i=>i.id===id)) filtrer('Alle');
    vis(synlige.findIndex(i=>i.id===id));
  }
  function skift(retning) {
    vis(index+retning);
    history.replaceState(null,'','#'+synlige[index].id);
  }
  function luk() {
    dialog.close();
    if (aabnetHer) history.back();
    else history.replaceState(null,'',location.pathname+location.search);
    aabnetHer=false;
  }
  grid.addEventListener('click', e => {
    const link=e.target.closest('a.item');
    if (!link || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button!==0) return;
    e.preventDefault();
    aabnetHer=true;
    history.pushState(null,'',link.hash);
    fraAdresse();
  });
  const lukKnap = $('[data-action="close"]');
  lukKnap.innerHTML = 'Luk '+ikon('luk');
  lukKnap.addEventListener('click',luk);
  dialog.addEventListener('cancel',e=>{ e.preventDefault(); luk(); });
  dialog.addEventListener('click',e=>{ if(e.target===dialog) luk(); });
  dialog.addEventListener('keydown',e=>{
    if (e.target.closest('video')) return;
    if (e.target.closest('.miniaturer') && ['ArrowLeft','ArrowRight'].includes(e.key)) {
      e.preventDefault();
      const knapper = [...dialog.querySelectorAll('.miniaturer button')];
      const n = knapper.indexOf(e.target.closest('button')) + (e.key==='ArrowLeft'?-1:1);
      const knap = knapper[(n+knapper.length)%knapper.length];
      knap.focus();
      knap.click();
      return;
    }
    if (e.key==='ArrowLeft') skift(-1);
    if (e.key==='ArrowRight') skift(1);
  });
  $('[data-action="prev"]').addEventListener('click',()=>skift(-1));
  $('[data-action="next"]').addEventListener('click',()=>skift(1));
  if (erFoto) {
    dialog.addEventListener('touchstart',e=>{ startX=e.touches.length===1 ? e.touches[0].clientX : null; },{passive:true});
    dialog.addEventListener('touchend',e=>{
      if (startX===null) return;
      const diff = e.changedTouches[0].clientX-startX;
      startX=null;
      if (Math.abs(diff)>60) skift(diff>0?-1:1);
    },{passive:true});
  }
  window.addEventListener('hashchange',fraAdresse);
  filtrer('Alle');
  fraAdresse();
}

function bindCasefoto(casen) {
  const lag = document.createElement('dialog');
  lag.className = 'casefoto lightbox';
  lag.setAttribute('aria-label', 'Billedvisning');
  lag.innerHTML = `<div class="viewer">
    <div class="viewer-bar">
      <div class="bladre" hidden>
        <button type="button" aria-label="Forrige billede">${ikon('op')}</button>
        <span aria-live="polite"></span>
        <button type="button" aria-label="Næste billede">${ikon('op')}</button>
      </div>
      <button type="button" autofocus>Luk billede ${ikon('luk')}</button>
    </div>
    <div class="fotofelt"><img alt=""></div>
    <p role="status" hidden>Billedet kunne ikke indlæses.</p>
  </div>`;
  document.body.append(lag);
  const img = lag.querySelector('img');
  const fejl = lag.querySelector('p');
  const bladre = lag.querySelector('.bladre');
  let kilde, position, serie, nummer, startX;
  img.onerror = () => { img.hidden = true; fejl.hidden = false; };

  function visBillede(n) {
    nummer = (n + serie.length) % serie.length;
    const [fil, alt] = serie[nummer];
    fejl.hidden = true;
    img.hidden = false;
    img.alt = alt;
    img.src = fil;
    bladre.querySelector('span').textContent = `${nummer + 1} af ${serie.length}`;
  }
  function aabn(link) {
    const id = link.dataset.eksempel;
    const foto = id && fotos.find(f => f.id === id);
    const opslag = id && cases.find(c => c.id === id && c.format === 'opslag');
    if (opslag) serie = [[opslag.billede, opslag.alt], ...(opslag.serie || [])];
    else if (foto) serie = [[foto.fil, foto.alt]];
    else if (link.href) serie = [[link.href, link.querySelector('img')?.alt || link.textContent.trim()]];
    else return false;
    kilde = link;
    position = casen.scrollTop;
    bladre.hidden = serie.length < 2;
    visBillede(0);
    lag.showModal();
    return true;
  }
  const links = 'a[aria-haspopup="dialog"],button[data-eksempel]';
  const noegle = link => link.dataset.eksempel || link.href;
  casen.addEventListener('click', e => {
    const link = e.target.closest(links);
    if (!link || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    if (!aabn(link)) return;
    e.preventDefault();
    // Tilbage på telefonen skal kun lukke billedet. Behold casens delbare adresse.
    history.pushState({casefoto:noegle(link)}, '');
  });
  lag.querySelector('[autofocus]').onclick = () => lag.close();
  bladre.firstElementChild.onclick = () => visBillede(nummer - 1);
  bladre.lastElementChild.onclick = () => visBillede(nummer + 1);
  lag.addEventListener('keydown', e => {
    if (bladre.hidden || !['ArrowLeft','ArrowRight'].includes(e.key)) return;
    e.preventDefault();
    visBillede(nummer + (e.key === 'ArrowLeft' ? -1 : 1));
  });
  img.addEventListener('touchstart', e => {
    startX = e.touches.length === 1 ? e.touches[0].clientX : null;
  }, {passive:true});
  img.addEventListener('touchend', e => {
    if (bladre.hidden || startX === null || window.visualViewport?.scale > 1) return;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) visBillede(nummer + (dx < 0 ? 1 : -1));
  }, {passive:true});
  lag.onclick = e => { if (e.target === lag) lag.close(); };
  lag.onclose = () => {
    if (!casen.open || !kilde.isConnected) return;
    kilde.focus({preventScroll:true});
    casen.scrollTop = position;
    if (history.state?.casefoto) history.back();
  };
  window.addEventListener('popstate', e => {
    if (!e.state?.casefoto) {
      if (lag.open) lag.close();
    } else if (casen.open && !lag.open) {
      const link = [...casen.querySelectorAll(links)].find(a => noegle(a) === e.state.casefoto);
      if (link) aabn(link);
    }
  });
}
