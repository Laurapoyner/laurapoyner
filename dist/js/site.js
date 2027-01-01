'use strict';

const $ = selector => document.querySelector(selector);
const side = document.body.dataset.side;
const english = document.documentElement.lang === 'en';
const t = (da, en) => english ? en : da;
const all = t('Alle', 'All');
const menu = english ? [
  ['forside', 'Home', 'en'],
  ['projekter', 'Websites & web apps', 'websites'],
  ['some-cases', 'Social media & graphics', 'social-media'],
  ['billeder', 'Photography', 'photography'],
  ['om', 'About me', 'about']
] : [
  ['forside', 'Forside', '/'],
  ['projekter', 'Hjemmesider & webapps', 'projekter'],
  ['some-cases', 'SoMe & grafik', 'some-cases'],
  ['billeder', 'Billeder', 'billeder'],
  ['om', 'Om mig', 'om-mig']
];

// Begge lag ligger bag overskriften.
const titel = $('.page-head h1, .hero h1');
if (titel) {
  function boelge(lag) {
    const linjer = Array.from({length: 8}, (_, i) => {
      const d = 'M0 ' + (76 - i * 3) + ' C180 ' + (5 + i * 14) + ' 295 ' + (208 - i * 8) +
        ' 520 106 S785 ' + (-40 + i * 14) + ' 1000 ' + (91 - i * 4) +
        ' S1280 ' + (166 - i * 12) + ' 1480 82 S1750 ' + (12 + i * 14) + ' 2000 97';
      return '<path d="' + d + '" vector-effect="non-scaling-stroke"/>';
    });
    return `<svg class="boelge ${lag}" aria-hidden="true" focusable="false" viewBox="0 0 2000 170" preserveAspectRatio="none" fill="none" stroke="currentColor">
      ${linjer.join('')}
    </svg>`;
  }
  titel.insertAdjacentHTML('afterbegin', boelge('bag'));
  titel.insertAdjacentHTML('beforeend', boelge('lys'));
}

