// More tests of the built site: the language switcher, #fragments, structured-data addresses, data-shop and the
// language of page links. Run with: node --test cloudflare/test/   (no packages, no network).
//
// NOT covered here or in site.test.mjs (this list replaces the one at the top of that file):
//  - anything that page scripts build or set, such as the links of the language switcher. The exceptions: the keys of
//    SHOPS in the built main.js are compared with data-shop, and site.test.mjs compares the trade webshop address there
//    as text. What the scripts do with these values is not checked.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { elements } from './site/parse.mjs';

const ORIGIN = 'https://www.welyflor.com';
const LANGS = ['nl', 'pl', 'de', 'fr', 'es', 'it'];
// Ids that no HTML has because a page script creates them. None is linked to today. Add one only with the script
// that creates it.
const SCRIPT_IDS = new Set([]);
// Every outside address that may appear in structured data. Add new ones here on purpose.
const OUTSIDE_DATA = new Set([
  'https://schema.org',
  'https://www.instagram.com/welyflor/',
  'https://www.linkedin.com/company/welyflor-ecuador/',
]);

const root = fs.realpathSync(fileURLToPath(new URL('../..', import.meta.url)));
const out = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'site-links-test-')));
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
const langOf = (file) => LANGS.find((l) => file.startsWith(`${l}/`)) || '';

// the file that the server sends for this path, if there is one
function fileFor(pathname) {
  const p = decodeURIComponent(pathname).slice(1);
  const names = p === '' || p.endsWith('/') ? [`${p}index.html`] : [p, `${p}.html`, `${p}/index.html`];
  return names.find((f) => files.has(f));
}
// an address on this site: the URL, or null for an outside one
function own(value, base) {
  const v = value.trim();
  const url = new URL(v, base);
  const local = /^[a-z][a-z0-9+.-]*:/i.test(v) ? v.startsWith(`${ORIGIN}/`) : !/^[\\/]{2}/.test(v);
  return local && url.origin === ORIGIN ? url : null;
}
const report = (problems) => assert.ok(!problems.length, `${problems.length} problem(s):\n${problems.slice(0, 30).join('\n')}`);

test('the language switcher knows the page name and the way to the site root', () => {
  assert.ok(content.length > 100, `only ${content.length} pages`);
  const problems = [];
  for (const p of content) {
    const html = p.elements.find((el) => el.name === 'html');
    if (!html) { problems.push(`${p.file}: no <html>`); continue; }
    const name = langOf(p.file) ? p.file.slice(langOf(p.file).length + 1) : p.file;
    const dataPath = html.attrs.get('data-path') || 'index.html';
    if (dataPath !== name) problems.push(`${p.file}: data-path is ${dataPath}, not ${name}`);
    // the script puts data-root directly in front of the language folder, so it is '' or ends in a slash
    const dataRoot = html.attrs.get('data-root') || '';
    const up = '../'.repeat(p.file.split('/').length - 1);
    if (dataRoot !== up && dataRoot !== '/') problems.push(`${p.file}: data-root is "${dataRoot}", not "${up}"`);
  }
  report(problems);
});

test('every #fragment in an own href has its id or name on the target page', () => {
  const anchors = new Map();
  const anchorsOf = (file) => {
    if (!anchors.has(file)) {
      anchors.set(file, new Set(elements(read(file))
        .flatMap((el) => [el.attrs.get('id'), el.name === 'a' ? el.attrs.get('name') : undefined])));
    }
    return anchors.get(file);
  };
  const problems = [];
  for (const p of pages) {
    for (const el of p.elements) {
      for (const attr of ['href', 'xlink:href']) {
        const value = el.attrs.get(attr)?.trim();
        if (!value?.includes('#')) continue;
        // a bare #fragment stays on this page, at whatever address it is served
        const url = value.startsWith('#') ? new URL(value, p.base) : own(value, p.base);
        if (!url || url.hash.length < 2) continue; // outside, or just "#": the top of the page
        const id = decodeURIComponent(url.hash.slice(1));
        const target = value.startsWith('#') ? p.file : fileFor(url.pathname);
        if (SCRIPT_IDS.has(id) || (target && anchorsOf(target).has(id))) continue;
        problems.push(`${p.file}: <${el.name} ${attr}="${value}"> has no target`);
      }
    }
  }
  report(problems);
});

test('addresses in structured data lead to a file; outside addresses are on the list', () => {
  const strings = (v) => (typeof v === 'string' ? [v] : Object.values(v ?? {}).flatMap(strings));
  const problems = [];
  for (const p of pages) {
    for (const el of p.elements) {
      if (el.name !== 'script' || (el.attrs.get('type') || '').trim().toLowerCase() !== 'application/ld+json') continue;
      for (const text of strings(JSON.parse(el.text))) {
        for (const [found] of text.matchAll(/(?:(?:https?:)?\/\/|mailto:|tel:)[^\s"'<>]+/gi)) {
          const address = found.replace(/[.,;:!?)]+$/, '');
          if (address === ORIGIN || address.startsWith(`${ORIGIN}/`)) {
            if (!fileFor(new URL(address).pathname)) problems.push(`${p.file}: ${address} has no file`);
          } else if (!OUTSIDE_DATA.has(address)) problems.push(`${p.file}: ${address} is not an allowed address`);
        }
      }
    }
  }
  report(problems);
});

test('every data-shop value is a shop in the built main.js', () => {
  const literal = read('assets/main.js').match(/\bvar SHOPS\s*=\s*(\{[^\n]*\})\s*;/);
  assert.ok(literal, 'SHOPS not found in assets/main.js');
  const shops = vm.runInNewContext(`(${literal[1]})`);
  const problems = [];
  for (const p of pages) {
    for (const el of p.elements) {
      const shop = el.attrs.get('data-shop');
      if (shop !== undefined && !Object.hasOwn(shops, shop)) problems.push(`${p.file}: unknown data-shop="${shop}"`);
    }
  }
  report(problems);
});

test('page links in a language folder stay in that language', () => {
  const problems = [];
  for (const p of content.filter((page) => langOf(page.file))) {
    // the language links in the head are <link> elements, so they are not looked at here
    for (const el of p.elements.filter((e) => e.name === 'a' || e.name === 'area')) {
      for (const attr of ['href', 'xlink:href']) {
        const value = el.attrs.get(attr);
        const url = value && own(value, p.base);
        const target = url && fileFor(url.pathname);
        if (/krakow\.html$/.test(p.file) && target === `pl/${p.file.slice(3)}`) continue; // the notice links to the Polish page
        if (target?.endsWith('.html') && langOf(target) !== langOf(p.file)) {
          problems.push(`${p.file}: <${el.name} ${attr}="${value}"> leaves the language`);
        }
      }
    }
  }
  report(problems);
});
