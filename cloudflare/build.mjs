#!/usr/bin/env node
// Cloudflare Pages build for www.welyflor.com (production) and *.pages.dev (preview).
//
//   Build command:          node cloudflare/build.mjs
//   Build output directory: dist
//   Root directory:         (repository root)      Functions: ./functions (picked up automatically)
//
// What it does (no npm packages needed, Node >= 18):
//  1. copies the static site (this repository minus tooling) to dist/
//  2. removes the GitHub-Pages-preview <meta name="robots" content="noindex, nofollow"> (production must be indexable;
//     *.pages.dev previews get X-Robots-Tag: noindex from _headers instead)
//  3. rewrites own URLs to the form Cloudflare Pages serves (it 308-redirects /x.html -> /x and /index.html -> /):
//     canonical, hreflang, og:url, JSON-LD, sitemap and relative links, so Google never sees a redirecting canonical
//  4. writes robots.txt, sitemap.xml (from the pages' own canonical + hreflang tags), _headers, _redirects
//     (old WordPress URLs, target checked to exist, else a safe fallback), _routes.json and 404.html
// The source files are never modified. Re-run is idempotent (dist/ is deleted first).
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import crypto from 'node:crypto';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const CF = path.join(ROOT, 'cloudflare');
const OUT = path.join(ROOT, process.env.WF_OUT || 'dist');
const ORIGIN = 'https://www.welyflor.com';
const SKIP = new Set(['.git', '.github', '.nojekyll', 'cloudflare', 'functions', 'dist', 'node_modules', 'README.md', 'robots.txt',
  'sitemap.xml', '.htaccess', 'send.php', 'geo.php', 'tools', 'REVIEW.md', '.DS_Store', 'package.json', 'package-lock.json', 'wrangler.toml', '.dev.vars', '.wrangler', '.gitignore']);

const log = (...a) => console.log('[build]', ...a);
fs.rmSync(OUT, { recursive: true, force: true });

// 1. copy
function copyDir(src, dst, top) {
  fs.mkdirSync(dst, { recursive: true });
  for (const e of fs.readdirSync(src, { withFileTypes: true })) {
    if ((top && SKIP.has(e.name)) || e.name === '.DS_Store' || e.name.startsWith('.dev.vars')) continue;
    const s = path.join(src, e.name), d = path.join(dst, e.name);
    if (e.isDirectory()) copyDir(s, d, false); else fs.copyFileSync(s, d);
  }
}
copyDir(ROOT, OUT, true);
copyDir(path.join(CF, 'fonts'), path.join(OUT, 'assets', 'fonts'), false);

// 2 + 3. HTML rewrites
const htmlFiles = [];
(function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (e.name.endsWith('.html')) htmlFiles.push(p); } })(OUT);

