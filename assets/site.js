(()=>{
  'use strict';
  const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];
  const pageLang=(document.documentElement.lang||'fr').toLowerCase();
  const language=pageLang.startsWith('ar')?'ar':pageLang.startsWith('en')?'en':'fr';
  const isEnglish=language==='en', isArabic=language==='ar';
  const localPrefix='';
  const preferredLanguage=localStorage.getItem('yaakoubpro_preferred_language');
  const neutralFrenchEntry=language==='fr'&&(/^\/(?:index\.html)?$/.test(location.pathname))&&!location.hash;
  if(neutralFrenchEntry&&preferredLanguage&&preferredLanguage!=='fr'&&['en','ar'].includes(preferredLanguage)&&sessionStorage.getItem('yaakoubpro_preference_redirect')!=='done'){
    sessionStorage.setItem('yaakoubpro_preference_redirect','done');
    location.replace(`/${preferredLanguage}/`);
    return;
  }
  if(language!== 'fr')sessionStorage.removeItem('yaakoubpro_preference_redirect');
  const header=$('.site-header'), megaBtn=$('#megaTrigger'), mega=$('#megaMenu');
  const mobileBtn=$('#mobileToggle'), mobile=$('#mobilePanel'), mobileServicesBtn=$('#mobileServicesTrigger'), mobileServices=$('#mobileServices');
  const icon=(path)=>`<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="${path}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const serviceItems=[
    ['creation-landing-page.html',isArabic?'صفحة هبوط':'Landing page',isArabic?'صفحة مركزة لعرض خدمتك وتحويل الزوار.':isEnglish?'A focused page built to convert.':'Une page ciblée pour présenter et convertir.','M3 4h18v16H3zM3 9h18M9 9v11'],
    ['creation-site-vitrine.html',isArabic?'موقع تعريفي':isEnglish?'Business website':'Site vitrine',isArabic?'واجهة واضحة وموثوقة لنشاطك.':isEnglish?'A credible, clear presence for your business.':'Une présence crédible et claire pour votre activité.','M3 4h18v16H3zM7 9h10M7 13h6M7 17h4'],
    ['creation-site-ecommerce.html','E-commerce',isArabic?'تجربة بيع مناسبة لمنتجاتك.':isEnglish?'A sales journey tailored to your products.':'Un parcours de vente adapté à vos produits.','M3 4h2l2.2 10.2a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 2-1.6L21 7H6M9 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm9 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z'],
    ['creation-site-web.html',isArabic?'تطوير مخصص':isEnglish?'Custom development':'Développement sur mesure',isArabic?'حل مبني حسب احتياج مشروعك.':isEnglish?'A solution shaped around your exact needs.':'Une solution construite selon votre besoin.','m8 9-4 3 4 3m8-6 4 3-4 3m-3-9-2 12']
  ];
  if(mega) mega.innerHTML=serviceItems.map(([href,title,copy,path],i)=>`<a class="mega-item${i===3?' mega-feature':''}" href="${localPrefix}${href}"><i class="mega-icon">${icon(path)}</i><span><strong>${title}</strong><small>${copy}</small></span></a>`).join('');
  if(mobileServices) mobileServices.innerHTML=`<div class="mobile-service-list">${serviceItems.map(([href,title,,path])=>`<a href="${localPrefix}${href}"><i>${icon(path)}</i><span>${title}</span></a>`).join('')}</div>`;
  const ui={fr:{services:'Services',close:'Fermer le menu',changeLanguage:'Changer de langue',light:'Activer le thème clair',dark:'Activer le thème sombre',essential:'Essentiel',balanced:'Équilibré',advanced:'Avancé',complete:'Complet',none:'• Aucune option pour le moment'},en:{services:'Services',close:'Close menu',changeLanguage:'Change language',light:'Enable light theme',dark:'Enable dark theme',essential:'Essential',balanced:'Balanced',advanced:'Advanced',complete:'Complete',none:'• No options selected yet'},ar:{services:'الخدمات',close:'إغلاق القائمة',changeLanguage:'تغيير اللغة',light:'تفعيل المظهر الفاتح',dark:'تفعيل المظهر الداكن',essential:'أساسي',balanced:'متوازن',advanced:'متقدم',complete:'متكامل',none:'• لم يتم اختيار أي خيار بعد'}}[language];
  if(megaBtn) megaBtn.innerHTML=`${ui.services} <svg class="chevron" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m7 9 5 5 5-5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`;
  if(mobileServicesBtn) mobileServicesBtn.innerHTML=`${ui.services} <svg class="chevron" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m7 9 5 5 5-5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`;
  if(mobileBtn) mobileBtn.innerHTML=icon('M4 7h16M4 12h16M4 17h16');
  if(mobile&&!$('#mobileClose',mobile)){const close=document.createElement('button');close.type='button';close.className='mobile-close';close.id='mobileClose';close.setAttribute('aria-label',ui.close);close.innerHTML=icon('M6 6l12 12M18 6 6 18');mobile.prepend(close)}
  const socialLabels=isArabic?{whatsapp:'واتساب YaakoubPro',instagram:'Instagram YaakoubPro',youtube:'YouTube YaakoubPro'}:{whatsapp:'WhatsApp YaakoubPro',instagram:'Instagram YaakoubPro',youtube:'YouTube YaakoubPro'};
  const socialMarkup=`<a href="https://wa.me/212614501203" target="_blank" rel="noopener noreferrer" aria-label="${socialLabels.whatsapp}"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.5L3 20.5l1.3-4.7A8.5 8.5 0 1 1 20.5 11.7Z" stroke="currentColor" stroke-width="1.8"/><path d="M8.2 7.8c.3-.6.6-.6.9-.6h.4c.1 0 .3 0 .4.3l.9 2.1c.1.2 0 .4-.1.6l-.7.8c-.2.2-.1.4 0 .6.5.9 1.2 1.7 2.1 2.2.3.2.5.2.7 0l.9-1.1c.2-.2.4-.2.6-.1l2 .9c.3.1.4.2.4.4 0 .2-.1 1.2-.6 1.7-.5.6-1.3.9-2.1.8-1-.1-2.4-.5-4.1-2-2.1-1.8-3.3-4.1-3.4-5.2 0-.5.1-1 .3-1.4Z" fill="currentColor"/></svg></a><a href="https://www.instagram.com/sitedoctor404/" target="_blank" rel="noopener noreferrer" aria-label="${socialLabels.instagram}"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="4.5" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.8"/><circle cx="17.5" cy="6.7" r="1" fill="currentColor"/></svg></a><a href="https://www.youtube.com/@SiteDoctor404" target="_blank" rel="noopener noreferrer" aria-label="${socialLabels.youtube}"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M21 12s0-4-1-5-4.2-1-8-1-7 0-8 1-1 5-1 5 0 4 1 5 4.2 1 8 1 7 0 8-1 1-5 1-5Z" stroke="currentColor" stroke-width="1.8"/><path d="m10 9 5 3-5 3V9Z" fill="currentColor"/></svg></a>`;
  $$('.footer-about').forEach(about=>{let socials=$('.socials',about);if(!socials){socials=document.createElement('div');socials.className='socials';about.append(socials)}socials.innerHTML=socialMarkup});
  const franceFlag='<svg class="flag-icon" viewBox="0 0 18 13" aria-hidden="true"><path fill="#1d3f9c" d="M0 0h6v13H0z"/><path fill="#fff" d="M6 0h6v13H6z"/><path fill="#e43d4d" d="M12 0h6v13h-6z"/></svg>';
  const usaFlag='<svg class="flag-icon" viewBox="0 0 18 13" aria-hidden="true"><path fill="#fff" d="M0 0h18v13H0z"/><path fill="#c43f4c" d="M0 0h18v1H0zm0 2h18v1H0zm0 2h18v1H0zm0 2h18v1H0zm0 2h18v1H0zm0 2h18v1H0z"/><path fill="#274682" d="M0 0h8v7H0z"/></svg>';
  const moroccoFlag='<svg class="flag-icon" viewBox="0 0 18 13" aria-hidden="true"><path fill="#c93b42" d="M0 0h18v13H0z"/><path fill="none" stroke="#14834b" stroke-width=".9" d="m9 2.3.95 2.92h3.07l-2.48 1.8.95 2.9L9 8.12 6.5 9.92l.95-2.9-2.48-1.8h3.07L9 2.3Z"/></svg>';
  const languages={fr:{code:'FR',flag:franceFlag,label:'Français'},en:{code:'EN',flag:usaFlag,label:'English'},ar:{code:'AR',flag:moroccoFlag,label:'العربية'}};
  const languageUrl=(to)=>{let path=location.pathname.replace(/^\/(en|ar)\/?/,'/');if(path==='/index.html')path='/';if(to!=='fr')path=path==='/'?`/${to}/`:`/${to}/${path.replace(/^\//,'')}`;return `${location.origin}${path}${location.search}${location.hash}`};
  function saveLanguagePosition(to){const candidates=$$('main section[id]'),y=scrollY+innerHeight*.38;let section=candidates.find(s=>y>=s.offsetTop&&y<s.offsetTop+s.offsetHeight)||candidates[candidates.length-1];const payload={to,section:section?.id||'',ratio:section?Math.max(0,Math.min(1,(scrollY-section.offsetTop)/Math.max(1,section.offsetHeight-innerHeight))):0,documentRatio:scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)};sessionStorage.setItem('yaakoubpro_language_restore',JSON.stringify(payload))}
  function switchLanguage(event){event.preventDefault();const to=event.currentTarget.dataset.languageSwitch;localStorage.setItem('yaakoubpro_preferred_language',to);saveLanguagePosition(to);location.assign(languageUrl(to))}
  const languageControl=document.createElement('details');languageControl.className='language-switcher';languageControl.innerHTML=`<summary aria-label="${ui.changeLanguage}">${languages[language].flag}<span>${languages[language].code}</span></summary><div class="language-menu">${Object.entries(languages).filter(([id])=>id!==language).map(([id,item])=>`<a href="${languageUrl(id)}" data-language-switch="${id}">${item.flag}<span>${item.code}</span></a>`).join('')}</div>`;
  $('.nav-actions')?.prepend(languageControl);
  const mobileLanguage=document.createElement('div');mobileLanguage.className='mobile-language-links';mobileLanguage.innerHTML=Object.entries(languages).filter(([id])=>id!==language).map(([id,item])=>`<a class="mobile-language-link" href="${languageUrl(id)}" data-language-switch="${id}">${item.flag}<span>${item.code} — ${item.label}</span></a>`).join('');mobile?.append(mobileLanguage);
  $$('[data-language-switch]').forEach(link=>link.addEventListener('click',switchLanguage));
  function restoreLanguagePosition(){let payload;try{payload=JSON.parse(sessionStorage.getItem('yaakoubpro_language_restore')||'null')}catch(e){}if(!payload||payload.to!==language)return;sessionStorage.removeItem('yaakoubpro_language_restore');history.scrollRestoration='manual';const restore=()=>{const section=payload.section&&document.getElementById(payload.section);const headerHeight=header?.offsetHeight||76;const y=section?section.offsetTop+payload.ratio*Math.max(0,section.offsetHeight-innerHeight):payload.documentRatio*Math.max(0,document.documentElement.scrollHeight-innerHeight);scrollTo({top:Math.max(0,y-headerHeight),behavior:'auto'})};requestAnimationFrame(()=>requestAnimationFrame(restore));addEventListener('load',()=>requestAnimationFrame(restore),{once:true})}
  restoreLanguagePosition();
  if(megaBtn){megaBtn.setAttribute('aria-controls','megaMenu');megaBtn.setAttribute('aria-haspopup','true')}
  if(mobileBtn){mobileBtn.setAttribute('aria-controls','mobilePanel');mobileBtn.setAttribute('aria-expanded','false')}
  if(mobileServicesBtn){mobileServicesBtn.setAttribute('aria-controls','mobileServices');mobileServicesBtn.setAttribute('aria-expanded','false')}
  const setHeader=()=>header?.classList.toggle('scrolled',scrollY>12);
  addEventListener('scroll',setHeader,{passive:true}); setHeader();

  function closeMega(){if(!mega||!megaBtn)return;mega.classList.remove('open');megaBtn.setAttribute('aria-expanded','false')}
  megaBtn?.addEventListener('click',e=>{e.stopPropagation();const open=mega.classList.toggle('open');megaBtn.setAttribute('aria-expanded',String(open))});
  let megaTimer;
  const canHover=matchMedia('(hover:hover) and (pointer:fine)').matches;
  if(canHover){
    megaBtn?.addEventListener('mouseenter',()=>{clearTimeout(megaTimer);mega.classList.add('open');megaBtn.setAttribute('aria-expanded','true')});
    megaBtn?.addEventListener('mouseleave',()=>{megaTimer=setTimeout(closeMega,120)});
    mega?.addEventListener('mouseenter',()=>clearTimeout(megaTimer));
    mega?.addEventListener('mouseleave',()=>{megaTimer=setTimeout(closeMega,120)});
  }
  document.addEventListener('click',e=>{if(!mega?.contains(e.target)&&e.target!==megaBtn)closeMega()});
  mega?.addEventListener('keydown',e=>{if(e.key==='Escape'){closeMega();megaBtn.focus()}});

  function setMobile(open){mobile?.classList.toggle('open',open);mobile?.setAttribute('aria-hidden',String(!open));mobileBtn?.setAttribute('aria-expanded',String(open));header?.classList.toggle('menu-active',open);document.body.classList.toggle('menu-open',open)}
  mobileBtn?.addEventListener('click',()=>setMobile(!mobile.classList.contains('open')));
  $('#mobileClose',mobile)?.addEventListener('click',()=>setMobile(false));
  mobileServicesBtn?.addEventListener('click',()=>{const open=mobileServices.classList.toggle('open');mobileServicesBtn.setAttribute('aria-expanded',String(open))});
  $$('#mobilePanel a').forEach(a=>a.addEventListener('click',()=>setMobile(false)));
  addEventListener('keydown',e=>{if(e.key==='Escape'){closeMega();setMobile(false)}});

  const root=document.documentElement, themeBtn=$('#themeToggle');
  const saved=localStorage.getItem('yaakoubpro_theme');
  root.dataset.theme=saved==='dark'?'dark':'light';
  const themeIcon='<svg class="theme-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><g class="sun-rays" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 2.5v2M12 19.5v2M4.58 4.58 6 6M18 18l1.42 1.42M2.5 12h2M19.5 12h2M4.58 19.42 6 18M18 6l1.42-1.42"/></g><circle cx="12" cy="12" r="3.65" class="sun-rays" stroke="currentColor" stroke-width="1.8"/><path class="moon-shape" d="M20 15.1A8.3 8.3 0 0 1 8.9 4 8.35 8.35 0 1 0 20 15.1Z" fill="currentColor"/></svg>';
  function themeLabel(){if(themeBtn){themeBtn.setAttribute('aria-label',root.dataset.theme==='dark'?ui.light:ui.dark);themeBtn.innerHTML=themeIcon}}
  themeLabel();
  themeBtn?.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';localStorage.setItem('yaakoubpro_theme',root.dataset.theme);themeLabel()});

  if(canHover&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
    $$('.btn-primary').forEach(button=>{
      button.addEventListener('pointermove',event=>{const rect=button.getBoundingClientRect();button.style.setProperty('--mag-x',`${((event.clientX-rect.left)/rect.width-.5)*4}px`);button.style.setProperty('--mag-y',`${((event.clientY-rect.top)/rect.height-.5)*3}px`)});
      button.addEventListener('pointerleave',()=>{button.style.removeProperty('--mag-x');button.style.removeProperty('--mag-y')});
    });
  }

  if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
    const animateTargets=$$('.reveal,[data-animate]');
    animateTargets.forEach((el,index)=>{if(!el.dataset.animate){el.dataset.animate=el.matches('.service-card,.benefit,.feature,.process-step,.project-card')?'card':'text'}if(el.dataset.animate==='card')el.style.setProperty('--reveal-delay',`${Math.min(index%5,3)*60}ms`)});
    const io=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('in-view');io.unobserve(entry.target)}}),{threshold:.12,rootMargin:'0px 0px -38px'});
    animateTargets.forEach(el=>io.observe(el));
  }else $$('.reveal,[data-animate]').forEach(el=>el.classList.add('in-view'));
  requestAnimationFrame(()=>document.body.classList.add('motion-ready'));

  const starterPrice=$('#starterPrice'), starterLink=$('#starterLink');
  const services={landing:{price:isArabic?'ابتداءً من 350 MAD':isEnglish?'from 350 MAD':'à partir de 350 MAD',href:'creation-landing-page.html'},vitrine:{price:isArabic?'ابتداءً من 1200 MAD':isEnglish?'from 1200 MAD':'à partir de 1200 MAD',href:'creation-site-vitrine.html'},ecommerce:{price:isArabic?'ابتداءً من 1200 MAD':isEnglish?'from 1200 MAD':'à partir de 1200 MAD',href:'creation-site-ecommerce.html'},custom:{price:isArabic?'عرض مخصص':isEnglish?'custom quote':'sur devis',href:'creation-site-web.html'}};
  function updateStarter(value){const item=services[value];if(!item||!starterPrice||!starterLink)return;starterPrice.textContent=item.price;starterLink.href=item.href;$$('.service-choice').forEach(choice=>{const selected=choice.dataset.service===value;choice.classList.toggle('is-selected',selected);choice.setAttribute('aria-checked',String(selected))})}
  $$('.service-choice').forEach(choice=>{choice.addEventListener('click',()=>updateStarter(choice.dataset.service));choice.addEventListener('keydown',event=>{if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(event.key))return;event.preventDefault();const choices=$$('.service-choice'),index=choices.indexOf(choice),next=choices[(index+(event.key==='ArrowLeft'||event.key==='ArrowUp'?-1:1)+choices.length)%choices.length];next.focus();updateStarter(next.dataset.service)})});

  const benefitPaths=['M4 19h16M6 17V7l6-3 6 3v10M9 10h6M9 14h6','M5 12h14M12 5v14M5 19h14','M5 6h14v12H5zM8 9h8M8 13h5','M5 12.5 9.5 17 19 7'];
  $$('.benefit').forEach((benefit,index)=>{if(!$('.benefit-icon',benefit)){const visual=document.createElement('span');visual.className='benefit-icon';visual.innerHTML=icon(benefitPaths[index%benefitPaths.length]);$('.benefit-num',benefit)?.insertAdjacentElement('afterend',visual)}});
  // Native mobile carousels: keep the original four cards in the DOM and let CSS handle touch scrolling.
  // This avoids duplicated nodes + an always-running transform animation, which was expensive on phones.

  $$('.faq-item').forEach(item=>{const q=$('.faq-q',item);q?.addEventListener('click',()=>{const open=item.classList.toggle('open');q.setAttribute('aria-expanded',String(open))})});

  $$('.project-carousel').forEach(section=>{
    const track=$('.project-track',section),prev=$('[data-prev]',section),next=$('[data-next]',section);
    if(!track||!prev||!next)return;
    const step=()=>Math.min(track.clientWidth*.82,580);
    const update=()=>{const max=track.scrollWidth-track.clientWidth-3;prev.disabled=track.scrollLeft<=3;next.disabled=track.scrollLeft>=max};
    prev.addEventListener('click',()=>track.scrollBy({left:-step(),behavior:'smooth'}));next.addEventListener('click',()=>track.scrollBy({left:step(),behavior:'smooth'}));
    track.addEventListener('scroll',update,{passive:true});addEventListener('resize',update);update();
  });

  const builder=$('[data-builder]');
  if(builder){
    const base=Number(builder.dataset.base||0),service=builder.dataset.service||(isArabic?'خدمة ويب':isEnglish?'Web service':'Service web');
    const checks=$$('input[type="checkbox"]',builder),totalEl=$('[data-total]',builder),countEl=$('[data-count]',builder),bar=$('[data-quality-bar]',builder),quality=$('[data-quality]',builder),send=$('[data-send]',builder);
    const money=n=>{const value=Math.round(n);return value===1200?'1200':new Intl.NumberFormat('fr-MA').format(value)};
    function state(){const selected=checks.filter(c=>c.checked),extras=selected.reduce((sum,c)=>sum+Number(c.dataset.price||0),0),all=selected.length===checks.length&&checks.length>0;return{selected,total:base+extras,all}}
    function update(){const s=state(),ratio=checks.length?s.selected.length/checks.length:0;totalEl.textContent=money(s.total);countEl.textContent=`${s.selected.length} / ${checks.length}`;bar.style.width=`${Math.round(40+ratio*60)}%`;quality.textContent=ratio<.25?ui.essential:ratio<.6?ui.balanced:ratio<1?ui.advanced:ui.complete}
    checks.forEach(c=>c.addEventListener('change',update));update();
    send?.addEventListener('click',()=>{const s=state(),features=s.selected.map(c=>`• ${c.dataset.name} (+${money(Number(c.dataset.price||0))} MAD)`).join('\n')||ui.none;const msg=isArabic?`🚀 *طلب جديد — YaakoubPro*\n\n🛠️ *الخدمة:* ${service}\n📌 *السعر الأساسي:* ${money(base)} MAD\n✨ *الخيارات:*\n${features}\n\n💰 *التقدير الحالي:* ${money(s.total)} MAD\n\n📝 أود مناقشة نطاق مشروعي النهائي.`:isEnglish?`🚀 *New request — YaakoubPro*\n\n🛠️ *Service:* ${service}\n📌 *Base:* ${money(base)} MAD\n✨ *Options:*\n${features}\n\n💰 *Current estimate:* ${money(s.total)} MAD\n\n📝 I would like to discuss the final scope of my project.`:`🚀 *Nouvelle demande — YaakoubPro*\n\n🛠️ *Service :* ${service}\n📌 *Base :* ${money(base)} MAD\n✨ *Options :*\n${features}\n\n💰 *Estimation actuelle :* ${money(s.total)} MAD\n\n📝 Je souhaite discuter du périmètre final de mon projet.`;open(`https://wa.me/212614501203?text=${encodeURIComponent(msg)}`,'_blank','noopener')});
  }

  const contact=$('#contactForm');
  contact?.addEventListener('submit',e=>{e.preventDefault();const data=new FormData(contact),name=String(data.get('name')||'').trim(),phone=String(data.get('phone')||'').trim(),type=String(data.get('type')||''),message=String(data.get('message')||'').trim();if(!name||!phone||!message)return;const text=isArabic?`👋 *تواصل جديد — YaakoubPro*\n\n👤 *الاسم:* ${name}\n📞 *الهاتف:* ${phone}\n🛠️ *المشروع:* ${type}\n\n📝 *الرسالة:*\n${message}`:isEnglish?`👋 *New contact — YaakoubPro*\n\n👤 *Name:* ${name}\n📞 *Phone:* ${phone}\n🛠️ *Project:* ${type}\n\n📝 *Message:*\n${message}`:`👋 *Nouveau contact — YaakoubPro*\n\n👤 *Nom :* ${name}\n📞 *Téléphone :* ${phone}\n🛠️ *Projet :* ${type}\n\n📝 *Message :*\n${message}`;open(`https://wa.me/212614501203?text=${encodeURIComponent(text)}`,'_blank','noopener')});

  // Keep paired desktop visuals exactly as tall as their benefit-card grid.
  const pairedWhyLayouts=$$('.why-layout');
  if(pairedWhyLayouts.length){
    const syncPairedWhyHeights=()=>{
      const desktop=matchMedia('(min-width:721px)').matches;
      pairedWhyLayouts.forEach(layout=>{
        const grid=$('.benefit-grid',layout);
        if(!grid)return;
        if(!desktop){layout.style.removeProperty('--paired-benefit-height');return;}
        const height=Math.ceil(grid.getBoundingClientRect().height);
        if(height>0)layout.style.setProperty('--paired-benefit-height',`${height}px`);
      });
    };
    const ro='ResizeObserver' in window?new ResizeObserver(syncPairedWhyHeights):null;
    pairedWhyLayouts.forEach(layout=>{const grid=$('.benefit-grid',layout);if(grid&&ro)ro.observe(grid)});
    addEventListener('resize',syncPairedWhyHeights,{passive:true});
    addEventListener('load',syncPairedWhyHeights,{once:true});
    document.fonts?.ready.then(syncPairedWhyHeights);
    requestAnimationFrame(syncPairedWhyHeights);
  }

  const year=$('[data-year]');if(year)year.textContent=new Date().getFullYear();
})();

// Homepage stats: final values stay in HTML for crawlability and SEO.
// The animation only changes the rendered number after load, then restores the final value.
(()=>{
  const counters=[...document.querySelectorAll('.stat-number[data-count-to]')];
  if(!counters.length) return;

  const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const animateCounter=(el)=>{
    if(el.dataset.counted==='true') return;
    el.dataset.counted='true';

    const target=Number(el.dataset.countTo);
    if(!Number.isFinite(target)) return;

    if(reduceMotion){
      el.textContent=String(target);
      return;
    }

    const duration=850;
    const start=performance.now();
    el.textContent='0';

    const tick=(now)=>{
      const progress=Math.min((now-start)/duration,1);
      const eased=1-Math.pow(1-progress,3);
      el.textContent=String(Math.round(target*eased));
      if(progress<1) requestAnimationFrame(tick);
      else el.textContent=String(target);
    };

    requestAnimationFrame(tick);
  };

  if('IntersectionObserver' in window){
    const observer=new IntersectionObserver((entries)=>{
      entries.forEach((entry)=>{
        if(entry.isIntersecting){
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },{threshold:.55});
    counters.forEach(el=>observer.observe(el));
  }else{
    counters.forEach(animateCounter);
  }
})();