const tegn = {
  frem: '<path d="M3 12h17m-7-7 7 7-7 7"/>',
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

// Ensfarvede stregikoner i samme stil som kompetencerne på CV'et.
Object.assign(tegn, {
  kode: tegn.web,
  server: '<rect x="2" y="3" width="20" height="7" rx="2"/><rect x="2" y="14" width="20" height="7" rx="2"/><path d="M6 6.5h1M6 17.5h1"/>',
  drift: '<path d="M5 8v8M19 8v2q0 3-5 3H9q-4 0-4 4"/><circle cx="5" cy="5" r="3"/><circle cx="19" cy="5" r="3"/><circle cx="5" cy="19" r="3"/>',
  ai: '<path d="M9 4c.9 5.9 2.1 7.1 8 8-5.9.9-7.1 2.1-8 8-.9-5.9-2.1-7.1-8-8 5.9-.9 7.1-2.1 8-8ZM19 1v6m-3-3h6m-3 12v5m-2.5-2.5h5"/>',
  domaene: '<circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.3" ry="10"/><path d="M2 12h20M4 6.2q8 3.1 16 0M4 17.8q8-3.1 16 0"/>',
  data: '<ellipse cx="12" cy="5.5" rx="8.5" ry="3.5"/><path d="M3.5 5.5v13c0 4.7 17 4.7 17 0v-13M3.5 12c0 4.7 17 4.7 17 0"/>',
  butik: '<path d="M1.5 3H5l2.7 12.2a1.5 1.5 0 0 0 1.5 1.2h9.3M6 6.5h16L19.6 13H7.2"/><circle cx="9.5" cy="20" r="1.25"/><circle cx="18" cy="20" r="1.25"/>',
  medier: tegn.foto,
  arbejde: '<rect x="2" y="6" width="20" height="15" rx="2.5"/><path d="M8 6V4a1.5 1.5 0 0 1 1.5-1.5h5A1.5 1.5 0 0 1 16 4v2M2 11q10 5 20 0M12 12.5v2.7"/>',
  uddannelse: '<path d="m1.5 9 10.5-5 10.5 5-10.5 5zM5 11v6q7 5 14 0v-6m3.3-2v7"/>',
  maal: '<circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="12" r="5.3"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',
  dialog: '<path d="M6 3h12a3.5 3.5 0 0 1 3.5 3.5V14a3.5 3.5 0 0 1-3.5 3.5h-7L5 22v-4.7A3.5 3.5 0 0 1 2.5 14V6.5A3.5 3.5 0 0 1 6 3Z"/><path d="M7.5 10.5h.1m4.4 0h.1m4.4 0h.1" stroke-width="2.4"/>',
  annonce: '<path d="M9 8H5a3.5 3.5 0 0 0 0 7h4l10 4V4L9 8v7m-4 0 2 6h3l-2-6m14-5v3"/>',
  klik: '<path d="m9 9 13 5-5 2-2 6zM5 5 3 3m7 1V1M4 10H1m14-5 2-2M5 15l-2 2"/>',
  analyse: '<path d="M3 3v18h18M8 16v-5m5 5V5m5 11V8"/>',
  soeg: '<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5.5 5.5"/>',
  kamera: tegn.foto,
  objektiv: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><path d="M9 12a3 3 0 0 1 3-3"/>',
  lys: '<circle cx="12" cy="12" r="4.6"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4.2 4.2l2.1 2.1m11.4 11.4 2.1 2.1m0-15.6-2.1 2.1M6.3 17.7l-2.1 2.1"/>',
  drone: '<path d="M5 5l5 5m4 0 5-5M5 19l5-5m4 0 5 5"/><rect x="9" y="9" width="6" height="6" rx="2"/><circle cx="5" cy="5" r="3.5"/><circle cx="19" cy="5" r="3.5"/><circle cx="5" cy="19" r="3.5"/><circle cx="19" cy="19" r="3.5"/>'
});
document.querySelectorAll('[data-tegning]').forEach(felt => {
  felt.insertAdjacentHTML('afterbegin', ikon(felt.dataset.tegning));
});
if (side === 'om') {
  const visIkon = new IntersectionObserver(visninger => {
    for (const {target, isIntersecting} of visninger) {
      if (!isIntersecting) continue;
      target.classList.add('synlig');
      visIkon.unobserve(target);
    }
  }, {threshold:.6});
  document.querySelectorAll('.resume-grid .icon').forEach(svg => visIkon.observe(svg));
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
  <a class="brand" href="${menu[0][2]}" aria-label="Laura Poyner – ${menu[0][1]}"><img width="256" height="256" src="billeder/laura-logo.png" alt="Laura Poyner – LP"></a>
  <nav aria-label="${t('Hovedmenu', 'Main navigation')}" id="menu">${menu.map(([key,label,link]) =>
    `<a href="${link}" ${key===side?'aria-current="page"':''}>${tekst(label)}<span class="menu-streg" aria-hidden="true"></span></a>`).join('')}</nav>
  <div class="top-actions">
    <a class="button contact" href="#kontakt">${ikon('mail')}${t('Kontakt','Contact')}</a>
    <div class="language" role="group" aria-label="${t('Vælg sprog','Choose language')}">
      <a lang="da" hreflang="da" aria-label="Dansk">DA</a>
      <a lang="en" hreflang="en" aria-label="English">EN</a>
    </div>
  </div>
  <button type="button" class="menu-toggle" aria-label="${t('Åbn menu', 'Open menu')}" aria-controls="menu" aria-expanded="false">${ikon('menu')}</button>
</div>`;

// Sprogskift beholder samme underside, eventuelt afsnit og delbare case-id.
const languageLinks = document.querySelectorAll('.language a');
function setLanguageLinks() {
  for (const link of languageLinks) {
    const target = new URL(document.querySelector('link[hreflang="' + link.lang + '"]').href);
    target.search = location.search;
    target.hash = location.hash;
    link.href = target.href;
  }
}
setLanguageLinks();
window.addEventListener('hashchange', setLanguageLinks);
window.addEventListener('pageshow', setLanguageLinks);
for (const link of languageLinks) {
  const active = link.lang === document.documentElement.lang;
  if (active) link.setAttribute('aria-current', 'page');
  link.addEventListener('click', event => {
    setLanguageLinks();
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (active) event.preventDefault();
    try { localStorage.setItem('lp-language', link.lang); } catch {}
  });
}

$('#kontakt').innerHTML = `<div class="strandfelt">
    <video class="strandfilm" muted playsinline loop preload="none" aria-hidden="true"></video>
    ${glasKnap(t('Afspil strandvideo', 'Play beach video'))}
    <div class="wrap contact-grid">
      <div>
        <h2>${t('Kontakt','Contact')}</h2>
        <p>${t('Jeg søger job og vil gerne være en del af et team, hvor jeg kan kombinere webudvikling og kreativitet. Mangler I en ny kollega, eller har I et projekt i tankerne? Lad os tage en kop kaffe.', 'I’m looking for a role where I can combine web development and creativity as part of a team. Looking for a new colleague or have a project in mind? Let’s grab a coffee.')}</p>
      </div>
      <div class="contact-right">
        <a class="email" href="mailto:${kontakt.email}">${kontakt.email}</a>
        <button type="button" id="kopier">${ikon('del')}<span aria-live="polite">${t('Kopiér mailadresse','Copy email address')}</span></button>
      </div>
    </div>
  </div>
  <div class="wrap">
    <div class="colophon">
      <span>© ${new Date().getFullYear()} Laura Poyner</span>
      <span>${ikon('sted')}Hvide Sande, ${t('Danmark', 'Denmark')}</span>
      <div class="profiler">
        ${profil('instagram')}
        ${profil('github')}
        ${profil('linkedin')}
      </div>
      <a class="footer-link" href="#top">${ikon('op')}${t('Til toppen', 'Back to top')}</a>
    </div>
  </div>`;
if ($('#foto-profil')) $('#foto-profil').insertAdjacentHTML('afterbegin', profil('instagram','button'));
if ($('#kode-profil')) $('#kode-profil').innerHTML = profil('github','button');
if ($('#cv-profil')) $('#cv-profil').innerHTML = profil('linkedin','textlink');

// Lad stregen flytte sig fra den forrige menuplacering uden at forsinke navigationen.
const aktiv = $('#menu a[aria-current]');
if (aktiv && document.referrer && matchMedia('(min-width:1024px) and (prefers-reduced-motion:no-preference)').matches) {
  const fra = new URL(document.referrer);
  const sti = fra.pathname.replace(/(?:index)?\.html$/, '');
  const forrige = [...document.querySelectorAll('#menu a')].find(a => a.origin === fra.origin && a.pathname === sti);
  const streg = aktiv.querySelector('.menu-streg');
  if (forrige && forrige !== aktiv && streg.animate) {
    const start = forrige.getBoundingClientRect();
    const slut = aktiv.getBoundingClientRect();
    streg.animate([
      {transform:'translateX(' + (start.left - slut.left) + 'px) scaleX(' + start.width/slut.width + ')'},
      {transform:'none'}
    ], {duration:540, delay:60, easing:'cubic-bezier(.3,.55,.2,1)', fill:'backwards'});
  }
}

const menuKnap = $('.menu-toggle');
function visMenu(open) {
  menuKnap.setAttribute('aria-expanded', open);
  menuKnap.setAttribute('aria-label', open?t('Luk menu', 'Close menu'):t('Åbn menu', 'Open menu'));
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
    label.textContent = t('Mailadresse kopieret', 'Email address copied');
  } catch {
    const range = document.createRange();
    range.selectNodeContents($('.email'));
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    label.textContent = t('Adressen er markeret. Vælg Kopiér.', 'Email address selected. Choose Copy.');
  }
  window.setTimeout(() => { label.textContent=t('Kopiér mailadresse', 'Copy email address'); }, 3500);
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

const webfilm = new Set(['holstebro-dragons', 'huset', 'west-coast-combat', 'copenhagen-bowl', 'flagtraening']);
const mindreBevaegelse = matchMedia('(prefers-reduced-motion: reduce)');

// De tre synlige fotos er starten på serien. Næste foto kommer ind fra højre.
function fotokarrusel(felt) {
  const kort = [...felt.querySelectorAll('.fotokort')];
  const synlige = kort.map(k => k.querySelector('img').getAttribute('src'));
  // Spred hundebillederne ud, også hen over overgangen til næste omgang.
  const naeste = ['smil', 'flag', 'strandloeb', 'sparring', 'klitter', 'hvalp']
    .map(id => fotos.find(f => f.id === id)?.fil).filter(Boolean);
  const serie = [...new Set([...synlige, ...naeste, ...fotos.map(f => f.fil)])];
  let indeks = synlige.length % serie.length;
  let aktiv = false, timer, henter = false, animationer = [];
  const rytme = {duration: 1850, easing: 'cubic-bezier(.42,0,.32,1)', fill: 'both'};

  function planlaeg() {
    clearTimeout(timer);
    if (aktiv && !henter && !animationer.length) timer = setTimeout(skift, 4200);
  }

  async function skift() {
    const [bag, ud, ind] = kort;
    const fil = serie[indeks];
    indeks = (indeks + 1) % serie.length;
    let nyt;
    if (bag.firstElementChild.getAttribute('src') !== fil) {
      // Spring en manglende fil over uden at vise en tom plads.
      if (kort.some(k => k.firstElementChild.getAttribute('src') === fil)) return planlaeg();
      henter = true;
      nyt = new Image();
      nyt.alt = '';
      nyt.src = fil;
      try {
        await nyt.decode();
      } catch {
        henter = false;
        return planlaeg();
      }
      henter = false;
      if (!aktiv) {
        indeks = serie.indexOf(fil);
        return;
      }
    }

    // De to forreste passerer hinanden uden overlap, mens det tredje glider bagom.
    const bane = (x, skala, lag) => ({
      transform: 'translateX(' + x + '%) scale(' + skala + ')', zIndex: lag
    });
    const foran = (retning) => [
      bane(0,1,4), bane(25*retning,.97,4),
      {...bane(45*retning,.90,4),offset:.5},
      {...bane(45*retning,.90,2),offset:.5},
      bane(59*retning,.8,2), bane(64*retning,.72,2)
    ];
    animationer = [
      ud.animate(foran(-1), rytme),
      ind.animate(foran(1).reverse(), rytme),
      bag.animate([bane(-64,.72,1), bane(-36,.62,1), bane(0,.57,1), bane(36,.62,1), bane(64,.72,1)], rytme)
    ];
    if (nyt) {
      bag.append(nyt);
      animationer.push(nyt.animate([{opacity:0},{opacity:0,offset:.21},{opacity:1,offset:.4},{opacity:1}],rytme));
    }
    await Promise.all(animationer.map(a => a.finished));
    if (nyt) bag.replaceChildren(nyt);
    ind.after(bag);
    kort.push(kort.shift());
    animationer.forEach(a => a.cancel());
    animationer = [];
    planlaeg();
  }

  return koerer => {
    aktiv = koerer;
    for (const a of animationer) {
      if (mindreBevaegelse.matches) a.finish();
      else if (aktiv) a.play();
      else a.pause();
    }
    planlaeg();
  };
}

// Stop motivet uden for skærmen. Et manuelt valg bevares, når man scroller tilbage.
function bindSidemotiv(felt) {
  const film = felt.querySelector('video');
  const roter = film ? null : fotokarrusel(felt);
  const navn = film ? t('forsidevideo', 'website preview') : t('billedserie', 'slideshow');
  const knap = document.createElement('button');
  knap.type = 'button';
  knap.className = 'motivknap';
  felt.append(knap);
  let synlig = false;
  let valgt;
  function visStatus(koerer) {
    knap.classList.toggle('stoppet', !koerer);
    knap.setAttribute('aria-label', koerer ? t('Sæt ' + navn + ' på pause', 'Pause ' + navn) : t('Afspil ', 'Play ') + navn);
    const sti = koerer ? 'M6 4h4v16H6zM14 4h4v16h-4z' : 'M6 3l15 9-15 9Z';
    knap.innerHTML = '<svg aria-hidden="true" fill="currentColor" viewBox="0 0 24 24"><path d="' + sti + '"/></svg>';
  }
  function opdater() {
    const aktiv = valgt ?? (!mindreBevaegelse.matches && !navigator.connection?.saveData);
    const koerer = synlig && !document.hidden && aktiv;
    if (!film) {
      roter(koerer);
      knap.hidden = mindreBevaegelse.matches;
      visStatus(koerer);
    } else if (koerer) {
      film.muted = true;
      film.play().then(() => visStatus(true)).catch(() => visStatus(false));
    } else {
      film.pause();
      visStatus(false);
    }
  }
  knap.addEventListener('click', () => {
    valgt = knap.classList.contains('stoppet');
    opdater();
  });
  film?.addEventListener('error', () => { knap.hidden = true; });
  mindreBevaegelse.addEventListener('change', () => { valgt = undefined; opdater(); });
  document.addEventListener('visibilitychange', opdater);
  new IntersectionObserver(([post]) => {
    synlig = post.isIntersecting;
    opdater();
  }).observe(felt);
}
document.querySelectorAll('.webmotiv,.fotomotiv').forEach(bindSidemotiv);

// Vis de to glimt én gang på skift, når billedrækken kommer i syne.
function baneglimt() {
  const raekke = $('.glimt-fra-banen .wrap');
  if (!raekke || navigator.connection?.saveData) return;
  const klip = [3, 4].map(n => {
    const film = document.createElement('video');
    film.muted = film.defaultMuted = film.playsInline = true;
    film.preload = 'none';
    film.setAttribute('aria-hidden', 'true');
    film.dataset.fil = 'video/rookie-' + n + '-glimt.mp4';
    raekke.append(film);
    return film;
  });
  let synlig = false;
  let aktiv = false;
  let timer;
  let runde = 0;
  async function afspil(i, id) {
    const film = klip[i];
    if (!film.src) film.src = film.dataset.fil;
    else film.currentTime = 0;
    function naeste() {
      if (id !== runde) return;
      film.classList.remove('spiller');
      film.onended = film.onerror = null;
      if (klip[i + 1]) timer = setTimeout(() => afspil(i + 1, id), 400);
    }
    try {
      await film.play();
      if (id !== runde) return;
      film.classList.add('spiller');
      film.onended = film.onerror = naeste;
    } catch { naeste(); }
  }
  function opdater() {
    const spil = synlig && !document.hidden && !mindreBevaegelse.matches;
    if (aktiv === spil) return;
    aktiv = spil;
    runde++;
    clearTimeout(timer);
    if (aktiv) return afspil(0, runde);
    for (const film of klip) {
      film.onended = film.onerror = null;
      film.classList.remove('spiller');
      film.pause();
    }
  }
  mindreBevaegelse.addEventListener('change', opdater);
  document.addEventListener('visibilitychange', opdater);
  new IntersectionObserver(([post]) => {
    synlig = post.intersectionRatio >= .35;
    opdater();
  }, { threshold: .35 }).observe(raekke);
}
baneglimt();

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
    knap.setAttribute('aria-label', film.paused ? t('Afspil strandvideo', 'Play beach video') : t('Sæt strandvideo på pause', 'Pause beach video'));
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
      knap?.setAttribute('aria-label', t('Afspil video', 'Play video'));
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
      knap?.setAttribute('aria-label', t('Sæt video på pause', 'Pause video'));
      if (!par.querySelector('.klar')) videoer.forEach(v => { if (v.src) v.currentTime = 0; });
      afspil(videoer[aktiv]);
    }
    // Hold sidste billede stille, mens den anden skærm spiller.
    videoer.forEach((v, i) => {
      v.onplaying = () => { if (!v.paused) v.classList.add('klar'); };
      v.onended = () => {
        if (!v.ended || !par.classList.contains('spiller')) return;
        if (i === videoer.length - 1 && (!knap || forside) && touchVisning.matches) {
          skift = setTimeout(() => { stop(); naesteEksempel(par); }, 900);
          return;
        }
        aktiv = (i + 1) % videoer.length;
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
        knap.setAttribute('aria-label', t('Fortsæt video', 'Resume video'));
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
    const foto = `<img loading="${aabn ? 'eager' : 'lazy'}" src="${tekst(fil)}" alt="${tekst(item.alt)} ${t('på ' + navn.toLowerCase(), type === 'computer' ? 'on desktop' : 'on mobile')}">`;
    const billede = film ? `<span class="skaerm">${foto}<video data-fil="video/${item.id}-${navn.toLowerCase()}.mp4" muted playsinline preload="none" aria-hidden="true"></video></span>` : foto;
    if (!aabn) return `<span class="${type}">${billede}</span>`;
    return `<a class="${type}" href="${tekst(fil)}" aria-haspopup="dialog" aria-label="${t(navn + ' i fuld størrelse', type === 'computer' ? 'Full-size desktop view' : 'Full-size mobile view')}">${billede}</a>`;
  }
  return `<div class="enheder ${tekst(item.id)}${film?' med-webfilm':''}">
    ${skaerm('computer', item.billede, 'Computer')}
    ${skaerm('telefon', mobilfoto(item), 'Mobil')}
  </div>`;
}

// Fiktive tal. Ingen skærmbilleder fra det interne analysesystem.
function lagerIllustration() {
  const stock = `<div class="stock"><strong>${t('Salg & lager', 'Sales & inventory')}</strong><div><b>${t('Omsætning<br>178.430 kr.', 'Revenue<br>DKK 178,430')}</b><b>${t('Varer solgt', 'Units sold')}<br>462</b><b>${t('Lager<br>1.085 stk.', 'Stock<br>1,085 units')}</b></div>
    <svg viewBox="0 0 280 60"><path d="M0 10H280M0 30H280 M0 50H280" stroke="#e2e8f4"/><path d="M0 52L24 45 47 48 78 22 110 33 130 23 165 27 210 8 233 16 268 6" stroke="#3e5f9d" stroke-width="2.5" fill="none"/></svg>
    <div class="columns"><span>${t('Modeller', 'Styles')}</span><span>${t('Solgt', 'Sold')}</span><span>${t('På lager', 'In stock')}</span><span>${t('Skjorter', 'Shirts')}</span><span>147</span><span>276</span></div></div>`;
  return `<div aria-hidden="true" class="mock lager"><div class="laptop">${stock}</div></div>`;
}

function motiv(item) {
  if (item.format === 'annoncer' && item.soegeeksempel) {
    const [fil, navn] = item.serie[0];
    return `<div class="annoncecover">
      <div><strong>Meta Ads</strong>
        <img loading="lazy" src="${tekst(fil)}" alt="${t('Facebook-annonce for', 'Facebook ad for')} ${tekst(navn.toLowerCase())}">
      </div>
      <div><strong>Google Ads</strong>
        <div class="soegefelt"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>${tekst(navn.toLowerCase())}${t(' til kvinder', ' for women')}</div>
        <div class="annonceudsnit"><small>${t('Fiktiv søgeannonce', 'Sample search ad')}</small>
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
    : videoforside(item.film[0], item.forside || item.titel.split(' · ')[0], `${item.film.length}${t(' videoer', ' videos')}`);
  if (item.mobil) return enheder(item);
  if (item.format === 'plukliste') return `<div class="plukliste med-webfilm">
    <span class="plukmobil"><img loading="lazy" src="${tekst(item.varefoto)}" alt=""></span>
    <span class="plukmobil"><img loading="lazy" src="${tekst(item.billede)}" alt="${tekst(item.alt)}">
      <video data-fil="${tekst(item.mobilvideo)}" muted playsinline preload="none" aria-hidden="true"></video>
    </span>
  </div>`;
  if (item.billede) {
    const billeder = [item.billede, ...(item.serie || []).slice(0,2).map(([fil])=>fil)];
    return `<div class="cover ${tekst(item.format)}">
      ${billeder.map((fil,n)=>`<img loading="lazy" src="${tekst(fil)}" alt="${n?'':tekst(item.alt || item.titel)}">`).join('')}
    </div>`;
  }
}

function glasKnap(navn = t('Afspil video', 'Play video')) {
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
  const felter = english ? [
    ['web','Websites & web apps','View projects','Web development, integrations and automation',projekter[0],'websites'],
    ['video','Social media & graphics','View case studies','Video, campaigns and graphic design',reel,'social-media'],
    ['foto','Photography','View photos','Photography, photo editing and video',fotos[0],'photography']
  ] : [
    ['web','Hjemmesider & webapps','Se projekter','Webudvikling, integrationer og automatisering',projekter[0],'projekter'],
    ['video','SoMe & grafik','Se cases','Video, kampagner og grafisk design',reel,'some-cases'],
    ['foto','Billeder','Se billeder','Fotografering, billedredigering og video',fotos[0],'billeder']
  ];
  $('#udvalg').innerHTML = felter.filter(f=>f[4]).map(([icon,titel,handling,beskrivelse,item,url]) =>
    `<article class="feature">
      <div class="media">${motiv(item)}${item.film || webfilm.has(item.id) ? glasKnap(t('Afspil ', 'Play ') + item.titel) : ''}</div>
      <h3>${ikon(icon)}${tekst(titel)}</h3>
      <p>${beskrivelse}</p>
      <a class="read" href="${url}">${handling}${ikon('frem')}</a>
    </article>`).join('');
  bindWebfilm($('#udvalg'));
  const foto = $('#udvalg .photo');
  if (foto) bindFotoglimt(foto.parentElement);
  if (reel) {
    bindFilmglimt($('#udvalg .film').parentElement);
    const dialog = document.createElement('dialog');
    dialog.className = 'forside-film';
    dialog.setAttribute('aria-label', reel.titel);
    dialog.innerHTML = `<button type="button" autofocus>${t('Luk','Close')} ${ikon('luk')}</button>
      ${filmvisning(reel.film[0])}
      <a class="button videre" href="${t('some-cases#talentcamp', 'social-media#talentcamp')}">${t('Læs om videoen', 'About this video')}</a>`;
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
    $('#foto-profil .genvej').insertAdjacentHTML('beforebegin', `<a class="button outline" href="#rookie-video" aria-label="${t('Videoeksempel fra Rookie Day', 'Rookie Day video')}">
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M3 2.4a1 1 0 0 1 1.5-.86l9.3 5.6a1 1 0 0 1 0 1.72l-9.3 5.6A1 1 0 0 1 3 13.6Z"/></svg>
      <span>Video<span class="lang-tekst">${t('eksempel',' example')}</span></span>
    </a>`);
    $('.collection').insertAdjacentHTML('afterend', `<section class="foto-film wrap" id="rookie-video" aria-labelledby="film-titel">
      ${filmvisning(klip)}
      <div>
        <p class="film-type">${ikon('video')} Flag Football Danmark · ${tekst(klip.tid)}</p>
        <h2 id="film-titel">Rookie Day</h2>
        <p>${t('Hvordan spiller man flag football? Til Rookie Day lod jeg spillerne forklare det. Jeg klippede deres svar sammen med nærbilleder fra banen og droneoptagelser, så man kan følge både bolden og spillernes løb.', 'How do you play flag football? For Rookie Day, I let the players explain. I paired their answers with close-ups from the field and drone footage so you can follow the ball and see the routes the players run.')}</p>
        <p>${t('Jeg filmede, klippede og udgav alle fire videoer i serien.', 'I filmed, edited and published all four videos in the series.')}</p>
        <a class="button videre" href="${t('some-cases#videoer', 'social-media#videoer')}">${t('Se flere videoer under SoMe &amp; grafik', 'See more videos in Social media &amp; graphics')}</a>
      </div>
    </section>`);
    const film = $('.foto-film video');
    $('dialog').addEventListener('beforetoggle', () => film.pause());
  }
}

// Delbare links som projekter#lageranalyse åbner den rigtige case.
if ($('#oversigt')) startOversigt();

function startOversigt() {
  const erFoto = side==='billeder';
  const liste = erFoto ? fotos : side === 'projekter' ? projekter : cases;
  const dialog = $('dialog');
  if (!liste.length) {
    $('#oversigt').textContent = erFoto ? t('Galleriet er på vej. Følg med på Instagram imens.', 'Gallery coming soon. Follow me on Instagram in the meantime.') : t('Der er nye projekter på vej.', 'New projects coming soon.');
    $('.toolbar').hidden = true;
    return;
  }
  const grid = $('#oversigt');
  const kategorierFor = item => [item.kategori, ...(item.ogsaa || [])];
  const kategorier = [all, ...new Set(liste.flatMap(kategorierFor))];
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
    synlige = liste.filter(i=>kategori===all || kategorierFor(i).includes(kategori));
    const antal = synlige.length;
    const navne = english
      ? (erFoto ? ['photo','photos'] : side==='projekter' ? ['project','projects'] : ['case study','case studies'])
      : erFoto ? ['billede','billeder'] : side==='projekter' ? ['projekt','projekter'] : ['case','cases'];
    $('.result').textContent = antal+' '+navne[antal===1?0:1];
    note.hidden = true;
    grid.innerHTML = synlige.map(i=>`<a href="#${i.id}" class="item" aria-haspopup="dialog">
      <div class="media">${motiv(i)}${i.illustration ? '<span class="sample">Illustration</span>' : ''}</div>
      ${erFoto?'':`<div class="description"><span>${tekst(kategorierFor(i).join(' · '))}</span><h2>${tekst(i.titel)}</h2><p>${tekst(i.kort)}</p><span class="read">${side==='projekter'?t('Se projekt', 'View project'):t('Læs case', 'Read case study')}${ikon('frem')}</span></div>`}
    </a>`).join('');
    bindWebfilm(grid);
  }

  function afspiller(klip) {
    return `<video hidden controls playsinline preload="none" aria-label="${tekst(klip.titel)}" src="${tekst(klip.video)}"></video>
      <button class="afspil" type="button" aria-label="${t('Afspil video ·', 'Play video ·')} ${tekst(klip.titel)}">${videoforside(klip)}</button>`;
  }

  function filmnavn(film,n) {
    return `${n+1} ${t('af','of')} ${film.length} · ${film[n].titel}`;
  }

  function annonceeksempler(eksempler) {
    return `<div class="annoncepar">${eksempler.map(([sti,navn])=>
      `<a href="${tekst(sti)}" aria-haspopup="dialog" aria-label="${t('Åbn annoncevisning for', 'Open ad for')} ${tekst(navn)} ${t('i fuld størrelse','at full size')}">
        <img src="${tekst(sti)}" alt="${tekst(navn)}"><span>${tekst(navn)}</span>
      </a>`).join('')}</div>`;
  }

  // Skriv eksemplet som tekst, så der aldrig skal bruges et skærmbillede fra en annoncekonto.
  function soegeannonce(eksempel) {
    return `<figure class="soegeannonce">
      <figcaption>Google Ads · ${t('Fiktiv søgeannonce', 'Sample search ad')}</figcaption>
      <div class="soegeresultat">
        <small>${t('Sponsoreret', 'Sponsored')}</small>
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
      <span>${t('Se livekommentarerne i større format', 'Enlarge the live comments')}</span>
    </a>`;
    if (item.format === 'annoncer') {
      return annonceeksempler([[item.billede, item.alt], ...item.serie]);
    }
    if (item.illustration === 'lager') return `<figure>
      <div class="media analysefoto">${lagerIllustration()}</div>
      <figcaption class="example-caption">${t('Illustration med fiktive tal', 'Illustration using sample data')}</figcaption>
    </figure>`;
    if (item.format === 'plukliste') return `<div class="plukvideo">
      <div class="plukmobil">${filmvisning({titel:item.alt, video:item.mobilvideo, billede:item.billede})}</div>
      <a href="${tekst(item.billede)}" aria-haspopup="dialog">${t('Se pluklisten i fuld størrelse','View full-size pick list')}</a>
    </div>`;
    if (item.mobil) return webVisning(item);
    if (item.film) {
      const film = item.film;
      const player = `<div class="film-player">${afspiller(film[0])}</div>`;
      if (film.length === 1) return player;
      return `<div class="filmserie">${player}
        <div class="miniaturer" role="group" aria-label="${t('Vælg video', 'Choose video')}">
          ${film.map((klip,n)=>`<button type="button" data-klip="${n}" aria-pressed="${n===0}" aria-label="${t('Vælg video', 'Choose video')} ${tekst(filmnavn(film,n))}">
            <img src="${tekst(klip.billede)}" alt=""><span>${tekst(klip.tid)}</span>
          </button>`).join('')}
        </div>
        <p class="grafiknavn" aria-live="polite">${tekst(filmnavn(film,0))}</p>
      </div>`;
    }
    const fotoserie = [[item.billede, item.alt || item.titel], ...(item.serie || [])];
    return `<a class="original${item.format==='opslag'?' grafik':''}" href="${tekst(item.billede)}" aria-haspopup="dialog">
        <img src="${tekst(item.billede)}" alt="${tekst(item.alt || item.titel)}">
        <span>${t('Åbn i fuld størrelse', 'Open full size')}</span>
      </a>
      ${item.serie ? `<div class="miniaturer" role="group" aria-label="${t('Vælg grafik', 'Choose graphic')}">
        ${fotoserie.map(([fil,alt],n)=>`<button type="button" aria-pressed="${n===0}"><img src="${tekst(fil)}" alt="${tekst(alt)}"></button>`).join('')}
      </div><p class="grafiknavn" aria-live="polite">${tekst(item.alt || item.titel)}</p>` : ''}`;
  }
  // Behold casen og dens læseposition, mens billedet vises ovenpå.
  if (!erFoto) {
    bindCasefoto(dialog);
    // Musehjulet virker også, når markøren hviler over det faste billede.
    dialog.addEventListener('wheel', e => {
      if (e.ctrlKey || e.defaultPrevented || !e.deltaY || e.target.closest('.case-text')) return;
      const felt = dialog.querySelector('.case-text');
      const enhed = e.deltaMode === 1 ? 20 : e.deltaMode === 2 ? felt.clientHeight : 1;
      felt.scrollTop += e.deltaY * enhed;
    }, {passive:true});
  }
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
          link.textContent = t('Åbn videoen direkte ↗', 'Open video directly ↗');
          link.className = 'button';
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
          <div class="case-visual">
            ${caseMedie(item)}
            ${item.link?`<a class="button" href="${tekst(item.link)}" target="_blank" rel="noopener noreferrer">${tekst(item.linktekst||t('Se mere', 'See more'))}</a>`:''}
          </div>
          <div class="case-text" tabindex="0" role="region" aria-labelledby="modal-heading">
            <h2 id="modal-heading">${tekst(item.titel)}</h2>
            <ul class="tags">${item.fag.map(f=>`<li>${tekst(f)}</li>`).join('')}</ul>
            <h3>${t('Opgaven', 'The challenge')}</h3><p>${tekst(item.opgave)}</p>
            ${item.google ? `
              <h3>${t('Min rolle', 'My role')}</h3><p>${tekst(item.rolle)}</p>
              <h3>Meta Ads</h3><p>${tekst(item.loesning)}</p>
              <h3>Google Ads</h3><p>${tekst(item.google)}</p>` : `
              <h3>${t('Min løsning', 'My approach')}</h3><p>${tekst(item.loesning)}</p>
              <h3>${t('Min rolle', 'My role')}</h3><p>${tekst(item.rolle)}</p>`}
            ${item.illustration === 'lager' ? `<dl class="indsigt"><dt>${t('Salg','Sales')}</dt><dd>${tekst(item.salg)}</dd><dt>${t('Lager','Inventory')}</dt><dd>${tekst(item.lager)}</dd></dl>` : ''}
            ${item.soegeeksempel ? soegeannonce(item.soegeeksempel) : ''}
            ${item.analytics ? `<h3>Google Analytics 4</h3><p>${tekst(item.analytics)}</p>` : ''}
            ${item.film && item.serie ? annonceeksempler(item.serie) : ''}
            ${item.foto || item.grafik ? `<button type="button" class="eksempel" aria-haspopup="dialog" data-eksempel="${tekst(item.foto || item.grafik)}">${ikon('foto')}${tekst(item.henvisning)}</button>` : ''}
            ${item.relateret?`<a class="button videre" href="${tekst(item.relateret)}">${tekst(item.henvisning)}</a>`:''}
          </div>
        </article>`;
    bindWebfilm(dialog);
    $('#nummer').textContent=`${index+1} ${t('af','of')} ${synlige.length}`;
    dialog.classList.toggle('lightbox',erFoto);
    $('.viewer-nav').hidden = synlige.length<2;
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
  }

  // Åbn inden browserens ankerhop, også ved gentagne klik på samme genvej.
  const genvej = $('.side-intro .genvej');
  const ekstra = $('.ekstra');
  if (genvej && ekstra) {
    // Ved direkte links kan skrifterne flytte oversigten efter browserens første rul.
    if (location.hash === genvej.hash) {
      window.addEventListener('load', async () => {
        await document.fonts.ready;
        if (location.hash === genvej.hash && ekstra.open) ekstra.scrollIntoView({behavior:'instant'});
      }, {once:true});
    }
    genvej.addEventListener('click', e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0) return;
      ekstra.open = true;
    });
  }

  function fraAdresse() {
    const id = location.hash.slice(1);
    if (ekstra && id === ekstra.id) ekstra.open = true;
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
    if (!synlige.some(i=>i.id===id)) filtrer(all);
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
  lukKnap.innerHTML = t('Luk ', 'Close ')+ikon('luk');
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
  filtrer(all);
  fraAdresse();
}

function bindCasefoto(casen) {
  const lag = document.createElement('dialog');
  lag.className = 'casefoto lightbox';
  lag.setAttribute('aria-label', t('Billedvisning', 'Image viewer'));
  lag.innerHTML = `<div class="viewer">
    <div class="viewer-bar">
      <div class="bladre" hidden>
        <button type="button" aria-label="${t('Forrige billede', 'Previous image')}">${ikon('op')}</button>
        <span aria-live="polite"></span>
        <button type="button" aria-label="${t('Næste billede', 'Next image')}">${ikon('op')}</button>
      </div>
      <button type="button" autofocus>${t('Luk billede', 'Close image')} ${ikon('luk')}</button>
    </div>
    <div class="fotofelt"><img alt=""></div>
    <p role="status" hidden>${t('Billedet kunne ikke indlæses.', 'The image could not be loaded.')}</p>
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
    bladre.querySelector('span').textContent = `${nummer + 1} ${t('af','of')} ${serie.length}`;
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
    position = casen.querySelector('.case-text').scrollTop;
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
    casen.querySelector('.case-text').scrollTop = position;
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
