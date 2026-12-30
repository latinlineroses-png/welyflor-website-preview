// Tests of the built site: node --test cloudflare/test/   (no packages, no network).
// The site is built once into a temporary folder, then every built page and css file is read.
//
// NOT covered here:
//  - addresses inside structured data (it is only checked to be valid JSON)
//  - fragment targets (#...)
//  - the language switcher (data-path, data-root)
//  - data-shop values
//  - anything that page scripts build or set. The one exception: the trade webshop address that the build writes
//    into assets/main.js is compared as text; what the script does with it is not checked.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { elements, cssUrls, headersFor } from './site/parse.mjs';

const ORIGIN = 'https://www.welyflor.com';
const LANGS = ['nl', 'pl', 'de', 'fr', 'es', 'it'];
// Every outside and webshop address that may appear in an HTML attribute. Add new ones here on purpose.
const ALLOWED = new Set([
  'https://eshops.kometsales.com/453081',
  'https://webshop.welyflor.com/Florishop/Account/Login?returnUrl=%2fFlorishop%2f',
  'https://bunch.welyflor.com/',
  'https://trade.welyflor.com/',
  'https://wa.me/593999214269',
  'https://autoriteitpersoonsgegevens.nl',
  'https://www.instagram.com/welyflor/',
  'https://www.linkedin.com/company/welyflor-ecuador/',
  'mailto:sales@welyflor.com',
  'mailto:verkoop@welyflor.com',
  'tel:+13863594166',
  'tel:+31207650005',
  'tel:+48514909019',
  'tel:+593999214269',
]);
// Kraków is on the Polish pages only (owner 2026-12-25): the same addresses in other languages are a short noindex notice
const KRAKOW = /(^|\/)(wholesale-roses-)?krakow\.html$/;
const notice = (file) => KRAKOW.test(file) && !file.startsWith('pl/');
const LINK_ATTRS = ['href', 'xlink:href', 'src', 'poster', 'srcset', 'imagesrcset'];
// an address anywhere inside another attribute (content, data-*, action, ...)
const ADDRESS = /[\\/]{2}|\b(https?|ftp|mailto|tel|sms|whatsapp|javascript|data):(?=\S)|^\s*www\.|\b(webshop|bunch|trade)\.welyflor\.|kometsales\./i;

const root = fs.realpathSync(fileURLToPath(new URL('../..', import.meta.url)));
const out = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'site-test-')));
test.after(() => fs.rmSync(out, { recursive: true, force: true }));
const env = { ...process.env, WF_OUT: path.relative(root, out) };
delete env.WF_APPS; // test the production build
execFileSync(process.execPath, [path.join(root, 'cloudflare', 'build.mjs')], { cwd: root, env, stdio: 'pipe' });

const files = new Set(fs.readdirSync(out, { recursive: true }).map((f) => f.split(path.sep).join('/'))
  .filter((f) => fs.statSync(path.join(out, f)).isFile())); // exact names: the server is case-sensitive
const read = (f) => fs.readFileSync(path.join(out, f), 'utf8');
const pretty = (f) => f.replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '');
const pages = [...files].filter((f) => f.endsWith('.html')).sort().map((file) => ({
  file,
  elements: elements(read(file)),
  // the 404 page is served at any depth, so its links are resolved from a deep address
  base: `${ORIGIN}/${file === '404.html' ? 'unknown/deeper/address' : pretty(file)}`,
}));
const content = pages.filter((p) => p.file !== '404.html');

function exists(pathname) {
  const p = decodeURIComponent(pathname).slice(1);
  if (p === '' || p.endsWith('/')) return files.has(`${p}index.html`);
  return files.has(p) || files.has(`${p}.html`) || files.has(`${p}/index.html`);
}
// an address on this site: the URL, or null for an outside one
function own(value, base) {
  const v = value.trim();
  const url = new URL(v, base);
  const local = /^[a-z][a-z0-9+.-]*:/i.test(v) ? v.startsWith(`${ORIGIN}/`) : !/^[\\/]{2}/.test(v);
  return local && url.origin === ORIGIN ? url : null;
}
const report = (problems) => assert.ok(!problems.length, `${problems.length} problem(s):\n${problems.slice(0, 30).join('\n')}`);

test('the build has pages', () => {
  assert.ok(files.has('index.html') && files.has('404.html'));
  assert.ok(content.length > 100, `only ${content.length} pages`);
});

test('every own href, src, srcset and poster leads to a file; outside addresses are on the list', () => {
  const problems = [];
  for (const p of pages) {
    for (const el of p.elements) {
      for (const [name, value] of el.attrs) {
        const at = `${p.file}: <${el.name} ${name}="${value}">`;
        if (LINK_ATTRS.includes(name)) {
          const values = name.endsWith('srcset') ? value.split(',').map((s) => s.trim().split(/\s+/)[0]) : [value];
          for (const v of values) {
            if (!v.trim()) { problems.push(`${at} is empty`); continue; }
            if (v.startsWith('#')) continue;
            const url = own(v, p.base);
            if (!url) { if (!ALLOWED.has(v)) problems.push(`${at} is not an allowed address`); }
            else if (!exists(url.pathname)) problems.push(`${at} has no file`);
          }
        } else if (name !== 'style' && ADDRESS.test(value) && !ALLOWED.has(value)) {
          if (!(value.startsWith(`${ORIGIN}/`) && !/\s/.test(value))) problems.push(`${at} is not an allowed address`);
        }
      }
    }
  }
  report(problems);
});

