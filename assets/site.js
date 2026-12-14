/* N’MEDOV shared site script: mega menu, buttons, reveal, tilt, sales modal */
{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* mega dropdown built from the sitemap */
const M={
holding:{c:[{h:'Holding haqida',b:1,l:[['Guruhdagi 6 kompaniya','holding.html#kompaniyalar'],['Tuzilma va boshqaruv','tuzilma.html'],['Tarix va ko‘rsatkichlar','holding.html#tarix'],['Missiya va qarash','holding.html#missiya'],['Rahbariyat','holding.html#rahbariyat'],['Yangiliklar','index.html#news']]},
  {h:'Kompaniyalar',l:[['Glory Food','glory-food.html'],['Chococream','chococream.html'],['Ardent Foods','ardent-foods.html'],['Finland Butter','finland-butter.html'],['Crafers','crafers.html','Rasmiy sayt'],['N’Medical','nmedical.html','Rasmiy sayt']]},
  {h:'Hamkorlar uchun',l:[['Savdo tarmoqlari va distribyutorlar','#sales'],['Importyorlar','#sales','EN katalog · sertifikatlar · eksport'],['Yetkazib beruvchilar','#sales'],['Korporativ tuzilma','korporativ-tuzilma.html'],['Sertifikatlar','sertifikatlar.html'],['Hamkorlik arizasi','#sales']]}]},
ishlab:{c:[{h:'Ishlab chiqarish',b:1,l:[['Kompaniyalarimiz','ishlab-chiqarish.html#kompaniyalar'],['Uskunalar va liniyalar','ishlab-chiqarish.html#uskunalar'],['Sifat nazorati','ishlab-chiqarish.html#sifat'],['Maydon sertifikatlari','sertifikatlar.html#reyestr']]},
  {h:'Raqamlarda',l:[['85 000 m² maydon','ishlab-chiqarish.html#raqamlar'],['40+ avtomatlashtirilgan liniya','ishlab-chiqarish.html#raqamlar'],['5 davlatdan uskunalar','ishlab-chiqarish.html#uskunalar']]},
  {h:'Tezkor havolalar',l:[['Sotuv va eksport','#sales'],['Ekskursiyaga yozilish','ishlab-chiqarish.html#ekskursiya'],['Sifat bo‘limi','ishlab-chiqarish.html#sifat']]}]},
mahsulot:{c:[{h:'Mahsulotlar',b:1,l:[['Katalog','katalog.html'],['Brendlar','katalog.html#brendlar'],['Yangi mahsulotlar','katalog.html#yangi'],['Mahsulotlar ro‘yxati','mahsulotlar.html?t=qandolat']]},
  {h:'Toifalar',l:[['Qandolat mahsulotlari','mahsulotlar.html?t=qandolat'],['Un mahsulotlari','mahsulotlar.html?t=un'],['Yog‘-moy mahsulotlari','mahsulotlar.html?t=yog']]},
  {h:'Ko‘proq',l:[['Qidiruv','katalog.html#qidiruv','Nomi yoki artikuli bo‘yicha'],['PDF katalogni yuklab olish','katalog.html#qidiruv'],['Sotuv bilan bog‘lanish','#sales'],['Retseptlar','#',null,1]]}]},
sertifikat:{c:[{h:'Sertifikatlar',b:1,l:[['Amaldagi hujjatlar reyestri','sertifikatlar.html#reyestr'],['Sertifikat ma’lumotlari','sertifikatlar.html#hujjat'],['Asosiy standartlar','sertifikatlar.html']]},
  {h:'Hujjat bo‘yicha',l:[['Raqam va beruvchi tashkilot','sertifikatlar.html#reyestr'],['Amal qilish sohasi va muddati','sertifikatlar.html#hujjat']]},
  {h:'Ko‘proq',l:[['Tarjima so‘rovi','sertifikatlar.html#tarjima','EN versiyasidagi nusxa'],['Sifat nazorati','ishlab-chiqarish.html#sifat']]}]},
karyera:{c:[{h:'Karyera',b:1,l:[['Ochiq vakansiyalar','karyera.html#vakansiyalar'],['Nega aynan biz?','karyera.html#afzalliklar'],['Tanlov bosqichlari','karyera.html#bosqichlar']]},
  {h:'Nomzodlar uchun',l:[['Rezyume yuborish','karyera.html#rezyume','Aloqa ma’lumotlari va rezyume'],['Vakansiyalar ro‘yxati','karyera.html#vakansiyalar','Kompaniya · shahar · yo‘nalish']]},
  {h:'Ko‘proq',l:[['Jamoa hayoti','karyera.html#afzalliklar'],['HR bo‘limi','#contact']]}]},
kontakt:{c:[{h:'Kontaktlar',b:1,l:[['Sotuv bo‘limi','#sales'],['Eksport bo‘limi','#sales'],['Xaridlar bo‘limi','#contact'],['HR bo‘limi','karyera.html#rezyume'],['Sifat bo‘limi','ishlab-chiqarish.html#sifat']]},
  {h:'Boshqa murojaatlar',l:[['PR va umumiy savollar','#contact'],['Tibbiy murojaatlar','nmedical.html','N’Medical sahifasi orqali'],['Holding rekvizitlari','#contact']]},
  {h:'Ijtimoiy tarmoqlar',l:[['Instagram','https://www.instagram.com/nmedovuz/'],['Facebook','https://www.facebook.com/nmedovuz/'],['YouTube','https://www.youtube.com/channel/UChKSnDLYIRSKgNK4mKlQKQg'],['LinkedIn','https://uz.linkedin.com/company/n-medov']]}]}
};
const hrefAttr=h=>h==='#sales'?'href="#contact" data-sales':`href="${h}"`;
const li=([n,h,sm,soon],i)=>`<li style="--d:${.04+i*.035}s"><a ${hrefAttr(h)}${soon?' class="soon" tabindex="-1"':''}>${esc(n)}${sm?`<small>${esc(sm)}</small>`:''}</a></li>`;
const panel=k=>M[k].c.map(c=>`<div class="mcol ${c.b?'big':'small'}"><h6>${esc(c.h)}</h6><ul>${c.l.map(li).join('')}</ul></div>`).join('')+`<div class="foot"><a href="#contact" data-sales>Biz bilan bog‘lanish →</a><a href="tel:+998712280088">+998 71 228 00 88</a></div>`;
const mega=$('#mega'),mIn=$('#megaIn'),scrim=$('#scrim');
let cur=null,tmr=null;
const openM=k=>{clearTimeout(tmr);if(cur===k)return;const was=!!cur;cur=k;
  $$('#menu li').forEach(l=>l.classList.toggle('cur',l.dataset.m===k));
  if(was){mega.classList.remove('open');void mega.offsetWidth}
  mIn.innerHTML=panel(k);mega.style.height=mIn.offsetHeight+'px';mega.classList.add('open');mega.setAttribute('aria-hidden','false');scrim.classList.add('on')};
const closeM=()=>{cur=null;mega.classList.remove('open');mega.style.height='0px';mega.setAttribute('aria-hidden','true');scrim.classList.remove('on');$$('#menu li').forEach(l=>l.classList.remove('cur'))};
const later=()=>{clearTimeout(tmr);tmr=setTimeout(closeM,180)};
const desk=()=>matchMedia('(min-width:1181px)').matches;
$$('#menu li[data-m]').forEach(l=>{
  const k=l.dataset.m,a=l.querySelector('a');
  a.insertAdjacentHTML('beforeend','<i class="chev" aria-hidden="true"></i>');
  a.setAttribute('aria-haspopup','true');
  l.insertAdjacentHTML('beforeend',`<div class="sub">${M[k].c.map(c=>`<h6>${esc(c.h)}</h6>`+c.l.filter(x=>!x[3]).map(([n,h])=>`<a ${hrefAttr(h)}>${esc(n)}</a>`).join('')).join('')}</div>`);
  l.addEventListener('mouseenter',()=>{if(desk())openM(k)});
  l.addEventListener('mouseleave',()=>{if(desk())later()});
  a.addEventListener('focus',()=>{if(desk())openM(k)});
  a.addEventListener('click',e=>{if(!desk()){e.preventDefault();e.stopPropagation();l.classList.toggle('x')}else{closeM()}});
});
mega.addEventListener('mouseenter',()=>clearTimeout(tmr));
mega.addEventListener('mouseleave',later);
mega.addEventListener('click',e=>{if(e.target.closest('a'))closeM()});
scrim.addEventListener('mouseenter',closeM);scrim.addEventListener('click',closeM);
addEventListener('keydown',e=>{if(e.key==='Escape')closeM()});
document.addEventListener('focusin',e=>{if(cur&&!e.target.closest('header'))closeM()});
addEventListener('resize',()=>{if(cur)mega.style.height=mIn.offsetHeight+'px'});
const menu=$('#menu'),bg=$('#burger');
bg.onclick=()=>{const o=menu.classList.toggle('open');bg.setAttribute('aria-expanded',o)};
menu.addEventListener('click',e=>{if(e.target.closest('.sub a')||desk()){menu.classList.remove('open');bg.setAttribute('aria-expanded',false)}});

/* wrap button labels for the roll effect; add arrow to text-only buttons */
window.nmRoll=(root=document)=>$$('.btn,.fbtn',root).forEach(btn=>{
  if(btn.querySelector('.roll'))return;
  const tn=[...btn.childNodes].find(n=>n.nodeType===3&&n.textContent.trim());
  if(!tn)return;const txt=tn.textContent.trim();
  const r=document.createElement('span');r.className='roll';r.dataset.t=txt;const i=document.createElement('span');i.textContent=txt;r.append(i);
  tn.replaceWith(r);
  if(btn.classList.contains('btn')&&!btn.querySelector('.circ')&&!btn.closest('.nav')&&!btn.classList.contains('no-ar')){const a=document.createElement('span');a.className='bax';a.innerHTML='<svg class="ba"><use href="#ar"/></svg>';btn.append(a)}
});
nmRoll();

/* header + top button */
const hd=$('header'),tb=$('#top-btn');
let sTick=false,lastS=-1,lastT=-1;const onScroll=()=>{if(sTick)return;sTick=true;requestAnimationFrame(()=>{sTick=false;const y=scrollY,s=y>40,tt=y>700;if(s!==lastS){hd.classList.toggle('scrolled',s);lastS=s}if(tt!==lastT){tb.classList.toggle('show',tt);lastT=tt}})};
addEventListener('scroll',onScroll,{passive:true});onScroll();
const toTop=e=>{e&&e.preventDefault();scrollTo({top:0,behavior:'smooth'})};
tb.onclick=toTop;$$('[data-top]').forEach(a=>a.addEventListener('click',toTop));

/* scroll reveal */
const mark=(sel,cls='',step=0)=>$$(sel).forEach((el,i)=>{if(el.closest('.no-rv'))return;el.classList.add('rv');if(cls)el.classList.add(cls);if(step)el.style.setProperty('--d',(i%6)*step+'s')});
mark('.eyebrow');mark('.pill','s');mark('.hist .center p');mark('.hist .after');mark('.clist li','l',.08);mark('.cgrid .card','',.12);mark('.ngrid a','',.1);mark('.ftop h2','l');mark('.ftop .acts','r');mark('.fmid>div','',.1);
mark('.pinfo>*','r',.05);mark('.gal','l');mark('.desc');mark('.nut','s');mark('.flv h2');mark('.fgrid .fl','',.15);mark('.other h2');mark('.ogrid .card','',.12);
mark('.phero .ptxt>*','',.08);mark('.phero .pimg','r');mark('.shead');mark('.stats>*','',.08);mark('.grid3>*','',.1);mark('.grid4>*','',.08);mark('.grid5>*','',.07);mark('.grid2>*','',.1);mark('.rows>*','',.06);mark('.tl li','',.1);mark('.org>*','',.05);mark('.qsteps>*','',.08);mark('.plist .pc','',.06);mark('.cta-box','s');mark('.vrows>*','',.06);
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const el=e.target;el.classList.add('in');io.unobserve(el);setTimeout(()=>{el.classList.remove('rv','in','l','r','s');el.style.removeProperty('--d')},1600)}}),{threshold:.12,rootMargin:'0px 0px -40px 0px'});
window.nmReveal=()=>$$('.rv:not(.in)').forEach(el=>io.observe(el));nmReveal();

