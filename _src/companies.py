"""Data and template for the six group company pages (Figma frames 419/420: N’Medical layout)."""

ARROW = '<span class="circ"><svg><use href="#ar"/></svg></span>'

CO = [
  dict(slug="glory-food", name="Glory Food", chip="Qandolat", tag="Konfet — bu aniqlik san’ati",
       lead="Glory Food — shokoladli konfetlar, pankeyk va qandolat mahsulotlari ishlab chiqaruvchisi. Nemis Sollich liniyalarida minglab konfet bir xil ta’mda chiqadi.",
       about_h="Har bir konfet — 14 nazorat nuqtasi",
       about=["Glory Food bayram dasturxonining eng sevimli shirinliklarini yaratish g‘oyasi bilan tashkil topgan.",
              "Bugun brendning konfet va pankeyklari butun mamlakat bo‘ylab do‘konlar peshtaxtalarida."],
       facts=[("Tashkil topgan","2011"),("Ishlab chiqarish","Olmazor maydoni"),("Xodimlar","280+"),("Asosiy uskunalar","Sollich, Theegarten"),("Eksport","6 mamlakat")],
       hero=("img/fl-mid.webp","contain"), site=None,
       items=[("Pankie","Olma to‘ldirmali pankeyk","img/p/pankie-olma.webp",0),("Banoffy","Kofe va shokoladli keks","img/p/banoffy.webp",0),("Shara","Sutli konfet","img/p/shara.webp",0)]),
  dict(slug="chococream", name="Chococream", chip="Qandolat", tag="Holding shu yerdan boshlangan",
       lead="Chococream — N’MEDOVning ilk brendi. Shokoladli va yong‘oqli pastalar, batonchiklar Olmazordagi zavodda tayyorlanadi.",
       about_h="Bitta qozondan boshlangan brend",
       about=["2006-yilda birinchi partiya pasta qo‘lda aralashtirilib, 200 ta bankaga quyilgan edi.",
              "Bugun Chococream mahsulotlari O‘zbekistonning barcha hududlarida va 12 mamlakatda sotiladi — retsept esa o‘sha-o‘sha."],
       facts=[("Tashkil topgan","2006"),("Ishlab chiqarish","Olmazor maydoni"),("Xodimlar","450+"),("Asosiy uskunalar","Bühler, Caotech"),("Eksport","12 mamlakat")],
       hero=("img/other-pasta.jpg","cover"), site=None,
       items=[("Shirin zavarushki","Yong‘oqli shokoladli pasta","img/p/zavarushki.webp",1),("Strobar","Karamel va yer yong‘oqli batonchik","img/p/strobar.webp",0),("Pankie","Yong‘oq-shokoladli to‘ldirmali pankeyk","img/p/pankie-yongoq.webp",0)]),
  dict(slug="ardent-foods", name="Ardent Foods", chip="Oziq-ovqat", tag="5 daqiqalik issiq tushlik",
       lead="Ardent Foods — tez tayyorlanadigan lapsha va yarim tayyor mahsulotlar ishlab chiqaruvchisi. Sirdaryodagi zavodda uzluksiz liniyalar ishlaydi.",
       about_h="Xamirdan qadoqqacha — 18 daqiqa",
       about=["Ardent Foods band odamlar uchun tez, mazali va to‘yimli tushlik g‘oyasidan boshlangan.",
              "Hot Lunch brendi bugun talabalar, haydovchilar va ofis xodimlarining sevimli tanlovi."],
       facts=[("Tashkil topgan","2016"),("Ishlab chiqarish","Sirdaryo maydoni"),("Xodimlar","210+"),("Asosiy uskunalar","Yaponiya, Italiya"),("Eksport","5 mamlakat")],
       hero=("img/p/hotlunch.webp","contain"), site=None,
       items=[("Hot Lunch","Achchiq sousli tez tayyorlanadigan lapsha","img/p/hotlunch.webp",0),("Cheff","Tovuq go‘shtli stakan lapsha","img/p/cheff.webp",0),("Market","Oilaviy qadoqdagi lapsha","img/p/market.webp",0)]),
  dict(slug="finland-butter", name="Finland Butter", chip="Yog‘-moy", tag="Yaxshi sariyog‘ shoshilishni yoqtirmaydi",
       lead="Finland Butter — sariyog‘ va yog‘-moy mahsulotlari ishlab chiqaruvchisi. Shvetsiyalik AAK texnologiyalari tozalik va barqaror sifatni kafolatlaydi.",
       about_h="Sariyog‘ning shoshilmas sirri",
       about=["Qaymoq past haroratda asta pishib yetiladi — shu sabab ta’m tabiiy va yumshoq bo‘ladi.",
              "Finland Butter mahsulotlari uy oshxonasidan tortib qandolat sexlarigacha ishlatiladi."],
       facts=[("Tashkil topgan","2019"),("Ishlab chiqarish","Yangiyo‘l maydoni"),("Xodimlar","190+"),("Asosiy uskunalar","AAK, Tetra Pak"),("Eksport","4 mamlakat")],
       hero=("img/pg/cat-yog.webp","cover"), site=None,
       items=[("Sariyog‘ 82,5%","Klassik qaymoqli sariyog‘","img/pg/cat-yog.webp",1),("Qandolat yog‘i","Sexlar uchun maxsus yog‘","",0),("Margarin","Pishiriq uchun yumshoq margarin","",0)]),
  dict(slug="crafers", name="Crafers", chip="Qandolat", tag="Har bir tishlamda qarsildoq quvonch",
       lead="Crafers — N’MEDOV guruhining shirinliklar ustaxonasi. Vafli, pechenye va shokoladli mahsulotlar Chirchiqdagi zamonaviy zavodda ishlab chiqariladi.",
       about_h="Two Bite qanday paydo bo‘lgan?",
       about=["Crafers jamoasi bolalar va kattalar uchun bir xil sevimli bo‘ladigan shirinlik izladi. Shunday qilib, ikki tishlamlik qarsildoq vafli — Two Bite tug‘ildi.",
              "Bugun brend Markaziy Osiyo do‘konlarida tanilgan va har yili yangi ta’mlar bilan to‘ldiriladi."],
       facts=[("Tashkil topgan","2014"),("Ishlab chiqarish","Chirchiq maydoni"),("Xodimlar","320+"),("Asosiy uskunalar","Haas, Bühler, Sollich"),("Eksport","8 mamlakat")],
       hero=("img/p/twobite.webp","cover"), site="https://crafers.uz",
       items=[("Two Bite vafli","Ikki tishlamlik qarsildoq shokoladli vafli","img/p/twobite.webp",1),("Sahara pechenye","Shokolad qoplamali sharqona pechenye","img/p/sahara.webp",1),("Chocochips","Shokolad bo‘lakchali pechenye","img/p/chocochips.webp",0)]),
  dict(slug="nmedical", name="N’Medical", chip="Tibbiyot", tag="Sog‘lig‘ingiz — eng yaxshi investitsiya",
       lead="N’Medical — holdingning tibbiyot yo‘nalishi: zamonaviy diagnostika, laboratoriya va tajribali shifokorlar maslahati bir joyda.",
       about_h="Oziq-ovqatdan sog‘liqqa",
       about=["Oilalarga sifatli mahsulot yetkazgan holding keyingi qadamni qo‘ydi: ularning sog‘lig‘iga ham g‘amxo‘rlik qilish.",
              "N’Medical klinikasi Yevropa uskunalari bilan jihozlangan va kuniga yuzlab bemorga xizmat ko‘rsatadi."],
       facts=[("Tashkil topgan","2021"),("Manzil","Toshkent"),("Ish vaqti","Du–Sha, 08:00–20:00"),("Shifokorlar","30+"),("Telefon","+998 71 200 00 00")],
       hero=(None,"med"), site="https://nmedical.uz",
       items=[("Diagnostika","MRT, KT, UZI va funksional tekshiruvlar","🩻",0),("Laboratoriya","200 dan ortiq turdagi tahlillar, natija 24 soatda","🧪",0),("Shifokor maslahati","Terapevt, kardiolog, nevrolog va boshqa mutaxassislar","🩺",0)]),
]

