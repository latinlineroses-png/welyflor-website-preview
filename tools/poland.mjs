// Kraków is promoted on the Polish pages only (owner 2026-12-25). Shared by prerender.mjs and seo-pages.mjs.
// - /pl/krakow and /pl/wholesale-roses-krakow are the real pages (Polish, indexed, stable addresses).
// - The same addresses in the other languages stay alive as a short notice with a link to the Polish page: noindex,
//   not in the sitemap, no hreflang.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const TOOLS = path.dirname(fileURLToPath(import.meta.url));
const SITE = (process.env.WF_SITE || 'https://www.welyflor.com/').replace(/\/?$/, '/');
const LANGS = ['en', 'nl', 'pl', 'de', 'fr', 'es', 'it'];
const urlOf = (lang, file) => SITE + (lang === 'en' ? '' : lang + '/') + (file === 'index.html' ? '' : file);
const frag = Object.fromEntries([...fs.readFileSync(path.join(TOOLS, 'krakow-pl.fragments.html'), 'utf8')
  .matchAll(/<!--frag:([a-z-]+)-->([\s\S]*?)<!--\/frag-->/g)].map((m) => [m[1], m[2]]));

export const PL_ONLY = (file) => /^(wholesale-roses-)?krakow\.html$/.test(file);
const alts = (file) => (PL_ONLY(file) ? [['pl', urlOf('pl', file)]] : [...LANGS.map((l) => [l, urlOf(l, file)]), ['x-default', urlOf('en', file)]]);
export const altLinks = (lang, file) => (PL_ONLY(file) && lang !== 'pl' ? [] : alts(file)).map(([l, u]) => `<link rel="alternate" hreflang="${l}" href="${u}">`).join('\n');
export const sitemapAlts = (file) => alts(file).map(([l, u]) => `  <xhtml:link rel="alternate" hreflang="${l}" href="${u}"/>`).join('\n') + '</url>';
// Fills the <!--pl-only:x--> markers (Polish pages) and marks the page as the Polish market (4 market cards in the hero).
export const fillMarkers = (html) => html.replace(/<!--pl-only:([a-z-]+)-->/g, (m, k) => {
  if (frag[k] == null) throw new Error('no Polish text for marker ' + k);
  return frag[k];
}).replace(/<html /, '<html data-market="pl" ');
export const plBody = (html) => html.replace(/<!--pl-body:[\s\S]*?<!--\/pl-body-->/, () => fs.readFileSync(path.join(TOOLS, 'krakow-pl.body.html'), 'utf8'));
// Kraków pages: language switch goes to the home page of the other language; outside Polish also noindex.
export function noticeAttrs(html, lang, file) {
  html = html.replace(/<meta name="robots" content="noindex, follow">\n?/, '').replace(/ data-pl-only(="")?/, '');
  if (!PL_ONLY(file)) return html;
  html = html.replace(/<html /, '<html data-pl-only ');
  if (lang === 'pl') return html;
  return html.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n<meta name="robots" content="noindex, follow">')
    .replace('<body data-page="krakow">', '<body data-page="poland">');
}