/* 3D tilt (pointer only) */
const canTilt=matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches;
window.nmTilt=(root=document)=>{if(!canTilt)return;$$('.card,.zoom,.main,.ngrid a,.fi,.tcard',root).forEach(c=>{
  if(c.classList.contains('tilt'))return;
  const lift=c.matches('.card,.ngrid a,.tcard')?'translateY(-6px) ':'',max=c.matches('.fi')?12:c.matches('.ngrid a,.tcard')?7:6;
  c.classList.add('tilt');
  let raf=0,ev=null,rect=null;
  c.addEventListener('pointerenter',()=>{rect=c.getBoundingClientRect();c.style.willChange='transform'});
  c.addEventListener('pointermove',e=>{ev=e;if(raf)return;raf=requestAnimationFrame(()=>{raf=0;const r=rect||c.getBoundingClientRect(),x=(ev.clientX-r.left)/r.width-.5,y=(ev.clientY-r.top)/r.height-.5;c.style.transform=`${lift}perspective(1000px) rotateX(${(-y*max).toFixed(2)}deg) rotateY(${(x*max).toFixed(2)}deg)`;c.style.setProperty('--gx',((x+.5)*100).toFixed(1)+'%');c.style.setProperty('--gy',((y+.5)*100).toFixed(1)+'%')})});
  c.addEventListener('pointerleave',()=>{cancelAnimationFrame(raf);raf=0;rect=null;c.style.transform='';setTimeout(()=>{c.style.willChange=''},400)});
})};
nmTilt();
const ph=$('.hero .ph');
if(canTilt&&ph){let pTick=false;addEventListener('scroll',()=>{if(pTick||scrollY>900)return;pTick=true;requestAnimationFrame(()=>{pTick=false;ph.style.transform=`translate3d(0,${Math.min(scrollY,900)*.15}px,0)`})},{passive:true})}

