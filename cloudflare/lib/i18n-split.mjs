// Cuts assets/i18n.js into one script per language: English + that language + the unchanged code after the dictionaries.
// Throws as soon as the source no longer has the form this relies on.
import vm from 'node:vm';

export const LANGS = ['en', 'nl', 'pl', 'de', 'fr', 'es', 'it'];

const fail = (why) => { throw new Error(`i18n.js: ${why}`); };

// -> { en: source, nl: source, ... }
export function splitI18n(src) {
  const marker = '\nvar T = {};\n';
  const parts = src.split(marker);
  if (parts.length !== 2) fail('expected "var T = {};" exactly once');
  const head = parts[0].replace(/^\/\*[\s\S]*?\*\/\n/, '') + marker; // without the leading how-to comment
  const body = parts[1];

  const blocks = {};
  const next = /(?:\s|\/\/[^\n]*|\/\*[\s\S]*?\*\/)*(T\.([a-z]{2}) = \{\n)/y;
  let end = 0;
  for (let m; (m = next.exec(body));) {
    const lang = m[2], start = next.lastIndex - m[1].length;
    const close = body.indexOf('\n};\n', start);
    if (close < 0) fail(`dictionary ${lang} is not closed`);
    if (!LANGS.includes(lang) || blocks[lang]) fail(`unexpected dictionary ${lang}`);
    blocks[lang] = body.slice(start, close + 4);
    // each dictionary must stand on its own, so that leaving the others out changes nothing
    const defined = vm.runInNewContext(`var T = {};\n${blocks[lang]}Object.keys(T).join();`);
    if (defined !== lang) fail(`dictionary ${lang} also defines other languages`);
    end = next.lastIndex = close + 4;
  }
  const missing = LANGS.filter((l) => !blocks[l]);
  if (missing.length) fail(`dictionaries not found in one run: ${missing.join(', ')}`);
  const rest = body.slice(end);
  if (/\bT(\.(?!en\b)[a-z]{2}\b|\.en\s*=[^=]|\[\s*['"])/.test(rest)) fail('the code after the dictionaries names a language dictionary');

  return Object.fromEntries(LANGS.map((l) => {
    const out = head + '\n' + blocks.en + (l === 'en' ? '' : '\n' + blocks[l]) + rest;
    new vm.Script(out, { filename: `i18n.${l}.js` });
    return [l, out];
  }));
}

// Points a page at the script of its own language (<html lang>, default en, as in i18n.js).
export function useOwnLanguage(html, file) {
  const lang = ((html.match(/<html\b[^>]*?\slang="([^"]*)"/i) || [])[1] || 'en').slice(0, 2);
  const out = html.replace(/(<script\b[^>]*?\ssrc="(?:\.\.\/)*assets\/)i18n\.js"/g, (m, a) => {
    if (!LANGS.includes(lang)) fail(`${file} has the unknown language "${lang}"`);
    return `${a}i18n.${lang}.js"`;
  });
  if (/\ssrc\s*=\s*["']?(?:[^"'\s>]*\/)?i18n\.js/i.test(out)) fail(`${file} loads it in a form the build does not rewrite`);
  return out;
}
