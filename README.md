# N’MEDOV website

Static website of the N’MEDOV holding, built from the "My-Space" Figma design. Live: https://andesme.github.io/Nmedov-New/

## Pages
- `index.html` — bosh sahifa
- `katalog.html` — mahsulotlar katalogi; `mahsulotlar.html?t=qandolat|un|yog` — toifa ro‘yxati (filtrlar, qidiruv, saralash)
- `mahsulot.html` — mahsulot sahifasi (Strobar) + “Sotuv bilan bog‘lanish” oynasi
- `holding.html`, `tuzilma.html`, `korporativ-tuzilma.html`
- `ishlab-chiqarish.html`, `sertifikatlar.html`, `karyera.html`
- Kompaniyalar: `glory-food.html`, `chococream.html`, `ardent-foods.html`, `finland-butter.html`, `crafers.html`, `nmedical.html`

## Editing
- Shared styles: `assets/site.css`; shared script (menu, animations, sales modal): `assets/site.js`; product data: `assets/products.js`.
- Page bodies live in `_src/pages/*.html`, company pages in `_src/companies.py`. The header, footer and sales modal are shared: after editing, run `python3 _src/build.py` to regenerate the root `*.html` files.
- No other build step or dependencies.