test('pictures in url() of style attributes, style blocks and css files exist', () => {
  const problems = [];
  const check = (css, base, where) => {
    for (const v of cssUrls(css)) {
      if (/^(data:|#)/i.test(v)) continue;
      const url = v && own(v, base);
      if (!url || !exists(url.pathname)) problems.push(`${where}: url(${v})`);
    }
  };
  for (const p of pages) {
    for (const el of p.elements) {
      if (el.attrs.has('style')) check(el.attrs.get('style'), p.base, p.file);
      if (el.name === 'style') check(el.text, p.base, p.file);
    }
  }
  for (const f of files) if (f.endsWith('.css')) check(read(f), `${ORIGIN}/${f}`, f);
  report(problems);
});

test('canonical is the page itself; the 7 languages and x-default link to each other', () => {
  const problems = [];
  for (const p of content) {
    const links = (rel) => p.elements.filter((el) => el.name === 'link' && (el.attrs.get('rel') || '').toLowerCase().split(/\s+/).includes(rel));
    const canonical = links('canonical').map((el) => el.attrs.get('href'));
    if (canonical.join() !== `${ORIGIN}/${pretty(p.file)}`) problems.push(`${p.file}: canonical ${canonical.join(', ') || 'missing'}`);
    const [first, ...rest] = p.file.split('/');
    const name = LANGS.includes(first) ? rest.join('/') : p.file;
    const expected = (KRAKOW.test(name) ? (notice(p.file) ? [] : [['pl', p.file]]) : [['en', name], ...LANGS.map((l) => [l, `${l}/${name}`]), ['x-default', name]])
      .map(([lang, f]) => `${lang} ${ORIGIN}/${pretty(f)}`).sort();
    const actual = links('alternate').filter((el) => el.attrs.has('hreflang')).map((el) => `${el.attrs.get('hreflang')} ${el.attrs.get('href')}`).sort();
    if (actual.join('\n') !== expected.join('\n')) problems.push(`${p.file}: language links are ${actual.join(' | ') || 'missing'}`);
  }
  report(problems);
});

test('structured data is valid JSON', () => {
  const problems = [];
  for (const p of pages) {
    for (const el of p.elements) {
      if (el.name !== 'script' || (el.attrs.get('type') || '').trim().toLowerCase() !== 'application/ld+json') continue;
      try { JSON.parse(el.text); } catch (e) { problems.push(`${p.file}: ${e.message}`); }
    }
  }
  report(problems);
});

test('only the 404 page and the Kraków notices are noindex, in its HTML and in _headers for the live address', () => {
  const hidden = /\b(noindex|none)\b/i;
  const tagged = pages.filter((p) => p.elements.some((el) => el.name === 'meta'
    && /^(robots|googlebot(-news)?|bingbot)$/i.test(el.attrs.get('name') || '') && hidden.test(el.attrs.get('content') || '')));
  assert.deepEqual(tagged.map((p) => p.file), pages.map((p) => p.file).filter((f) => f === '404.html' || notice(f)));
  const headers = read('_headers');
  report(content.filter((p) => headersFor(headers, p.base).some((h) => /^x-robots-tag\s*:/i.test(h) && hidden.test(h.slice(h.indexOf(':') + 1))))
    .map((p) => `${p.file}: noindex from _headers`));
});

test('Kraków: no claim of stock, delivery or a webshop; other languages do not mention it', () => {
  const result = spawnSync(process.execPath, [path.join(root, 'cloudflare', 'test', 'krakow-check.mjs'), out], { encoding: 'utf8' });
  assert.equal(result.status, 0, result.stdout.slice(-3000));
  // phrases that said there is stock or delivery in Kraków now (the pages that name Kraków are the Polish ones)
  const claims = /magazyn\w* w Krakowie|Magazyn Kraków|z Krakowa|w Miami, Amsterdamie i Krakowie|Sklep Kraków|Amsterdam · Kraków/i;
  report(pages.filter((p) => claims.test(read(p.file))).map((p) => `${p.file}: ${read(p.file).match(claims)[0]}`));
  assert.doesNotMatch(read('assets/i18n.js'), claims);
  assert.doesNotMatch(read('llms.txt'), /krak[oó]w/i);
  for (const [url] of read('llms.txt').matchAll(/https:\/\/www\.welyflor\.com[^)\s]*/g)) assert.ok(exists(new URL(url).pathname), `llms.txt: ${url}`);
});

test('old addresses go to a page about the same thing', () => {
  const rules = new Map(read('_redirects').split('\n').filter((l) => l.startsWith('/')).map((l) => l.split(' ')));
  for (const from of ['/become-a-distributor', '/become-a-distributor/']) assert.equal(rules.get(from), '/roses-for-wholesalers');
  assert.ok(files.has('contact.html') && !rules.has('/contact') && !rules.has('/contact/')); // Pages: /contact/ -> /contact
  assert.equal(rules.get('/en/'), '/');
});

test('Trade buttons have their real address in the HTML', () => {
  const problems = [];
  for (const p of pages) for (const el of p.elements) if (el.attrs.get('data-shop') === 'trade' && el.attrs.get('href') !== 'https://trade.welyflor.com/') problems.push(`${p.file}: ${el.attrs.get('href')}`);
  report(problems);
});

test('the build writes the trade webshop address into main.js', () => {
  const shops = read('assets/main.js').match(/^.*\bvar SHOPS\s*=.*$/m);
  assert.ok(shops, 'SHOPS line not found in assets/main.js');
  assert.equal(shops[0].match(/\btrade:\s*'([^']*)'/)?.[1], 'https://trade.welyflor.com/');
});
