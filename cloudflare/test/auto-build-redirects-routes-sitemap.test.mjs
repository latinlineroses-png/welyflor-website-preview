// What cloudflare/build.mjs writes besides the page text: redirects, routes, robots.txt, sitemap and ?v= cache busting.
// The build runs unchanged in a temporary copy with a tiny invented site, so every rule can be forced.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const BUILD = fileURLToPath(new URL('../build.mjs', import.meta.url));
const ORIGIN = 'https://www.welyflor.com';

const alternates = (name) => [['en', `${ORIGIN}/${name}`], ['nl', `${ORIGIN}/nl/${name}`], ['x-default', `${ORIGIN}/${name}`]];
const page = (canonical, alts, up = '', head = '') => `<!doctype html>
<html><head>
${head}<link rel="canonical" href="${canonical}">
${alts.map(([l, u]) => `<link rel="alternate" hreflang="${l}" href="${u}">`).join('\n')}
<link rel="stylesheet" href="${up}assets/style.css">
</head><body>
<img src="${up}assets/img/catalog/test-rose.jpg" alt="">
<script src="${up}assets/main.js"></script>
</body></html>
`;

const REDIRECTS = `# invented old addresses
/x/*      /a
/p/:id    /b

/old/     /#farm
/noslash  /a      # a trailing comment
/multi/   /a|/b
/gone     /missing|/b
`;

const FIXTURE = {
  'index.html': page(`${ORIGIN}/`, alternates('')),
  'nl/index.html': page(`${ORIGIN}/nl/`, alternates(''), '../'),
  'a.html': page(`${ORIGIN}/a`, alternates('a')),
  'nl/a.html': page(`${ORIGIN}/nl/a`, alternates('a'), '../'),
  'b.html': page(`${ORIGIN}/b`, alternates('b')),
  'hidden.html': page(`${ORIGIN}/hidden`, [], '', '<meta name="robots" content="noindex">\n'),
  'copy.html': page(`${ORIGIN}/a`, []),
  'assets/main.js': "const APP = { trade: '' };\n",
  'assets/style.css': 'body { margin: 0; }\n',
  'assets/catalog.js': 'const PHOTOS = ["assets/img/catalog/test-rose.jpg", "../assets/img/catalog/test-rose.jpg"];\n',
  'assets/img/catalog/test-rose.jpg': 'invented photo bytes',
  'cloudflare/fonts/manrope-normal-latin-x.woff2': 'invented font bytes',
  'cloudflare/404.html': '<!doctype html><title>Not found</title>\n',
  'cloudflare/_headers': '/*\n  X-Test: 1\n',
  'cloudflare/redirects.txt': REDIRECTS,
};

let root;
const read = (rel) => fs.readFileSync(path.join(root, 'dist', rel), 'utf8');
const version = (rel) => crypto.createHash('sha256').update(fs.readFileSync(path.join(root, 'dist', rel))).digest('hex').slice(0, 10);

before(() => {
  root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'wf-build-')));
  for (const [rel, text] of Object.entries(FIXTURE)) {
    fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true });
    fs.writeFileSync(path.join(root, rel), text);
  }
  fs.copyFileSync(BUILD, path.join(root, 'cloudflare', 'build.mjs'));
  const env = { ...process.env, WF_OUT: 'dist' };
  delete env.WF_APPS;
  const run = spawnSync(process.execPath, [path.join(root, 'cloudflare', 'build.mjs')], { cwd: root, env, encoding: 'utf8' });
  assert.equal(run.status, 0, run.stderr);
});

after(() => { if (root) fs.rmSync(root, { recursive: true, force: true }); });

test('only the contact form and the country lookup invoke a Function', () => {
  assert.deepEqual(JSON.parse(read('_routes.json')), { version: 1, include: ['/send.php', '/geo.php'], exclude: [] });
});

test('old addresses redirect permanently, in both slash forms, exact rules before wildcard rules', () => {
  const rules = read('_redirects').split('\n').filter((l) => l && !l.startsWith('#'));
  assert.deepEqual(rules, [
    '/old/ /#farm 301',
    '/old /#farm 301',
    '/noslash /a 301',
    '/noslash/ /a 301',
    '/multi/ /a 301',
    '/multi /a 301',
    '/gone /b 301',
    '/gone/ /b 301',
    '/x/* /a 301',
    '/p/:id /b 301',
    '/p/:id/ /b 301',
  ]);
});

test('robots.txt leaves the site open and closes only the two Functions', () => {
  const lines = read('robots.txt').split('\n').filter(Boolean);
  assert.deepEqual(lines, ['User-agent: *', 'Allow: /', 'Disallow: /send.php', 'Disallow: /geo.php', `Sitemap: ${ORIGIN}/sitemap.xml`]);
});

test('the sitemap lists each indexable page with all of its language versions', () => {
  const listed = Object.fromEntries([...read('sitemap.xml').matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, url]) => {
    assert.match(url, /<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/);
    const alts = [...url.matchAll(/hreflang="([^"]+)" href="([^"]+)"/g)].map((m) => [m[1], m[2]]);
    return [url.match(/<loc>([^<]+)<\/loc>/)[1], alts];
  }));
  assert.deepEqual(listed, {
    [`${ORIGIN}/`]: alternates(''),
    [`${ORIGIN}/nl/`]: alternates(''),
    [`${ORIGIN}/a`]: alternates('a'),
    [`${ORIGIN}/nl/a`]: alternates('a'),
    [`${ORIGIN}/b`]: alternates('b'),
  });
});

test('pages link scripts and stylesheets with the hash of the built file', () => {
  for (const [rel, up] of [['index.html', ''], ['nl/index.html', '../']]) {
    const html = read(rel);
    for (const file of ['assets/main.js', 'assets/style.css']) {
      assert.ok(html.includes(`"${up}${file}?v=${version(file)}"`), `${rel}: ${file} has no current ?v=`);
    }
  }
});

test('variety photos carry the hash of the photo, in pages and in the catalog', () => {
  const photo = 'assets/img/catalog/test-rose.jpg';
  const v = version(photo);
  assert.ok(read('index.html').includes(`"${photo}?v=${v}"`));
  assert.ok(read('nl/index.html').includes(`"../${photo}?v=${v}"`));
  assert.equal(read('assets/catalog.js'), `const PHOTOS = ["${photo}?v=${v}", "../${photo}?v=${v}"];\n`);
});
