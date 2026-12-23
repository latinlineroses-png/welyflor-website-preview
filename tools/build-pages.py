"""Builds catalog.html, krakow.html and privacy.html with the header/footer from index.html.
Run after editing the header or footer in index.html:  python3 tools/build-pages.py
Texts: English stays in the HTML (data-i18n="key"); translations per key in assets/i18n.js. <body data-page> selects
the translated <title>/meta description (title.<page>, desc.<page> in assets/i18n.js)."""
import re, pathlib, json, unicodedata, html as H
D = pathlib.Path(__file__).resolve().parent.parent
idx = (D / 'index.html').read_text()
head = idx.split('<body')[0]  # <body data-page="home"> on the homepage
head = re.sub(r'<link rel="preload" as="image"[^>]*><!--home only[^>]*-->\n?', '', head)  # hero preload: homepage only
hdr = re.search(r'<header class="hdr".*?</header>', idx, re.S).group(0)
ftr = re.search(r'<footer class="ftr">.*?</footer>', idx, re.S).group(0)
mbar = re.search(r'<!-- Mobile quick order bar -->.*?</div>\n', idx, re.S).group(0)
def sub(x):  # in-page anchors point back to the homepage
    x = re.sub(r'href="#(?!top")', 'href="index.html#', x)
    return x.replace('href="#top"', 'href="index.html"')
hdr, ftr = sub(hdr), sub(ftr)
def page(name, title, desc, body, scripts='<script src="assets/main.js"></script>'):
    h = re.sub(r'<html([^>]*?)\s+data-path="[^"]*"', r'<html\1', head)
    h = h.replace('<html ', f'<html data-path="{name}.html" ', 1)
    h = re.sub(r'<title>.*?</title>', f'<title>{title}</title>', h)
    h = re.sub(r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{desc}">', h)
    return f'{h}<body data-page="{name}">\n\n{hdr}\n\n{body}\n\n{ftr}\n\n{mbar}\n{scripts}\n</body>\n</html>\n'

for name in ['catalog', 'krakow', 'privacy']:
    src = (D / 'tools' / f'{name}.body.html').read_text()
    m = re.match(r'<!--\s*title:(.*?)\n\s*desc:(.*?)\n\s*scripts:(.*?)-->\n', src, re.S)
    title, desc, scripts = (g.strip() for g in m.groups())
    if name == 'catalog':  # SEO: pre-render every variety (name, photo, colour) so search engines see the catalog
        js = (D / 'assets' / 'catalog.js').read_text(); cat = json.loads(js[js.index('['):js.rindex(']') + 1])
        LEN = json.loads((D / 'tools' / 'variety-lengths.json').read_text())
        # SEO (owner 2026-12-23): each card links to its own variety page rose-<slug>.html (same slug as tools/seo-pages.mjs)
        slug = lambda n: re.sub(r'^-|-$', '', re.sub(r'[^a-z0-9]+', '-', ''.join(c for c in unicodedata.normalize('NFD', n.lower()) if not unicodedata.combining(c))))
        lens = lambda n: f'{min(LEN[n])}–{max(LEN[n])} cm' if LEN.get(n) else ''
        # owner 2026-12-13: smaller photos, clear names; colour + available lengths under the name
        cards = ''.join(f'<a class="var" id="{H.escape(v["name"])}" href="rose-{slug(v["name"])}.html"><img loading="lazy" src="{v["img"]}" alt="{H.escape(v["name"])} rose" width="440" height="440"><div><b>{H.escape(v["name"])}</b><span class="vmeta"><small data-i18n="col.{v["color"]}">{v["color"]}</small><em>{lens(v["name"])}</em></span></div></a>' for v in cat)
        src = src.replace('<div class="cat-grid" id="grid"></div>', f'<div class="cat-grid" id="grid">{cards}</div>')
    (D / f'{name}.html').write_text(page(name, title, desc, src[m.end():], scripts))
    print('built', name + '.html')