// body text font (Manrope latin), preloaded to avoid the layout shift when it arrives (Lighthouse CLS)
const BODY_FONT = fs.readdirSync(path.join(CF, 'fonts')).find((f) => /^manrope-normal-latin-[^e]/.test(f));
// headline fonts: late arrival moved the text on pages that open with a big title (CLS 0.225 on the Miami page)
const HEAD_FONTS = fs.readdirSync(path.join(CF, 'fonts')).filter((f) => /^instrumentserif-(normal|italic)-latin-[^e]/.test(f)).sort();
const pretty = (u) => u.replace(/(^|\/)index\.html(?=$|[#?])/, '$1').replace(/\.html(?=$|[#?])/, '');
// Where the website's app buttons point. WF_APPS=staging (test site new.welyflor.com) -> staging hosts; default = production.
const APPS = process.env.WF_APPS === 'staging'
  ? { bunch: 'https://staging-bunch.welyflor.com/', trade: 'https://staging-trade.welyflor.com/' }
  : { bunch: 'https://bunch.welyflor.com/', trade: 'https://trade.welyflor.com/' };
{
  const mj = path.join(OUT, 'assets', 'main.js');
  if (fs.existsSync(mj)) fs.writeFileSync(mj, fs.readFileSync(mj, 'utf8').replace(/trade: ''/, `trade: '${APPS.trade}'`));
}
// cache busting: Cloudflare's edge keeps assets for hours, so each own .js/.css link gets ?v=<content hash>
const VER = {};
// variety photos keep their file name when they get a new crop, so they carry ?v=<content hash> too (pages + catalog.js)
const PHOTO = {};
const CATALOG = path.join(OUT, 'assets', 'img', 'catalog');
for (const n of fs.readdirSync(CATALOG)) PHOTO[n] = crypto.createHash('sha256').update(fs.readFileSync(path.join(CATALOG, n))).digest('hex').slice(0, 10);
const photoVer = (s) => s.replace(/("(?:\.\.\/)*assets\/img\/catalog\/)([a-z0-9-]+\.jpg)"/g, (m, a, n) => PHOTO[n] ? `${a}${n}?v=${PHOTO[n]}"` : m);
{
  const cj = path.join(OUT, 'assets', 'catalog.js');
  fs.writeFileSync(cj, photoVer(fs.readFileSync(cj, 'utf8')));
}
for (const n of fs.readdirSync(path.join(OUT, 'assets'))) {
  if (/\.(js|css)$/.test(n)) VER[n] = crypto.createHash('sha256').update(fs.readFileSync(path.join(OUT, 'assets', n))).digest('hex').slice(0, 10);
}
let stripped = 0;
for (const f of htmlFiles) {
  let h = fs.readFileSync(f, 'utf8');
  const before = h.length;
  h = h.replace(/[ \t]*<meta name="robots" content="noindex, nofollow">\r?\n?/g, '');
  if (h.length !== before) stripped++;
  h = h.replace(/[ \t]*<!--\/?pl-(?:only|body)[^>]*-->\r?\n?/g, ''); // empty Poland markers
  h = h.split('https://bunch.welyflor.com/').join(APPS.bunch);
  // self-hosted fonts instead of Google Fonts (no visitor IP to Google: GDPR, LG Muenchen 3 O 17493/20)
  const up = '../'.repeat(path.relative(OUT, f).split(path.sep).length - 1);
  h = h.replace(/[ \t]*<link rel="preconnect" href="https:\/\/fonts\.(googleapis|gstatic)\.com"( crossorigin(="")?)?>\r?\n?/g, '')
       .replace(/<link href="https:\/\/fonts\.googleapis\.com\/css2[^"]*" rel="stylesheet">/g, `<link rel="preload" href="${up}assets/fonts/${BODY_FONT}" as="font" type="font/woff2" crossorigin>\n<link rel="stylesheet" href="${up}assets/fonts/fonts.css">`);
  if (h.includes('class="page-hero"')) {
    const h1 = (h.match(/<h1[\s\S]*?<\/h1>/) || [''])[0];
    const need = HEAD_FONTS.filter((n) => n.includes('-normal-') || h1.includes('<em>'));
    h = h.replace(`<link rel="stylesheet" href="${up}assets/fonts/fonts.css">`, (m) => need.map((n) => `<link rel="preload" href="${up}assets/fonts/${n}" as="font" type="font/woff2" crossorigin>\n`).join('') + m);
  }
  // the Trade buttons have their real address in the HTML too (assets/main.js sets the same one), so crawlers can follow them
  h = h.replace(/href="[^"]*#welyflor-trade"([^>]*?) data-shop="trade"/g, `href="${APPS.trade}" target="_blank" rel="noopener"$1 data-shop="trade"`);
  // absolute own URLs (canonical, hreflang, og:url, JSON-LD, language links)
  h = h.replace(/https:\/\/www\.welyflor\.com\/([A-Za-z0-9_\-\/]*?(?:index)?\.html)(?=[#?"'\s<\\])/g, (m, p) => ORIGIN + '/' + pretty(p));
  // relative links/attributes to own pages: href="catalog.html", href="../index.html#x", data-path="catalog.html"
  h = h.replace(/(\s(?:href|data-path)=")((?:\.\.\/)?[a-z0-9\-\/]*?\.html)([#?][^"]*)?"/gi, (m, a, p, rest) => {
    if (/^[a-z]+:/i.test(p)) return m;
    if (a.includes('data-path')) return m; // keep: assets/i18n.js treats 'index.html' specially; Pages redirects the rest
    const q = pretty(p) || './'; // index.html -> ./ , ../index.html -> ../ , catalog.html -> catalog
    return a + q + (rest || '') + '"';
  });
  h = h.replace(/(\s(?:src|href)=")((?:\.\.\/)*assets\/)([a-z0-9._-]+\.(?:js|css))"/gi, (m, a, dir, n) => VER[n] ? `${a}${dir}${n}?v=${VER[n]}"` : m);
  h = photoVer(h);
  fs.writeFileSync(f, h);
}
log(`${htmlFiles.length} HTML files, preview noindex meta removed from ${stripped}`);

// 404 page (own file; Pages serves /404.html with status 404 for every unknown path)
fs.copyFileSync(path.join(CF, '404.html'), path.join(OUT, '404.html'));

// 4a. robots.txt
fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /send.php\nDisallow: /geo.php\n\nSitemap: ${ORIGIN}/sitemap.xml\n`);

// 4b. sitemap.xml from each page's canonical + hreflang (only indexable pages that are canonical to themselves)
let lastmod;
try { lastmod = execSync('git log -1 --format=%cs', { cwd: ROOT }).toString().trim(); } catch { lastmod = ''; }
if (!/^\d{4}-\d{2}-\d{2}$/.test(lastmod)) lastmod = new Date().toISOString().slice(0, 10);
// day each page's own text last changed (written by tools/seo-pages.mjs); the last commit is the fallback
let pageDay = {};
try { pageDay = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools', 'lastmod.json'), 'utf8')); } catch { /* fallback */ }
const entries = [];
for (const f of htmlFiles) {
  const rel = path.relative(OUT, f).split(path.sep).join('/');
  if (rel === '404.html') continue;
  const h = fs.readFileSync(f, 'utf8');
  if (/<meta name="robots" content="[^"]*noindex/i.test(h)) continue;
  const canon = (h.match(/<link rel="canonical" href="([^"]+)"/) || [])[1];
  if (!canon) continue;
  const self = ORIGIN + '/' + pretty(rel);
  if (canon !== self) continue; // a page that names another URL as canonical is not listed
  const alts = [...h.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map((m) => [m[1], m[2]]);
  // variety pages: their photo, for Google Images
  const photo = (h.match(/<div class="seo-var">\s*<img src="(?:\.\.\/)*(assets\/[^"]+)"/) || [])[1];
  entries.push({ loc: canon, alts, photo, day: (pageDay[rel] || [])[1] || lastmod, home: /\/(index\.html)?$/.test(rel) || rel === 'index.html' });
}
entries.sort((a, b) => (b.home - a.home) || a.loc.localeCompare(b.loc));
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
fs.writeFileSync(path.join(OUT, 'sitemap.xml'),
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n' +
  entries.map((e) => `<url><loc>${esc(e.loc)}</loc><lastmod>${e.day}</lastmod>` +
    e.alts.map(([l, u]) => `\n  <xhtml:link rel="alternate" hreflang="${l}" href="${esc(u)}"/>`).join('') +
    (e.photo ? `\n  <image:image><image:loc>${ORIGIN}/${esc(e.photo)}</image:loc></image:image>` : '') + '</url>').join('\n') + '\n</urlset>\n');
log(`sitemap.xml: ${entries.length} URLs`);

// 4b2. llms.txt: short plain-text guide to the site for AI assistants (public facts and links only)
if (fs.existsSync(path.join(CF, 'llms.txt'))) fs.copyFileSync(path.join(CF, 'llms.txt'), path.join(OUT, 'llms.txt'));

// 4c. _headers (static assets only; the Functions set their own headers)
fs.copyFileSync(path.join(CF, '_headers'), path.join(OUT, '_headers'));

// 4d. _redirects from cloudflare/redirects.txt: "old-path  new-path  [fallback]" ; target must exist in dist
const exists = (p) => {
  const clean = p.replace(/[#?].*$/, '');
  if (clean === '/' ) return true;
  const rel = clean.replace(/^\//, '');
  return fs.existsSync(path.join(OUT, rel + '.html')) || fs.existsSync(path.join(OUT, rel, 'index.html')) || fs.existsSync(path.join(OUT, rel));
};
const lines = ['# Generated by cloudflare/build.mjs from cloudflare/redirects.txt - old WordPress URLs (welyflor.com) -> new site'];
let nStatic = 0, nFallback = 0;
for (const raw of fs.readFileSync(path.join(CF, 'redirects.txt'), 'utf8').split('\n')) {
  const l = raw.replace(/#(?![a-z]).*$/, '').trim(); // a '#' followed by a letter is a fragment (/#farm), not a comment
  if (!l) continue;
  const [from, to] = l.split(/\s+/);
  const options = to.split('|');
  const target = options.find(exists);
  if (!target) throw new Error(`redirect target missing: ${from} -> ${to}`);
  if (target !== options[0]) nFallback++;
  const forms = from.includes('*') ? [from] : [...new Set([from, from.endsWith('/') ? from.slice(0, -1) : from + '/'])];
  for (const f of forms) { if (f) { lines.push(`${f} ${target} 301`); nStatic++; } }
}
// Static rules must come before any splat/placeholder rule: Pages counts every rule after the first splat as
// "dynamic" (max 100) and silently skips the rest. Keep relative order inside each group.
const isDyn = (r) => /[*:]/.test(r.split(' ')[0]);
const ordered = [lines[0], ...lines.slice(1).filter((r) => !isDyn(r)), ...lines.slice(1).filter(isDyn)];
if (ordered.filter(isDyn).length > 100 || ordered.length - 1 > 2100) throw new Error('_redirects over the Pages limits');
fs.writeFileSync(path.join(OUT, '_redirects'), ordered.join('\n') + '\n');
log(`_redirects: ${nStatic} rules (${nFallback} old products no longer in the catalog -> fallback)`);

// 4e. _routes.json: only the two Functions are invoked; every static request stays free and unlimited
fs.writeFileSync(path.join(OUT, '_routes.json'), JSON.stringify({ version: 1, include: ['/send.php', '/geo.php'], exclude: [] }, null, 2) + '\n');

// sanity: Pages limits (20,000 files, 25 MiB per file on the Free plan)
let n = 0, big = [];
(function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else { n++; const s = fs.statSync(p).size; if (s > 25 * 1024 * 1024) big.push(p); } } })(OUT);
if (n > 20000 || big.length) throw new Error(`Pages limits exceeded: ${n} files, too big: ${big.join(', ')}`);
log(`dist ready: ${n} files (limit 20,000), largest file under 25 MiB`);