/* generic chip groups (single choice) */
$$('.chips').forEach(g=>g.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||g.dataset.own)return;g.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b))}));

/* sales modal (Sotuv bilan bog‘lanish) */
const dlg=$('#sales');
if(dlg){
  const form=$('#salesForm'),done=$('.s-done',dlg),main=$('.s-form',dlg);
  const open=(prod)=>{
    form.reset();main.hidden=false;done.hidden=true;$$('.fld',form).forEach(f=>f.classList.remove('bad'));
    const p=prod||{};$('#sProd').hidden=!p.name;
    if(p.name){$('#sProdName').textContent=p.name;$('#sProdSub').textContent=p.sub||'';$('#sProdImg').src=p.img||'img/p/strobar.webp'}
    dlg.dataset.what=p.short||p.name||'Umumiy so‘rov';
    $('.s-ey',dlg).textContent=p.dept||'SOTUV BO‘LIMI';$('.s-side h3',dlg).textContent=p.head||'Ulgurji xarid va hamkorlik bo‘yicha bog‘laning';
    closeM();dlg.showModal();document.documentElement.classList.add('lock');
    setTimeout(()=>form.elements.name.focus(),60);
  };
  window.nmSales=open;
  document.addEventListener('click',e=>{const a=e.target.closest('[data-sales]');if(!a)return;e.preventDefault();
    let p=null;try{p=a.dataset.sales?JSON.parse(a.dataset.sales):null}catch(_){p=null}
    if(!p&&window.nmCurrentProduct)p=window.nmCurrentProduct();open(p)});
  const shut=()=>{dlg.classList.add('closing');setTimeout(()=>{dlg.classList.remove('closing');dlg.close()},220)};
  dlg.addEventListener('close',()=>document.documentElement.classList.remove('lock'));
  dlg.addEventListener('click',e=>{if(e.target===dlg||e.target.closest('[data-close]'))shut()});
  dlg.addEventListener('cancel',e=>{e.preventDefault();shut()});
  form.addEventListener('submit',e=>{e.preventDefault();
    let ok=true;
    [['name',v=>v.trim().length>1],['phone',v=>v.replace(/\D/g,'').length>=9]].forEach(([n,t])=>{const f=form.elements[n],bad=!t(f.value);f.closest('.fld').classList.toggle('bad',bad);if(bad&&ok){f.focus();ok=false}});
    if(!form.elements.ok.checked){ok=false;form.elements.ok.closest('.agree').classList.add('bad')}else form.elements.ok.closest('.agree').classList.remove('bad');
    if(!ok)return;
    $('#sPhone').textContent=form.elements.phone.value.trim();
    $('#sRef').textContent='#NM-'+(20000+Math.floor(Math.random()*9999));
    $('#sWhat').textContent=dlg.dataset.what;
    main.hidden=true;done.hidden=false;nmRoll(done);
  });
  if(location.hash==='#sales'){history.replaceState(null,'',location.pathname+location.search);open()}
}

/* count-up numbers */
const fmt=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target,to=+el.dataset.count,suf=el.dataset.suf||'',from=to>1900&&to<2100?to-20:0,t0=performance.now(),dur=1400;cio.unobserve(el);
  const step=t=>{const k=Math.min(1,(t-t0)/dur),v=Math.round(from+(to-from)*(1-Math.pow(1-k,3)));el.textContent=fmt(v)+suf;if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)}),{threshold:.6});
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)$$('[data-count]').forEach(el=>cio.observe(el));
}
