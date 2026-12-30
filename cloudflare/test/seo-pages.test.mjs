// The buyer pages of tools/seo-content.mjs: present, listed in the sitemap, linked, and every variety page in the length table.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { BUYER, CONTACT } from '../../tools/buyer-content.mjs';
import { GROUPS, GUIDE, STEMS, groupFile } from '../../tools/seo-content.mjs';

const DIST = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..', process.env.WF_OUT || 'dist');
const read = (f) => fs.readFileSync(path.join(DIST, f), 'utf8');
const LANGS = ['', 'nl/', 'pl/', 'de/', 'fr/', 'es/', 'it/'];
const bare = (f) => f.replace(/\.html$/, '');

test('buyer pages exist in every language, are in the sitemap and are linked from the catalog', () => {
  const sitemap = read('sitemap.xml');
  for (const lang of LANGS) {
    const catalog = read(`${lang}catalog.html`);
    for (const f of [GUIDE, STEMS, ...GROUPS.map(groupFile), ...Object.values(BUYER)]) {
      const html = read(lang + f);
      assert.equal((html.match(/<h1/g) || []).length, 1, `${lang}${f}: one h1`);
      assert.doesNotMatch(html.replace(/<script[\s\S]*?<\/script>/g, ''), /\{\w+\}|undefined/, `${lang}${f}: unfilled text`);
      assert.ok(sitemap.includes(`<loc>https://www.welyflor.com/${lang}${bare(f)}</loc>`), `${lang}${f}: not in the sitemap`);
      assert.ok(catalog.includes(`href="${bare(f)}"`), `${lang}${f}: not linked from the catalog`);
    }
  }
});

test('contact page: the offices and the same form as the home page, in every language', () => {
  for (const lang of LANGS) {
    const html = read(`${lang}${CONTACT}`), form = (h) => h.match(/<form class="form js-mailform" id="contactForm"[\s\S]*?<\/form>/)[0];
    assert.equal((html.match(/<h1/g) || []).length, 1);
    assert.equal(form(html), form(read(`${lang}index.html`)));
    assert.ok(html.includes('value="FOBUIO"') && read(`${lang}fob-quito-roses.html`).includes('href="contact?market=FOBUIO"'));
    assert.ok(read('sitemap.xml').includes(`<loc>https://www.welyflor.com/${lang}contact</loc>`));
  }
});

test('the stem length table links every variety page', () => {
  const varieties = fs.readdirSync(DIST).filter((f) => /^rose-.*\.html$/.test(f)).map(bare);
  assert.ok(varieties.length > 50);
  const table = read(STEMS);
  assert.deepEqual(varieties.filter((v) => !table.includes(`href="${v}"`)), []);
});
