#!/usr/bin/env python3
"""Builds the static pages: wraps each _src/pages/*.html body with the shared
head, header, sales modal and footer. Run: python3 _src/build.py
Each page file starts with a line:  <!--meta {"title": "...", "nav": "holding"} -->
"""
import json, re, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "_src" / "pages"

WAVE_TOP = '<svg class="wv wv-t" viewBox="0 0 1512 51" preserveAspectRatio="none" aria-hidden="true"><path fill="currentColor" d="M0 51V27.8C250-4.6 520 55.6 800 25.5 1080-4.6 1300-2.3 1512 23.2V51Z"/></svg>'
WAVE_BOT = '<svg class="wv wv-b" viewBox="0 0 1512 51" preserveAspectRatio="none" aria-hidden="true"><path fill="currentColor" d="M0 0H1512V21.3C1260 51 1000 0 740 25.5 480 51 250 51 0 19.1Z"/></svg>'
ARROW = '<span class="circ"><svg><use href="#ar"/></svg></span>'

NAV = [
    ("holding", "holding.html", "Holding haqida"),
    ("ishlab", "ishlab-chiqarish.html", "Ishlab chiqarish"),
    ("mahsulot", "katalog.html", "Mahsulotlar"),
    ("sertifikat", "sertifikatlar.html", "Sertifikatlar"),
    ("karyera", "karyera.html", "Karyera"),
    ("kontakt", "#contact", "Kontaktlar"),
]

HEAD = """<!DOCTYPE html>
<html lang="uz">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Raleway:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/site.css">
</head>
<body data-page="{page}" data-nav="{nav}">
<svg width="0" height="0" style="position:absolute"><symbol id="ar" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></symbol></svg>
"""

def header(nav):
    items = "\n".join(
        f'      <li data-m="{k}"><a href="{h}"{" class=\"on\"" if k == nav else ""}><span class="roll" data-t="{t}"><span>{t}</span></span></a></li>'
        for k, h, t in NAV)
    return f"""
<header>
  <nav class="nav" aria-label="Asosiy menyu">
    <a class="logo" href="index.html" aria-label="N’MEDOV bosh sahifa"><img src="img/logo.png" alt="N’MEDOV — Better Idea. Better World."></a>
    <ul id="menu">
{items}
    </ul>
    <a class="btn b-red" href="#contact">Bog‘lanish</a>
    <button class="lang" type="button" id="lang" title="Til (hozircha faqat o‘zbekcha)">RU</button>
    <button class="burger" type="button" id="burger" aria-label="Menyu" aria-expanded="false"><svg viewBox="0 0 24 24" width="26"><path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" stroke-width="2"/></svg></button>
  </nav>
  <div class="mega" id="mega" aria-hidden="true"><div class="mega-in" id="megaIn"></div></div>
</header>
<div class="scrim" id="scrim"></div>
"""

SALES = """
<dialog class="sales" id="sales" aria-labelledby="salesTitle">
  <div class="s-form">
    <aside class="s-side">
      <p class="s-ey">SOTUV BO‘LIMI</p>
      <h3>Ulgurji xarid va hamkorlik bo‘yicha bog‘laning</h3>
      <div class="s-prod" id="sProd"><img id="sProdImg" src="img/p/strobar.webp" alt=""><div><b id="sProdName">Strobar shokoladli batonchik</b><span id="sProdSub">Yer yong‘oqli · 600 g</span></div></div>
      <dl>
        <div><dt>Telefon</dt><dd><a href="tel:+998712280088">+998 71 228 00 88</a></dd></div>
        <div><dt>Email</dt><dd><a href="mailto:sales@nmedov.uz">sales@nmedov.uz</a></dd></div>
        <div><dt>Ish vaqti</dt><dd>Du–Ju, 09:00–18:00</dd></div>
      </dl>
      <a class="btn b-wht" href="https://t.me/" target="_blank" rel="noopener">Telegram orqali yozish</a>
    </aside>
    <form class="s-main" id="salesForm" novalidate>
      <div class="s-head"><div><h3 id="salesTitle">So‘rov qoldiring</h3><p>Mutaxassis 1 ish kuni ichida qo‘ng‘iroq qiladi</p></div><button type="button" class="s-x" data-close aria-label="Yopish">✕</button></div>
      <div class="s-row">
        <label class="fld"><span>Ismingiz <i>*</i></span><input name="name" required autocomplete="name" placeholder="Ism va familiya"></label>
        <label class="fld"><span>Telefon <i>*</i></span><input name="phone" required type="tel" autocomplete="tel" placeholder="+998 90 123 45 67"></label>
      </div>
      <div class="s-row">
        <label class="fld"><span>Kompaniya</span><input name="company" autocomplete="organization" placeholder="Kompaniya nomi (ixtiyoriy)"></label>
        <label class="fld"><span>Shahar / viloyat</span><select name="city"><option>Toshkent</option><option>Toshkent viloyati</option><option>Samarqand</option><option>Buxoro</option><option>Farg‘ona</option><option>Andijon</option><option>Namangan</option><option>Qashqadaryo</option><option>Surxondaryo</option><option>Xorazm</option><option>Navoiy</option><option>Jizzax</option><option>Sirdaryo</option><option>Qoraqalpog‘iston</option><option>Boshqa davlat</option></select></label>
      </div>
      <div class="fld"><span>Murojaat turi</span><div class="seg" role="radiogroup"><label><input type="radio" name="type" value="Ulgurji xarid" checked><b>Ulgurji xarid</b></label><label><input type="radio" name="type" value="Distribyutorlik"><b>Distribyutorlik</b></label><label><input type="radio" name="type" value="Eksport"><b>Eksport</b></label><label><input type="radio" name="type" value="Boshqa"><b>Boshqa</b></label></div></div>
      <label class="fld"><span>Xabar</span><textarea name="msg" rows="3" placeholder="Kerakli hajm, qadoq va yetkazib berish manzili..."></textarea></label>
      <label class="agree"><input type="checkbox" name="ok" checked required><span>Shaxsiy ma’lumotlarimni qayta ishlashga roziman</span></label>
      <button class="btn b-red s-send" type="submit">So‘rov yuborish</button>
    </form>
  </div>
  <div class="s-done" hidden>
    <button type="button" class="s-x" data-close aria-label="Yopish">✕</button>
    <div class="s-ok"><span>✓</span></div>
    <h3>So‘rovingiz qabul qilindi!</h3>
    <p>Rahmat! Sotuv bo‘limi mutaxassisi 1 ish kuni ichida <b id="sPhone">+998 90 123 45 67</b> raqamiga qo‘ng‘iroq qiladi.</p>
    <div class="s-ref"><div><span>Murojaat raqami</span><b id="sRef">#NM-24817</b></div><div><span>Mahsulot</span><b id="sWhat">Strobar · 600 g</b></div></div>
    <div class="s-acts"><a class="btn b-red no-ar" href="katalog.html">Mahsulotlarga qaytish</a><button type="button" class="btn b-out no-ar" data-close>Yopish</button></div>
  </div>
</dialog>
"""

