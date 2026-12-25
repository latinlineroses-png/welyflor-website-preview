# Welyflor website 2026 — open points before going live

Preview: `python3 -m http.server 8766 -d ~/Downloads/welyflor-website/new` → http://localhost:8766
Public team preview (owner option A 2026-11-30): https://latinlineroses-png.github.io/welyflor-website-preview/ - update with tools/publish-preview.sh
Kraków is promoted on the POLISH pages only (owner 2026-12-25): texts in tools/krakow-pl.fragments.html, tools/krakow-pl.body.html,
  T.pl in assets/i18n.js and the `pl` block of tools/seo-pages.mjs. The other languages have no Kraków in the HTML; /krakow and
  /wholesale-roses-krakow in those languages are a noindex notice with a link to the Polish page (tools/poland.mjs).
  Check: `node cloudflare/test/krakow-check.mjs dist`

## To confirm / fill in
- Miami warehouse = Logiztik Alliance, 1800 NW 89th Place, Doral FL 33172 (from logiztik.com, owner 2026-11-30)
- Welyflor Trade (Holland box webshop) URL: fill SHOPS.trade in assets/main.js
- Kraków: opening date, address, delivery days, webshop: add to the Polish texts only when they really run
- Old site also claimed Rainforest Alliance + FlorEcuador certification: add to Sustainability if still valid
- "Account set up within one working day" and "buyer replies within one working day": OK as promises?
- Sourcing chips (hydrangea, alstroemeria, tinted…): adjust to what we really offer
- Featured varieties on the homepage: list in assets/main.js (`pick`)
- Instagram photos/video stills: replace images in assets/img/ (same file names)

## Languages (owner 2026-11-30)
- Same 7 languages and switcher as Welyflor Trade: English (default), Nederlands, Polski as flag buttons, plus
  Deutsch, Français, Español, Italiano under "Other". Desktop: flags in the header (burger menu automatically when a
  translated menu does not fit); phones: switcher at the bottom of the menu.
- Which language opens: `?lang=xx` in the URL > a language the visitor chose before (browser storage) > country:
  Poland -> Polish, Ecuador -> Spanish > English. Country comes from `geo.php` (Cloudflare `CF-IPCountry`, a few other
  CDN headers accepted; nothing logged). No PHP / no header -> English. The page stays hidden max 1.5 s while deciding.
- Test without PHP: `?geo=PL`, `?geo=EC`, `?geo=DE` (ignores a stored choice); `?lang=es` etc.
  To forget a choice: clear site data for the site, or open with ?lang=en.
- HOW TO ADD A TEXT: put the English text on an element with `data-i18n="section.key"` in index.html or
  tools/<page>.body.html (attributes: `data-i18n-attr="placeholder:section.key"`), add `'section.key': '…'` to every
  language in assets/i18n.js (nl, pl, de, fr, es, it), then `python3 tools/build-pages.py`. English needs no entry
  (the HTML is the English fallback). Texts made by JavaScript have their English in `T.en`.
- Privacy policy (general GDPR text, 30 Nov 2026): English in tools/privacy.body.html, translations in
  assets/privacy-i18n.js. Change both. Have it checked by whoever does Welyflor's legal/GDPR before going live.
- Variety names, phone numbers, addresses and emails are never translated. "Kraków" is kept as hub name everywhere.

## WhatsApp contact (owner 2026-11-30)
- Floating WhatsApp button (bottom right; on phones above the quick-order bar) + "WhatsApp us" in Contact and footer,
  with a greeting in the site language. Routed by visitor country (same geo.php / ?geo=):
  DE, GB, NL, FR, AT, CH -> Lars +31 6 18248582; PL -> Dawid +48 514 909 019; everyone else -> Sven +593 99 921 4269.
  The table is in ONE place: `WA` in assets/main.js.

## How it is built
- Static HTML/CSS/JS, no WordPress needed. index.html = homepage; catalog/krakow/privacy pages are generated
  from tools/*.body.html with the header/footer of index.html (python3 tools/build-pages.py).
- Catalog data: assets/catalog.js (108 varieties from the old WooCommerce catalog, photos in assets/img/catalog/).
- Contact-form messages are translated in the browser; send.php errors (English) are shown as a translated message.
- Forms post to send.php (PHP mail(), needs PHP hosting; FROM website@welyflor.com must be allowed by SPF). USA/Kraków/sourcing -> sales@, Europe -> verkoop@. Honeypot + 3 s + 5/h/IP limits.

## Cloudflare Pages launch (prepared 2026-12-13, branch p2/pages-launch of the preview repo; NOT live)
- Production build = `node cloudflare/build.mjs` in the preview repo (output dist/); send.php/geo.php are replaced by
  Pages Functions in functions/ (mail via Microsoft 365 Graph). Details: cloudflare/README.md in that branch and
  ~/Downloads/welyflor-trade/reports/cloud-infrastructure-audit/PHASE-2-WEBSITE-READINESS.md.
- tools/publish-preview.sh now excludes cloudflare/, functions/, dist/, .gitignore so its rsync --delete keeps them.
- On Pages the fonts are self-hosted: the privacy text "Our fonts are loaded from Google Fonts" must be updated
  (tools/privacy.body.html + assets/privacy-i18n.js) before launch.
