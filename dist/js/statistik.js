(() => {
  'use strict';
  const id = 'G-19F4KL5J1K';
  const key = 'lp-statistics-v1';
  const lifetime = 180 * 86400;
  const lang = document.documentElement.lang;
  const t = (da,de,en) => lang==='de'?de:lang==='en'?en:da;
  const read = () => {
    try {
      const choice = JSON.parse(localStorage.getItem(key));
      if (choice?.until > Date.now() && typeof choice.yes === 'boolean') return choice.yes;
    } catch {}
    return null;
  };
  let active = false;
  function enable() {
    if (active || !['laurapoyner.dk','www.laurapoyner.dk'].includes(location.hostname)) return;
    active = true;
    window.dataLayer = window.dataLayer || [];
    function gtag(){ window.dataLayer.push(arguments); }
    window.gtag = gtag;
    gtag('consent','default',{analytics_storage:'granted', ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied'});
    gtag('js',new Date());
    const page = new URL(location.pathname,location.origin);
    const query = new URLSearchParams(location.search);
    for(const k of ['utm_source','utm_medium','utm_campaign']){
      const v = query.get(k);
      if(v && /^[a-z0-9_-]{1,60}$/i.test(v)) page.searchParams.set(k,v);
    }
    gtag('config',id,{allow_google_signals:false,allow_ad_personalization_signals:false,
      cookie_expires:lifetime,cookie_update:false,page_location:page.href,
      page_referrer:document.referrer.split(/[?#]/)[0]});
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(script);
  }
  function disable(){
    if(active) window['ga-disable-'+id] = true;
    for(const name of ['_ga','_ga_'+id.slice(2)]){
      for(const domain of ['', '; Domain=laurapoyner.dk','; Domain='+location.hostname]){
        document.cookie = name+'=; Max-Age=0; Path=/'+domain;
      }
    }
    if(active) location.reload();
  }
  const site=0;
  const personal = site===0;
  const accent=['#31538d','#16242c','#112b46','#173842'][site];
  const settings=document.createElement('button');
  settings.type='button';
  settings.id='hv-settings';
  settings.textContent=t('Cookieindstillinger','Cookie-Einstellungen','Cookie settings');
  const foot=document.querySelector(['#kontakt .colophon','.legals .siteCredit','footer .wrap','footer .wrap'][site]);
  if(site===1 && foot) foot.before(settings);
  else ((personal?foot?.parentElement:foot)||document.querySelector('footer')||document.body).append(settings);
  const css=document.createElement('style');
  css.textContent=`
    #hv-settings{display:block;color:inherit;background:none;border:0;text-decoration:underline;text-underline-offset:3px;cursor:pointer;font:inherit;font-size:13px;padding:8px 0}
    #hv-choice,#hv-choice *{box-sizing:border-box;letter-spacing:normal;text-transform:none;text-align:left}
    #hv-choice{--ink:${accent};position:fixed;inset:auto max(12px,env(safe-area-inset-right)) max(12px,env(safe-area-inset-bottom)) auto;z-index:2147483600;width:min(294px,calc(100vw - 24px));max-height:80dvh;overflow:auto;background:rgba(251,253,255,.94);border:1px solid #ffffffcf;box-shadow:0 6px 25px #0a162628,0 1px 3px #0a16261a;color:var(--ink);border-radius:18px;padding:13px 15px;margin:0;font:400 14px/1.35 "DM Sans",Arial,sans-serif}
    @supports ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){#hv-choice{background:rgba(249,252,255,.8);-webkit-backdrop-filter:blur(19px) saturate(140%);backdrop-filter:blur(19px) saturate(140%)}}
    #hv-choice[hidden],#hv-choice [hidden]{display:none!important}
    #hv-choice p{font:inherit;margin:0 0 4px;color:inherit}
    #hv-choice .cookie-meta{font-size:12px;line-height:1.35}
    #hv-choice a,#hv-choice button{font:inherit;cursor:pointer;background:none;color:inherit;border:0;padding:0;margin:0;min-width:0;min-height:0}
    #hv-choice a,#hv-choice .info{font-size:13px;text-decoration:underline;text-underline-offset:2px;color:inherit}
    #hv-choice section{display:block;position:static;background:none;padding:8px 0;margin:0;font-size:13px;min-height:0}
    #hv-choice div{display:flex;gap:8px;margin:10px 0 0}
    #hv-choice div button{flex:1;background:var(--ink);color:white;font-weight:700;border-radius:26px;padding:9px 2px;text-align:center}
    #hv-choice div button:hover{filter:brightness(1.25)}
    #hv-choice :focus-visible{outline:2px solid var(--ink);outline-offset:2px}
    @media(prefers-reduced-transparency:reduce){#hv-choice{background:white}}
  `;
  document.head.append(css);
  const box=document.createElement('aside');
  box.id='hv-choice';
  box.setAttribute('aria-labelledby','hv-title');
  const label=t('Privatlivspolitik','Datenschutz','Privacy policy');
  const href=personal?t('/privatlivspolitik.html','','/privacy.html'):t('/privatlivspolitik/','/de/datenschutz/','/en/privacy/')+'#analytics';
  if(personal && !document.body.hasAttribute('data-privacy')){
    const privacy=document.createElement('a');privacy.href=href;privacy.textContent=label;
    privacy.style.cssText='display:inline-block;font-size:13px;text-decoration:underline;text-underline-offset:3px;margin:6px 16px 0 0';
    settings.before(privacy);
  }
  const notice=t(personal?'Må jeg bruge cookies til at måle besøg?':'Må vi bruge cookies til at måle besøg?','Dürfen wir Cookies zur Besuchsmessung verwenden?',personal?'May I use cookies to measure visits?':'May we use cookies to measure visits?');
  const purpose=t('Google Analytics · Besøgs-, klik- og enhedsdata. Du kan altid fortryde.','Google Analytics · Besuchs-, Klick- und Gerätedaten. Du kannst jederzeit widerrufen.','Google Analytics · Visit, click and device data. You can withdraw consent at any time.');
  box.innerHTML=`<p id="hv-title"><strong>${notice}</strong></p><p class="cookie-meta">${purpose}</p><a href="${href}">${label}</a><div><button type="button">${t('Afvis','Ablehnen','Decline')}</button><button type="button">${t('Acceptér','Akzeptieren','Accept')}</button></div>`;
  document.body.append(box);
  const buttons=box.querySelectorAll('div button');
  settings.onclick=()=>{box.hidden=false;buttons[0].focus();};
  box.onkeydown=e=>{if(e.key==='Escape'){box.hidden=true;settings.focus();}};
  buttons.forEach((b,i)=>b.onclick=()=>{
    const yes=i===1;
    try{localStorage.setItem(key,JSON.stringify({yes,until:Date.now()+lifetime*1000}));}catch{}
    box.hidden=true;
    if(yes) enable(); else disable();
  });
  function sync(){
    const choice=read();
    box.hidden=choice!==null || document.body.hasAttribute('data-privacy') || !!document.querySelector('.privacyPage');
    if(choice===true) enable(); else disable();
  }
  window.addEventListener('storage',e=>{if(e.key===key || !e.key) sync();});
  window.addEventListener('pageshow',e=>{if(e.persisted) sync();});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden && active && read()!==true) sync();});
  sync();
})();
