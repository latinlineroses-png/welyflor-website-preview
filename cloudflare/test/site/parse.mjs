// Small readers for the built HTML, CSS and _headers files (no packages). Nothing runs on import.
const NAMED = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00a0', colon: ':', sol: '/', period: '.', num: '#', quest: '?', Tab: '\t', NewLine: '\n' };

export const decode = (s) => s.replace(/&(?:#[xX]([0-9a-fA-F]+);?|#(\d+);?|([a-zA-Z]+);)/g, (m, hex, dec, name) => {
  if (name) return Object.hasOwn(NAMED, name) ? NAMED[name] : m;
  const code = parseInt(hex || dec, hex ? 16 : 10);
  return code <= 0x10ffff ? String.fromCodePoint(code) : m;
});

// All start tags with decoded attributes; script and style elements also carry their raw text. Comments are skipped.
export function elements(html) {
  const found = [];
  const tag = /<!--[\s\S]*?(?:-->|$)|<([a-zA-Z][^\s/>]*)((?:[^>"']|"[^"]*"|'[^']*')*)>/g;
  let m;
  while ((m = tag.exec(html))) {
    if (!m[1]) continue;
    const el = { name: m[1].toLowerCase(), attrs: new Map(), text: '' };
    for (const a of m[2].matchAll(/([^\s"'=<>/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g)) {
      const key = a[1].toLowerCase();
      if (!el.attrs.has(key)) el.attrs.set(key, decode(a[2] ?? a[3] ?? a[4] ?? '')); // browsers keep the first one
    }
    if (el.name === 'script' || el.name === 'style') {
      const end = new RegExp(`</${el.name}(?=[\\s/>])`, 'ig');
      end.lastIndex = tag.lastIndex;
      const stop = end.exec(html)?.index ?? html.length;
      el.text = html.slice(tag.lastIndex, stop);
      tag.lastIndex = stop;
    }
    found.push(el);
  }
  return found;
}

export const cssUrls = (css) => [...css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/url\(\s*(?:"((?:\\.|[^"\\])*)"|'((?:\\.|[^'\\])*)'|([^)]*?))\s*\)/gi)]
  .map((m) => m[1] ?? m[2] ?? m[3]);

// The header lines of every _headers rule that applies to the address. "*" is a splat, ":name" a placeholder.
export function headersFor(file, address) {
  const url = new URL(address);
  const applied = [];
  let matches = false;
  for (const line of file.split(/\r?\n/)) {
    if (!line.trim() || line.trim().startsWith('#')) continue;
    if (/^\s/.test(line)) { if (matches) applied.push(line.trim()); continue; }
    const rule = line.trim();
    const absolute = /^https?:\/\//.test(rule);
    const source = rule.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/:[A-Za-z]\w*/g, absolute ? '[^/.]+' : '[^/]+');
    matches = new RegExp(`^${source}$`).test(absolute ? url.href : url.pathname);
  }
  return applied;
}