def pages(crumb):
    out = []
    for c in CO:
        med = c["slug"] == "nmedical"
        # hero buttons (Andes: Crafers = Hamkorlik + Saytga o‘tish; N’Medical = Qabulga yozilish + Saytga o‘tish)
        sales = '{"name":"%s","sub":"Hamkorlik bo‘yicha so‘rov","short":"%s · hamkorlik","img":"%s","dept":"HAMKORLIK","head":"%s bilan hamkorlik"}' % (c["name"], c["name"], c["hero"][0] or "img/pg/holding-hero.webp", c["name"])
        if med:
            b1 = '<a class="btn b-red no-ar" href="#contact" data-sales=\'{"name":"N’Medical","sub":"Qabulga yozilish","short":"N’Medical · qabul","img":"img/pg/holding-hero.webp","dept":"N’MEDICAL","head":"Shifokor qabuliga yozilish"}\'>Qabulga yozilish</a>'
        else:
            b1 = f"<a class=\"btn b-red no-ar\" href=\"#contact\" data-sales='{sales}'>Hamkorlik qilish</a>"
        b2 = (f'<a class="btn b-out no-ar" href="{c["site"]}" target="_blank" rel="noopener">Saytga o‘tish →</a>' if c["site"]
              else '<a class="btn b-out no-ar" href="katalog.html">Mahsulotlarni ko‘rish</a>')
        src, mode = c["hero"]
        hero_img = (f'<div class="pimg zoom {mode}"><img src="{src}" alt="{c["name"]}"></div>' if src
                    else '<div class="pimg medph"><span>🩺</span><b>N’Medical</b><small>Diagnostika · Laboratoriya · Maslahat</small></div>')
        facts = "".join(f"<div><dt>{a}</dt><dd>{b}</dd></div>" for a, b in c["facts"])
        about = "".join(f"<p>{p}</p>" for p in c["about"])
        if med:
            cards = "".join(f'<div class="svc tcard"><div class="si"><span>{img}</span></div><div class="pt"><h3>{n}</h3><p>{d}</p></div></div>' for n, d, img, _ in c["items"])
            sec_ey, sec_h, sec_link = "XIZMATLAR", "Asosiy yo‘nalishlar", f'<a class="lnk-r" href="{c["site"]}" target="_blank" rel="noopener">Barcha xizmatlar →</a>'
        else:
            cards = "".join(
                f'<a class="svc tcard" href="mahsulot.html"><div class="si{" fill" if fill else ""}">' +
                (f'<img src="{img}" alt="{n}" loading="lazy">' if img else '<span class="ph-note">Mahsulot fotosi</span>') +
                f'</div><div class="pt"><h3>{n}</h3><p>{d}</p></div></a>' for n, d, img, fill in c["items"])
            sec_ey, sec_h, sec_link = "MAHSULOTLAR", f'{c["name"]} mahsulotlari', '<a class="lnk-r" href="katalog.html">Barcha mahsulotlar →</a>'
        others = "".join(
            f'<a class="oc tcard" href="{o["slug"]}.html"><div class="bt"><span class="chip">{o["chip"]}</span>{ARROW}</div><b>{o["name"]}</b></a>'
            for o in CO if o is not c)
        body = f"""<main>
  {crumb(("Holding haqida", "holding.html"), c["name"])}
  <section class="phero wrap co-hero">
    <div class="ptxt">
      <p class="ey">GURUH KOMPANIYASI <span class="chip">{c["chip"]}</span></p>
      <h1>{c["name"]}</h1>
      <p class="tagline">{c["tag"]}</p>
      <p class="lead">{c["lead"]}</p>
      <div class="acts">{b1}{b2}</div>
    </div>
    {hero_img}
  </section>
  <section class="wrap sec co-about">
    <div><p class="ey">KOMPANIYA HAQIDA</p><h2>{c["about_h"]}</h2>{about}</div>
    <dl class="facts2">{facts}</dl>
  </section>
  <section class="wrap sec">
    <div class="shead"><div><p class="ey">{sec_ey}</p><h2>{sec_h}</h2></div>{sec_link}</div>
    <div class="grid3 svcs">{cards}</div>
  </section>
  <section class="wrap sec others">
    <div class="chead"><p class="ey">GURUHDA</p><h2>Boshqa kompaniyalarimiz</h2></div>
    <div class="grid5">{others}</div>
  </section>
</main>"""
        meta = {"title": f'{c["name"]} — N’MEDOV guruh kompaniyasi', "desc": c["lead"], "nav": "holding"}
        out.append((c["slug"], meta, body))
    return out
