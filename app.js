// The registration dates are editable in conference.json (calendar dates in Romania).
function setupRegistration(lang){
  const c=window.conference;
  document.querySelector('#year').textContent=c.year;
  if(c.date) document.querySelector('#date').textContent=c.date;
  if(!c.registrationOpen||!c.registrationClose) return;
  const locale={en:'en-GB',ro:'ro-RO',hu:'hu-HU'}[lang];
  const format=value=>new Intl.DateTimeFormat(locale,{day:'numeric',month:'long',timeZone:'UTC'}).format(new Date(value+'T00:00:00Z'));
  const sameYear=c.registrationOpen.slice(0,4)===c.registrationClose.slice(0,4);
  const full=value=>new Intl.DateTimeFormat(locale,{year:'numeric',day:'numeric',month:'long',timeZone:'UTC'}).format(new Date(value+'T00:00:00Z'));
  const period=!sameYear?full(c.registrationOpen)+' – '+full(c.registrationClose):lang==='hu'?full(c.registrationOpen)+' – '+format(c.registrationClose):format(c.registrationOpen)+' – '+full(c.registrationClose);
  const messages={
    en:['Registration period: ','Please do not make a payment until the official payment instructions are published.','Registration period: '],
    ro:['Perioada de înscriere: ','Nu efectuați plăți înainte de publicarea instrucțiunilor oficiale.','Perioada de înscriere: '],
    hu:['Regisztrációs időszak: ','A hivatalos fizetési tájékoztatás megjelenéséig ne fizess részvételi díjat.','A regisztrációs időszak: ']
  }[lang];
  document.querySelector('#status').textContent=period;
  document.querySelector('#regtext').textContent=messages[0]+period+(period.endsWith('.')?' ':'. ')+messages[1];
  const faq=document.querySelector('#regfaq');
  if(faq) faq.textContent=messages[2]+period+(period.endsWith('.')?'':'.');
  function updateLink(){
    const now=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Bucharest',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
    const link=document.querySelector('#reglink');
    const open=now>=c.registrationOpen&&now<=c.registrationClose;
    if(open&&c.registrationUrl){link.href=c.registrationUrl;link.hidden=false;}
    else link.hidden=true;
  }
  updateLink();setInterval(updateLink,60000);
}
const routines={
"en-home":()=>{
setupRegistration('en');
},
"en-archive":()=>{
const edition=document.querySelector('#edition');function archive(){const box=document.querySelector('#editioninfo');box.replaceChildren();const h=document.createElement('h3');h.textContent='BioTA '+edition.value;box.append(h);for(const item of document.querySelectorAll('[id^=archive-]'))if(/^archive-\d{4}$/.test(item.id))item.hidden=item.id!=='archive-'+edition.value;}const params=new URLSearchParams(location.search);const requestedYear=params.get('year');if([...edition.options].some(o=>o.value===requestedYear))edition.value=requestedYear;function syncArchive(){archive();const url=new URL(location.href);url.searchParams.set('year',edition.value);history.replaceState(null,'',url);document.querySelectorAll('.lang-switch a').forEach(a=>{const target=new URL(a.getAttribute('href'),location.href);target.searchParams.set('year',edition.value);a.href=target.href})}edition.addEventListener('change',syncArchive);syncArchive();
},
"ro-home":()=>{
setupRegistration('ro');
},
"ro-archive":()=>{
const edition=document.querySelector('#edition');function archive(){const box=document.querySelector('#editioninfo');box.replaceChildren();const h=document.createElement('h3');h.textContent='BioTA '+edition.value;box.append(h);for(const item of document.querySelectorAll('[id^=archive-]'))if(/^archive-\d{4}$/.test(item.id))item.hidden=item.id!=='archive-'+edition.value;}const params=new URLSearchParams(location.search);const requestedYear=params.get('year');if([...edition.options].some(o=>o.value===requestedYear))edition.value=requestedYear;function syncArchive(){archive();const url=new URL(location.href);url.searchParams.set('year',edition.value);history.replaceState(null,'',url);document.querySelectorAll('.lang-switch a').forEach(a=>{const target=new URL(a.getAttribute('href'),location.href);target.searchParams.set('year',edition.value);a.href=target.href})}edition.addEventListener('change',syncArchive);syncArchive();
},
"hu-home":()=>{
setupRegistration('hu');
},
"hu-archive":()=>{
const edition=document.querySelector('#edition');function archive(){const box=document.querySelector('#editioninfo');box.replaceChildren();const h=document.createElement('h3');h.textContent='BioTA '+edition.value;box.append(h);for(const item of document.querySelectorAll('[id^=archive-]'))if(/^archive-\d{4}$/.test(item.id))item.hidden=item.id!=='archive-'+edition.value;}const params=new URLSearchParams(location.search);const requestedYear=params.get('year');if([...edition.options].some(o=>o.value===requestedYear))edition.value=requestedYear;function syncArchive(){archive();const url=new URL(location.href);url.searchParams.set('year',edition.value);history.replaceState(null,'',url);document.querySelectorAll('.lang-switch a').forEach(a=>{const target=new URL(a.getAttribute('href'),location.href);target.searchParams.set('year',edition.value);a.href=target.href})}edition.addEventListener('change',syncArchive);syncArchive();
}
};
function setupMenu(){
const menu=document.querySelector('.menu-tree');const groups=[...menu.querySelectorAll('details')];groups.forEach(d=>d.addEventListener('toggle',()=>{if(d.open)groups.forEach(other=>{if(other!==d)other.open=false})}));menu.addEventListener('click',e=>{if(e.target.closest('a'))groups.forEach(d=>d.open=false)});document.addEventListener('click',e=>{if(!menu.contains(e.target))groups.forEach(d=>d.open=false)});document.addEventListener('keydown',e=>{if(e.key==='Escape')groups.forEach(d=>{if(d.open){d.open=false;d.querySelector('summary').focus()}})});
(()=>{const nav=document.querySelector('.menu-tree'),b=nav.querySelector('.menu-toggle'),mq=matchMedia('(max-width:900px)');function set(open){nav.dataset.collapsed=String(!open);b.setAttribute('aria-expanded',String(open));if(!open)nav.querySelectorAll('details').forEach(d=>d.open=false)}function reset(){set(!mq.matches)}b.addEventListener('click',()=>set(nav.dataset.collapsed==='true'));nav.addEventListener('click',e=>{if(mq.matches&&e.target.closest('a'))set(false)});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&mq.matches&&nav.dataset.collapsed==='false'){set(false);b.focus()}});mq.addEventListener('change',reset);reset()})();
}
const themeImages={molecular:'mads-box-protein.webp',earth:'nautilus.webp',ecology:'phengaris.webp'};
function themePage(data,lang,topic){
  const e=data[topic],l=data.labels;
  const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const route=key=>'index.html?lang='+lang+'&amp;page=theme&amp;topic='+key;
  const home='index.html?lang='+lang+'&amp;page=home#themes';
  return '<main class="theme-profile"><section class="theme-profile-intro"><a class="theme-back" href="'+home+'">← '+esc(l.back)+'</a><div class="theme-profile-hero"><div><h1>'+esc(e.title)+'</h1><p>'+esc(e.biota)+'</p></div><img src="images/'+themeImages[topic]+'" alt=""></div></section><section class="theme-profile-content"><div class="theme-profile-text"><h2>'+esc(l.history)+'</h2><p>'+esc(e.history)+'</p><h2>'+esc(l.current)+'</h2><p>'+esc(e.current)+'</p><h2>'+esc(l.areas)+'</h2><ul>'+e.areas.map(v=>'<li>'+esc(v)+'</li>').join('')+'</ul><h2>'+esc(l.infrastructure)+'</h2><p>'+esc(e.infrastructure)+'</p></div><aside class="theme-profile-sources"><h2>'+esc(l.sources)+'</h2><ul>'+e.links.map(v=>'<li><a href="'+esc(v.url)+'">'+esc(v.label)+'</a></li>').join('')+'</ul><h2>'+esc(l.other)+'</h2><ul>'+Object.keys(themeImages).filter(k=>k!==topic).map(k=>'<li><a href="'+route(k)+'">'+esc(data[k].title)+'</a></li>').join('')+'</ul></aside></section></main>';
}
async function start(){const q=new URLSearchParams(location.search),lang=['en','ro','hu'].includes(q.get('lang'))?q.get('lang'):'en',page=['home','archive','speaker','theme'].includes(q.get('page'))?q.get('page'):'home'; const get=async n=>{const r=await fetch(n);if(!r.ok)throw Error(n);return r.json()};const [t,a,s,c,pc]=await Promise.all(['translations.json','archive.json','speakers.json','conference.json','profile-chrome.json'].map(get));document.documentElement.lang=lang;window.conference={...c,date:c.date[lang]};let d=page==='archive'?a[lang]:t[lang],main='<main class="'+d.mainClass+'">'+Object.values(d.sections).join('')+'</main>',chrome=d.chrome;if(page==='speaker'){const id=q.get('id'),entry=Object.hasOwn(s,id)?s[id][lang]:null;if(!entry){location.replace('index.html?lang='+lang);return}chrome=pc[lang].map(x=>x.replaceAll('__SPEAKER__',encodeURIComponent(id)));main=entry.main;document.title=entry.title}else if(page==='theme'){const topic=Object.hasOwn(themeImages,q.get('topic'))?q.get('topic'):'molecular';const data=(await get('themes.json'))[lang];main=themePage(data,lang,topic);document.title=data[topic].title+' | BioTA 2027';chrome=d.chrome.map(x=>x.replace(/href="#([^"]+)"/g,'href="index.html?lang='+lang+'&amp;page=home#$1"').replace(/href="index.html\?lang=(en|ro|hu)&amp;page=home"/g,'href="index.html?lang=$1&amp;page=theme&amp;topic='+topic+'"'));}else document.title=d.title;document.body.innerHTML=chrome[0]+chrome[1]+main+chrome[2]+(page==='archive'?d.dialog:'');const institutionLogos=document.createElement('div');institutionLogos.className='header-institution-logos';institutionLogos.innerHTML='<a href="https://www.ubbcluj.ro/" aria-label="Babeș-Bolyai University"><img src="images/ubb-header-original.webp" alt="Babeș-Bolyai University" width="960" height="487"></a><a href="https://biogeo.ubbcluj.ro/" aria-label="Faculty of Biology and Geology"><img src="images/fbg-header-original.webp" alt="Faculty of Biology and Geology" width="2048" height="701"></a><a href="https://centru3b.centre.ubbcluj.ro/" aria-label="Centre for Systems Biology, Biodiversity and Bioresources"><img src="images/3b-header-original.webp" alt="Centre 3B" width="738" height="198"></a>';const languageSwitch=document.querySelector('header .lang-switch');document.querySelector('header').children[1].append(institutionLogos);document.querySelector('.menu-tree').append(languageSwitch);if(page==='home'||page==='archive')routines[lang+'-'+page]();setupMenu();if(page==='archive'){const script=document.createElement('script');script.src='archive-reader.js';document.body.append(script)}startWinterSnow(lang);if(location.hash)requestAnimationFrame(()=>document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView());}start().catch(e=>{document.body.textContent='Website could not load: '+e.message;console.error(e)});

// Seasonal snow: decorative only, with an independent opt-out.
function startWinterSnow(lang) {
  const today = new Date();
  const winter = today.getMonth() === 11 || (today.getMonth() === 0 && today.getDate() <= 7);
  // The static hat is seasonal but independent of the snowfall preference.
  document.querySelector('#year')?.classList.toggle('festive-year', winter);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  if (!winter || reduce.matches) return;
  const labels = {
    en: ['Turn snowfall off', 'Turn snowfall on'],
    ro: ['Oprește ninsoarea', 'Pornește ninsoarea'],
    hu: ['Hóesés kikapcsolása', 'Hóesés bekapcsolása']
  }[lang];
  let disabled = false;
  try { disabled = localStorage.getItem('biota-snow-off') === '1'; } catch {}
  const layer = document.createElement('div');
  layer.className = 'winter-snow';
  layer.setAttribute('aria-hidden', 'true');
  document.body.append(layer);
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'winter-snow-toggle';
  document.body.append(toggle);
  const mobile = matchMedia('(max-width: 700px)');
  const random = (lo, hi) => lo + Math.random() * (hi-lo);
  function populate() {
    layer.replaceChildren();
    if (disabled || reduce.matches) return;
    const count = mobile.matches ? 19 : 38;
    for (let i=0; i<count; i++) {
      const flake = document.createElement('span');
      flake.textContent = ['❄','❅','❆'][i%3];
      flake.style.setProperty('--flake-x', random(0,100)+'%');
      flake.style.setProperty('--flake-size', random(15,24)+'px');
      flake.style.setProperty('--flake-opacity', random(.36,.66));
      flake.style.setProperty('--flake-duration', random(20,34)+'s');
      flake.style.setProperty('--flake-delay', -random(0,34)+'s');
      flake.style.setProperty('--flake-drift', random(-35,35)+'px');
      layer.append(flake);
    }
  }
  function update() {
    toggle.textContent = disabled ? '❄ '+labels[1] : '❄ '+labels[0];
    toggle.setAttribute('aria-pressed', String(!disabled));
    toggle.hidden = reduce.matches;
    populate();
  }
  toggle.addEventListener('click', () => {
    disabled = !disabled;
    try { localStorage.setItem('biota-snow-off', disabled ? '1' : '0'); } catch {}
    update();
  });
  mobile.addEventListener('change', populate);
  reduce.addEventListener('change', update);
  update();
}
