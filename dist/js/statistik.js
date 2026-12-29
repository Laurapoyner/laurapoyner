(() => {
  'use strict';
  const id = 'G-19F4KL5J1K';
  const key = 'lp-statistics-v1';
  const lifetime = 180 * 86400;
  const en = document.documentElement.lang === 'en';
  const t = (da, english) => en ? english : da;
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
  const styles = document.createElement('style');
  styles.textContent = `
    #lp-choice{position:fixed;z-index:10000;bottom:max(14px,env(safe-area-inset-bottom));right:clamp(12px,3vw,40px);width:min(410px,calc(100vw - 24px));max-height:85dvh;overflow:auto;background:#fff;color:#203a69;padding:22px;border-radius:20px;box-shadow:0 6px 40px #10234830;border:1px solid #dfe5ef;font-size:15px;line-height:1.45}
    #lp-choice h2{font-size:21px;letter-spacing:-.03em;margin:0 0 10px}
    #lp-choice p{margin:8px 0}
    #lp-choice summary,#lp-choice a,#lp-settings{text-decoration:underline;text-underline-offset:3px}
    #lp-choice details{font-size:14px}
    #lp-choice div{display:flex;gap:12px;margin:18px 0 2px}
    #lp-choice button{flex:1;background:#3e5f9d;color:white;font-weight:700;border-radius:30px;padding:12px 4px}
    #lp-choice button:hover{background:#203a69}
    #lp-choice button:focus-visible{outline-color:#203a69}
    #lp-settings{display:block;font-size:14px;padding:10px 0}
  `;
  document.head.append(styles);
  const settings = document.createElement('button');
  settings.id='lp-settings';
  settings.textContent=t('Cookieindstillinger','Cookie settings');
  (document.querySelector('#kontakt .colophon')?.parentElement || document.body).append(settings);
  const box=document.createElement('aside');
  box.id='lp-choice';
  box.setAttribute('aria-labelledby','lp-title');
  box.innerHTML=`<h2 id="lp-title">${t('Må jeg bruge statistikcookies?', 'May I use analytics cookies?')}</h2>
    <p>${t('Med dit ja bruger jeg Google Analytics til at se, hvilke sider folk besøger, og hvilke links de klikker på. Du kan ændre dit valg nederst på siden.', 'With your permission, I use Google Analytics to see which pages people visit and which links they click. You can change your choice in the footer.')}</p>
    <details><summary>${t('Om cookies og privatliv','Cookies and privacy')}</summary>
    <p>${t('Jeg, Laura Poyner, bruger din tilladelse til at måle og forbedre min portfolio. Google Ireland modtager bl.a. oplysninger om enhed, besøg, henvisninger og interaktioner. Data kan blive behandlet i USA. Annoncefunktioner er slået fra.', 'I’m Laura Poyner. With your consent I measure and improve my portfolio. Google Ireland receives device, visit, referral and interaction data. Data may be processed in the US. Advertising features are disabled.')}</p>
    <p>${t('Google bruger _ga og _ga_19F4KL5J1K til at kende besøg og browsere fra hinanden i op til 180 dage. Dit valg gemmes lokalt i 180 dage. Vælg Afvis for at trække samtykket tilbage og slette statistikkens cookies.', 'Google uses _ga and _ga_19F4KL5J1K to distinguish visits and browsers for up to 180 days. Your choice is saved locally for 180 days. Choose Decline to withdraw consent and clear analytics cookies.')}</p>
    <p>${t('Kontakt mig om indsigt, rettelse eller sletning på','For access, correction or deletion, contact')} <a href="mailto:hej@laurapoyner.dk">hej@laurapoyner.dk</a>. <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">${t('Googles databrug','How Google uses data')}</a> · <a href="https://www.datatilsynet.dk/" target="_blank" rel="noopener noreferrer">${t('Klag til Datatilsynet','File a complaint')}</a></p></details>
    <div><button>${t('Afvis','Decline')}</button><button>${t('Acceptér','Accept')}</button></div>`;
  document.body.append(box);
  const buttons=box.querySelectorAll('button');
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
    box.hidden=choice!==null;
    if(choice===true) enable(); else disable();
  }
  window.addEventListener('storage',e=>{if(e.key===key || !e.key) sync();});
  window.addEventListener('pageshow',e=>{if(e.persisted) sync();});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden && active && read()!==true) sync();});
  sync();
})();
