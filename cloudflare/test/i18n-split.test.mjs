import test from 'node:test';
import assert from 'node:assert';
import fs from 'node:fs';
import vm from 'node:vm';
import { LANGS, splitI18n, useOwnLanguage } from '../lib/i18n-split.mjs';

const SRC = fs.readFileSync(new URL('../../assets/i18n.js', import.meta.url), 'utf8');
const dictionaries = (js) => vm.runInNewContext(`${js.slice(js.indexOf('var T = {};'), js.indexOf('// ----'))}; JSON.stringify(T)`);

test('each language script holds English and its own texts, unchanged', () => {
  const all = JSON.parse(dictionaries(SRC));
  const out = splitI18n(SRC);
  for (const lang of LANGS) {
    const own = JSON.parse(dictionaries(out[lang]));
    assert.deepStrictEqual(own, lang === 'en' ? { en: all.en } : { en: all.en, [lang]: all[lang] });
    assert.ok(out[lang].endsWith(SRC.slice(SRC.indexOf('// ----'))));
  }
});

test('a changed form of i18n.js stops the build', () => {
  for (const bad of [
    SRC.replace('var T = {};', 'const T = {};'),
    SRC.replace('T.fr = {', 'T.fr={'),
    SRC.replace('T.fr = {', 'var x = 1;\nT.fr = {'),
    SRC.replace('\n};\n\nT.pl', '\n} ;\n\nT.pl'),
    SRC.replace('var MAIN', "T.de.x = 'y';\nvar MAIN"),
  ]) assert.throws(() => splitI18n(bad));
});

test('a page gets the script of its own language', () => {
  const page = (lang, src) => `<html lang="${lang}"><script src="${src}"></script>`;
  assert.strictEqual(useOwnLanguage(page('de', '../assets/i18n.js'), 'a'), page('de', '../assets/i18n.de.js'));
  assert.strictEqual(useOwnLanguage(page('en', 'assets/privacy-i18n.js'), 'a'), page('en', 'assets/privacy-i18n.js'));
  assert.throws(() => useOwnLanguage(page('pt', 'assets/i18n.js'), 'a'));
  assert.throws(() => useOwnLanguage(page('de', '/assets/i18n.js'), 'a'));
});
