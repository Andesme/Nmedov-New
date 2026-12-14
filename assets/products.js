/* Product data for the catalogue, listing and company pages (sample data from the Figma design). */
window.NM_PRODUCTS=[
 {id:'strobar',t:'qandolat',s:'Batonchiklar',b:'Strobar',co:'Chococream',n:'Strobar shokoladli batonchik',w:'45 g · 90 g',g:90,p:'Flow-pack',nw:1,img:'img/p/strobar.webp',d:'Karamel va yer yong‘oqli batonchik'},
 {id:'zavarushki',t:'qandolat',s:'Shokoladli pasta',b:'Chococream',co:'Chococream',n:'Shirin zavarushki yong‘oqli pasta',w:'200 g · 400 g',g:400,p:'Plastik idish',nw:1,img:'img/p/zavarushki.webp',fill:1,d:'Yong‘oqli shokoladli pasta'},
 {id:'twobite',t:'qandolat',s:'Vafli',b:'Crafers',co:'Crafers',n:'Two Bite shokoladli vafli',w:'120 g · 240 g',g:240,p:'Flow-pack',img:'img/p/twobite.webp',fill:1,d:'Ikki tishlamlik qarsildoq shokoladli vafli'},
 {id:'sahara',t:'qandolat',s:'Pechenye',b:'Crafers',co:'Crafers',n:'Sahara shokolad qoplamali pechenye',w:'180 g',g:180,p:'Karton quti',img:'img/p/sahara.webp',fill:1,d:'Shokolad qoplamali sharqona pechenye'},
 {id:'pankie-q',t:'qandolat',s:'Keks va pankeyk',b:'Chococream',co:'Glory Food',n:'Pankie pankeyk yong‘oq-shokoladli',w:'6 dona · 12 dona',g:300,p:'Flow-pack',nw:1,img:'img/p/pankie-yongoq.webp',d:'Yong‘oq-shokoladli to‘ldirmali pankeyk'},
 {id:'banoffy',t:'qandolat',s:'Keks va pankeyk',b:'Crafers',co:'Glory Food',n:'Banoffy kofe va shokoladli keks',w:'250 g',g:250,p:'Karton quti',img:'img/p/banoffy.webp',d:'Kofe va shokoladli keks'},
 {id:'chocochips',t:'qandolat',s:'Pechenye',b:'Crafers',co:'Crafers',n:'Chocochips pechenye',w:'150 g · 300 g',g:300,p:'Flow-pack',img:'img/p/chocochips.webp',d:'Shokolad bo‘lakchali pechenye'},
 {id:'twobite-red',t:'qandolat',s:'Vafli',b:'Crafers',co:'Crafers',n:'Two Bite qizil vafli',w:'120 g',g:120,p:'Flow-pack',img:'img/p/twobite-red.webp',d:'Qizil rezavorli vafli'},
 {id:'pankie-ch',t:'qandolat',s:'Keks va pankeyk',b:'Chococream',co:'Chococream',n:'Pankie pankeyk olmali',w:'6 dona',g:150,p:'Flow-pack',img:'img/p/pankie-olma.webp',d:'Olma to‘ldirmali pankeyk'},
 {id:'shara',t:'qandolat',s:'Konfetlar',b:'Glory Food',co:'Glory Food',n:'Shara sutli konfet',w:'1 kg',g:1000,p:'Karton quti',img:'img/p/shara.webp',d:'Sutli konfet'},
 {id:'strobar-kokos',t:'qandolat',s:'Batonchiklar',b:'Strobar',co:'Chococream',n:'Strobar kokosli batonchik',w:'45 g',g:45,p:'Flow-pack',nw:1,img:'img/flv/bar-kokos.png',d:'Kokosli batonchik'},
 {id:'strobar-pista',t:'qandolat',s:'Batonchiklar',b:'Strobar',co:'Chococream',n:'Strobar pistali batonchik',w:'45 g',g:45,p:'Flow-pack',img:'img/flv/bar-pista.png',d:'Pistali batonchik'},
 {id:'pasta',t:'qandolat',s:'Shokoladli pasta',b:'Chococream',co:'Chococream',n:'Chococream shokoladli pasta',w:'400 g · 900 g',g:900,p:'Plastik idish',img:'img/other-pasta.jpg',fill:1,d:'Klassik shokoladli pasta'},
 {id:'hotlunch',t:'un',s:'Lapsha',b:'Ardent Foods',co:'Ardent Foods',n:'Hot Lunch lapsha',w:'90 g',g:90,p:'Flow-pack',nw:1,img:'img/p/hotlunch.webp',d:'Achchiq sousli tez tayyorlanadigan lapsha'},
 {id:'cheff',t:'un',s:'Stakan lapsha',b:'Ardent Foods',co:'Ardent Foods',n:'Cheff stakan lapsha',w:'110 g',g:110,p:'Plastik idish',img:'img/p/cheff.webp',d:'Tovuq go‘shtli stakan lapsha'},
 {id:'market',t:'un',s:'Lapsha',b:'Ardent Foods',co:'Ardent Foods',n:'Market lapsha',w:'5 × 70 g',g:350,p:'Flow-pack',img:'img/p/market.webp',d:'Oilaviy qadoqdagi lapsha'},
 {id:'butter',t:'yog',s:'Sariyog‘',b:'Finland Butter',co:'Finland Butter',n:'Sariyog‘ 82,5%',w:'200 g · 500 g',g:500,p:'Karton quti',nw:1,img:'img/pg/cat-yog.webp',fill:1,d:'Klassik qaymoqli sariyog‘'},
 {id:'qyog',t:'yog',s:'Qandolat yog‘i',b:'Finland Butter',co:'Finland Butter',n:'Qandolat yog‘i',w:'1 kg · 10 kg',g:1000,p:'Karton quti',img:'',d:'Sexlar uchun maxsus yog‘'},
 {id:'margarin',t:'yog',s:'Margarin',b:'Finland Butter',co:'Finland Butter',n:'Margarin',w:'250 g · 500 g',g:500,p:'Plastik idish',img:'',d:'Pishiriq uchun yumshoq margarin'}
];
window.NM_CATS={
 qandolat:{n:'Qandolat mahsulotlari',sub:'Shokoladli pasta, vafli, pechenye, batonchik va konfetlar',subs:['Shokoladli pasta','Batonchiklar','Vafli','Pechenye','Keks va pankeyk','Konfetlar']},
 un:{n:'Un mahsulotlari',sub:'Tez tayyorlanadigan lapsha va stakan lapshalar',subs:['Lapsha','Stakan lapsha']},
 yog:{n:'Yog‘-moy mahsulotlari',sub:'Sariyog‘, margarin va qandolat yog‘lari',subs:['Sariyog‘','Margarin','Qandolat yog‘i']}
};
/* product card markup shared by the listing, catalogue and company pages */
window.nmCard=p=>`<a class="pc tcard" href="mahsulot.html" data-id="${p.id}"><div class="pc-img${p.fill?' fill':''}">${p.img?`<img src="${p.img}" alt="${p.n}" loading="lazy">`:'<span class="ph-note">Mahsulot fotosi</span>'}${p.nw?'<span class="pc-new">YANGI</span>':''}</div><div class="pc-tx"><small>${p.b.toUpperCase()}</small><b>${p.n}</b><div class="pc-row"><span>${p.w}</span><span class="circ"><svg><use href="#ar"/></svg></span></div></div></a>`;