FOOTER = """
<footer id="contact">
  <div class="fin">
    <div class="ftop">
      <h2>Hamkorlik qilamizmi?</h2>
      <div class="acts">
        <a class="btn b-w" href="#contact" data-sales>Biz bilan bog‘lanish <span class="circ"><svg><use href="#ar"/></svg></span></a>
        <a class="btn b-yel" href="ishlab-chiqarish.html#ekskursiya">Ekskursiyaga yozilish</a>
      </div>
    </div>
    <div class="fmid">
      <div>
        <img src="img/logo-white.jpg" alt="N’MEDOV" width="196" height="56">
        <a class="tel" href="tel:+998712280088">+998 71 228 00 88</a>
        <address>Toshkent, Olmazor tumani,<br>Bayroqtol ko‘chasi, 50</address>
      </div>
      <div><h5>Mahsulotlar</h5><ul><li><a href="katalog.html">Mahsulotlar katalogi</a></li><li><a href="mahsulotlar.html?t=qandolat">Qandolat mahsulotlari</a></li><li><a href="mahsulotlar.html?t=un">Un mahsulotlari</a></li><li><a href="mahsulotlar.html?t=yog">Yog‘-moy mahsulotlari</a></li></ul></div>
      <div><h5>Kompaniya</h5><ul><li><a href="holding.html">Holding haqida</a></li><li><a href="#contact" data-sales>Hamkorlik</a></li><li><a href="index.html#news">Yangiliklar</a></li><li><a href="karyera.html#vakansiyalar">Bo‘sh ish o‘rinlari</a></li></ul></div>
      <div><h5>Ijtimoiy tarmoqlar</h5><ul><li><a href="https://www.instagram.com/nmedovuz/">Instagram</a></li><li><a href="https://www.facebook.com/nmedovuz/">Facebook</a></li><li><a href="https://www.youtube.com/channel/UChKSnDLYIRSKgNK4mKlQKQg">YouTube</a></li><li><a href="https://uz.linkedin.com/company/n-medov">LinkedIn</a></li></ul></div>
    </div>
    <div class="fbot"><span>© 2012–2026 N’MEDOV</span><a href="#top" data-top>Sahifa boshiga</a></div>
    <div class="brands"><a href="ardent-foods.html">Ardent Foods</a><a href="finland-butter.html">Finland Butter</a><a href="crafers.html">Crafers</a><a href="nmedical.html">N’Medical</a><a href="chococream.html">Chococream</a><a href="glory-food.html">Glory Food</a></div>
  </div>
</footer>
<button id="top-btn" type="button" aria-label="Sahifa boshiga"><svg><use href="#ar"/></svg></button>
<script src="assets/site.js"></script>
</body>
</html>
"""

def crumb(*parts):
    """crumb(("Holding haqida","holding.html"), "Glory Food")"""
    out = ['<a href="index.html">Bosh sahifa</a>']
    for p in parts:
        out.append(f'<a href="{p[1]}">{p[0]}</a>' if isinstance(p, tuple) else f'<b>{p}</b>')
    return '<nav class="crumb wrap" aria-label="Yo‘l">' + '<i>/</i>'.join(out) + '</nav>'

def render(text):
    text = text.replace("{{WAVE_TOP}}", WAVE_TOP).replace("{{WAVE_BOT}}", WAVE_BOT).replace("{{ARROW}}", ARROW)
    return text

def build_page(name, meta, body):
    html = HEAD.format(title=meta["title"], desc=meta.get("desc", meta["title"]), page=name, nav=meta.get("nav", ""))
    html += header(meta.get("nav", "")) + "\n" + render(body).strip() + "\n" + SALES + FOOTER
    (ROOT / f"{name}.html").write_text(html, encoding="utf-8")

def main():
    import companies  # generated pages for the six group companies
    n = 0
    for f in sorted(SRC.glob("*.html")):
        raw = f.read_text(encoding="utf-8")
        m = re.match(r"\s*<!--meta (.*?)-->\n", raw, re.S)
        meta = json.loads(m.group(1)) if m else {"title": f.stem}
        build_page(f.stem, meta, raw[m.end():] if m else raw)
        n += 1
    for name, meta, body in companies.pages(crumb):
        build_page(name, meta, body)
        n += 1
    print(f"built {n} pages")

if __name__ == "__main__":
    import sys
    sys.path.insert(0, str(pathlib.Path(__file__).parent))
    main()
