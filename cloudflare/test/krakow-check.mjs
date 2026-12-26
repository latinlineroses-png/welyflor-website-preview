#!/usr/bin/env node
// Counts Kraków/Krakow/Cracow/Krakau per built page and fails when a non-Polish page promotes Kraków, when hreflang,
// canonical or sitemap are inconsistent, or when an internal link/anchor is broken.   node cloudflare/test/krakow-check.mjs dist [--json]
import fs from 'node:fs';
import path from 'node:path';

const OUT = path.resolve(process.argv[2] || 'dist'), ORIGIN = 'https://www.welyflor.com';
const RE = /krak[oó]w|krakau|cracow|cracovi[ae]/gi;
const n = (s) => (s.match(RE) || []).length;
const files = [];
(function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (e.name.endsWith('.html')) files.push(path.relative(OUT, p).split(path.sep).join('/')); } })(OUT);
const url = (f) => '/' + f.replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '');
const byUrl = new Map(files.map((f) => [url(f), f]));
const html = new Map(files.map((f) => [f, fs.readFileSync(path.join(OUT, f), 'utf8')]));
const errors = [], rows = [];
const attr = (h, re) => [...h.matchAll(re)].map((m) => m.slice(1));
const ids = new Map(files.map((f) => [f, new Set(attr(html.get(f), /\sid="([^"]+)"/g).map((m) => m[0]))]));

for (const f of files) {
  const h = html.get(f), lang = (f.match(/^(nl|pl|de|fr|es|it)\//) || [, 'en'])[1], notice = /krakow\.html$/.test(f) && lang !== 'pl';
  const head = h.split('</head>')[0], body = h.slice(head.length);
  const text = body.replace(/<script[\s\S]*?<\/script>|<!--[\s\S]*?-->/g, '').replace(/<[^>]+>/g, ' ');
  rows.push({ page: url(f), lang, total: n(h), head: n(head), text: n(text), hidden: n(h) - n(head) - n(text) });
  // a notice page may only name Kraków in its own address and in the link to the Polish page
  const rest = notice ? h.replace(/(?:href|content|data-path)="[^"]*krakow[^"]*"/g, '').replace(/"item":"[^"]*"/g, '') : h;
  if (lang !== 'pl' && n(rest)) errors.push(`${url(f)}: ${n(rest)} Kraków mentions on a non-Polish page`);
  if (lang !== 'pl' && !notice && /krk|KRK|48514909019|48-514/.test(h)) errors.push(`${url(f)}: Poland-only styling or phone left`);
  if (/TODO|data-todo|class="todo"|<!--pl-/.test(body.replace(/<!-- TODO: Bunch[^>]*-->/, ''))) errors.push(`${url(f)}: placeholder`);
  if (/href="#"/.test(h)) errors.push(`${url(f)}: dead button`);
  if (f === '404.html') continue;
  const canon = attr(h, /<link rel="canonical" href="([^"]+)"/g), alt = attr(h, /<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g);
  if (canon.length !== 1 || canon[0][0] !== ORIGIN + url(f)) errors.push(`${url(f)}: canonical ${canon}`);
  const noindex = /<meta name="robots" content="noindex, follow">/.test(h);
  if (noindex !== notice) errors.push(`${url(f)}: noindex ${noindex}`);
  if (notice && alt.length) errors.push(`${url(f)}: hreflang on a noindex page`);
  if (!notice && !alt.some(([l, u]) => l === lang && u === canon[0][0])) errors.push(`${url(f)}: no hreflang to itself`);
  for (const [l, u] of alt) { // every alternate exists, is indexable and links back
    const t = byUrl.get(u.replace(ORIGIN, '')), th = t && html.get(t);
    if (!th) errors.push(`${url(f)}: hreflang ${l} -> missing ${u}`);
    else if (/content="noindex/.test(th)) errors.push(`${url(f)}: hreflang ${l} -> noindex ${u}`);
    else if (!th.includes(`href="${canon[0][0]}"`)) errors.push(`${url(f)}: hreflang ${l} not returned by ${u}`);
  }
}
// internal links and anchors
let links = 0;
for (const f of files) {
  const base = new URL(url(f), ORIGIN);
  for (const [raw] of attr(html.get(f), /<(?:a|link|script|img)\b[^>]*?\s(?:href|src)="([^"]+)"/g)) {
    if (/^(mailto|tel|data):/.test(raw)) continue;
    const u = new URL(raw.replace(/&amp;/g, '&'), base); if (u.origin !== ORIGIN) continue;
    links++;
    const p = decodeURI(u.pathname), t = byUrl.get(p) || (fs.existsSync(path.join(OUT, p)) && fs.statSync(path.join(OUT, p)).isFile() ? p : null);
    if (!t) errors.push(`${url(f)}: broken link ${raw}`);
    else if (u.hash.length > 1 && ids.has(t) && !ids.get(t).has(decodeURIComponent(u.hash.slice(1)))) errors.push(`${url(f)}: missing anchor ${raw}`);
  }
}
// sitemap
const locs = attr(fs.readFileSync(path.join(OUT, 'sitemap.xml'), 'utf8'), /<loc>([^<]+)<\/loc>/g).map((m) => m[0].replace(ORIGIN, ''));
const indexable = files.filter((f) => f !== '404.html' && !/content="noindex/.test(html.get(f))).map(url);
for (const u of indexable) if (!locs.includes(u)) errors.push(`sitemap misses ${u}`);
for (const u of locs) if (!indexable.includes(u)) errors.push(`sitemap lists ${u}`);
// scripts: outside T.pl no Kraków in the translations every visitor downloads
const js = fs.readFileSync(path.join(OUT, 'assets', 'i18n.js'), 'utf8').replace(/^\s*(\/\/.*|\/\*[\s\S]*?\*\/)/gm, '').replace(/T\.pl = \{[\s\S]*?\n\};/, '');
if (n(js)) errors.push(`assets/i18n.js: ${n(js)} Kraków outside Polish`);

if (process.argv.includes('--json')) console.log(JSON.stringify({ rows, errors }));
else {
  const sum = {}; for (const r of rows) { const k = r.lang + ' ' + (/\/rose-/.test(r.page) ? 'variety pages' : r.page); const s = sum[k] ||= { pages: 0, total: 0, head: 0, text: 0, hidden: 0 }; s.pages++; for (const c of ['total', 'head', 'text', 'hidden']) s[c] += r[c]; }
  console.table(sum);
  console.log(`${files.length} pages, ${links} internal links, ${locs.length} sitemap URLs, ${errors.length} errors`);
  errors.slice(0, 40).forEach((e) => console.log('  ' + e));
  process.exitCode = errors.length ? 1 : 0;
}
