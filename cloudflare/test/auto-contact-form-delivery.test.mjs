// Contact form delivery: what the mail says, where it goes, limits over time and failures. All fetches are mocked.
import test from 'node:test';
import assert from 'node:assert/strict';
import { handleContact, rateLimited, graphToken, sendViaGraph, ERR,
  _resetMemoryRateLimit, _resetTokenCache } from '../../functions/_lib/contact.js';

const NOW = Date.UTC(2026, 11, 13, 12, 0, 0);
const NOW_S = NOW / 1000;
const MS = { MS_TENANT_ID: 'tenant-guid', MS_CLIENT_ID: 'client-id', MS_CLIENT_SECRET: 'not-a-real-secret' };
const RELAY = { GMAIL_RELAY_URL: 'https://relay.example/exec', GMAIL_RELAY_KEY: 'relay-test-key' };
const good = { t: NOW - 10000, name: 'Anna Test', company: 'Flowers BV', email: 'anna@example.com',
  region: 'EUROPE', message: 'We need roses' };

test.beforeEach((t) => {
  _resetMemoryRateLimit(); _resetTokenCache();
  t.mock.method(console, 'error', () => {});
});

// answers: `token`, `graph` and `relay` each build a fresh Response (or throw)
function mockFetch({ token, graph, relay } = {}) {
  const calls = [];
  const f = async (url, init = {}) => {
    calls.push({ url: String(url), init });
    const { hostname } = new URL(url);
    if (hostname === 'login.microsoftonline.com') return token ? token() : Response.json({ access_token: 'tok-' + calls.length, expires_in: 3599 });
    if (hostname === 'graph.microsoft.com') return graph ? graph() : new Response(null, { status: 202 });
    if (hostname === 'relay.example') return relay ? relay() : Response.json({ ok: true });
    throw new Error('unexpected fetch ' + url);
  };
  f.calls = calls;
  return f;
}

async function post(input, { env = MS, f = mockFetch(), headers = {}, cf } = {}) {
  const request = new Request('https://www.welyflor.com/send.php', {
    method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body: JSON.stringify(input)
  });
  if (cf) Object.defineProperty(request, 'cf', { value: cf });
  const res = await handleContact(request, env, { fetch: f, now: NOW });
  return { status: res.status, body: await res.json(), f };
}

async function sentMail(input, options) {
  _resetMemoryRateLimit();
  const { status, f } = await post(input, options);
  assert.equal(status, 200);
  const send = f.calls.find((c) => c.url.startsWith('https://graph.microsoft.com/'));
  const { message } = JSON.parse(send.init.body);
  return { to: message.toRecipients[0].emailAddress.address, subject: message.subject, text: message.body.content };
}

test('recipient overrides: Europe has its own, every other market uses the default', async () => {
  const cases = [
    [{}, 'sales@welyflor.com', 'sales@welyflor.com'],
    [{ MAIL_TO_EUROPE: 'europe@example.com' }, 'europe@example.com', 'sales@welyflor.com'],
    [{ MAIL_TO_DEFAULT: 'team@example.com' }, 'team@example.com', 'team@example.com'],
    [{ MAIL_TO_EUROPE: 'europe@example.com', MAIL_TO_DEFAULT: 'team@example.com' }, 'europe@example.com', 'team@example.com']
  ];
  for (const [env, europe, others] of cases) {
    assert.equal((await sentMail(good, { env: { ...MS, ...env } })).to, europe);
    for (const region of ['USA', 'POLAND', 'FOBUIO', 'SOURCING', 'OTHER']) {
      assert.equal((await sentMail({ ...good, region }, { env: { ...MS, ...env } })).to, others, region);
    }
  }
});

test('subject names the company, or the sender when there is no company', async () => {
  assert.equal((await sentMail(good)).subject, 'Website - Flowers BV (Europe (Amsterdam))');
  assert.equal((await sentMail({ ...good, company: '' })).subject, 'Website - Anna Test (Europe (Amsterdam))');
  assert.equal((await sentMail({ ...good, company: undefined })).subject, 'Website - Anna Test (Europe (Amsterdam))');
});

test('region is accepted in any case; a missing or unknown one is "Other"', async () => {
  for (const [region, market] of [['europe', 'Europe (Amsterdam)'], ['Poland', 'Poland (Kraków)'], ['usa', 'North America (Miami)'],
    [undefined, 'Other'], ['', 'Other'], ['mars', 'Other']]) {
    const mail = await sentMail({ ...good, region });
    assert.equal(mail.subject, `Website - Flowers BV (${market})`, String(region));
    assert.ok(mail.text.includes(`Market:   ${market}\n`), String(region));
  }
});

test('a long message arrives complete up to 5000 characters and is cut after that', async () => {
  for (const [sent, kept] of [[501, 501], [5000, 5000], [5001, 5000]]) {
    const { text } = await sentMail({ ...good, message: 'x'.repeat(sent) });
    assert.equal(text.match(/Message:\n(x*)\n/)[1].length, kept, String(sent));
  }
});

test('short fields keep their full length up to the limit', async () => {
  for (const [field, label, max] of [['name', 'Name:     ', 120], ['company', 'Company:  ', 160],
    ['phone', 'Phone:    ', 60], ['business', 'Business: ', 80]]) {
    const { text } = await sentMail({ ...good, [field]: 'y'.repeat(max + 1) });
    assert.ok(text.includes(label + 'y'.repeat(max) + '\n'), field);
  }
});

test('footer shows time, page and visitor country (Cloudflare data, else header, else nothing)', async () => {
  const headers = { Referer: 'https://www.welyflor.com/pl/' };
  const footer = 'Sent 2026-12-13 12:00 UTC from https://www.welyflor.com/pl/';
  assert.ok((await sentMail(good, { headers, cf: { country: 'NL' } })).text.endsWith(footer + ' (visitor country NL)\n'));
  assert.ok((await sentMail(good, { headers: { ...headers, 'CF-IPCountry': 'EC' } })).text.endsWith(footer + ' (visitor country EC)\n'));
  assert.ok((await sentMail(good, { headers })).text.endsWith(footer + '\n'));
});

function fakeKv() {
  const store = new Map();
  return { get: async (k) => (store.has(k) ? JSON.parse(store.get(k)) : null), put: async (k, v) => { store.set(k, v); } };
}

test('rate limit lifts one hour after the messages, in memory and in KV', async () => {
  for (const env of [{}, { RATE_LIMIT: fakeKv() }]) {
    _resetMemoryRateLimit();
    for (let i = 0; i < 5; i++) assert.equal(await rateLimited('192.0.2.1', env, NOW_S), false);
    assert.equal(await rateLimited('192.0.2.1', env, NOW_S + 3599), true);
    assert.equal(await rateLimited('192.0.2.1', env, NOW_S + 3600), false);
  }
});

test('token is reused while valid and fetched again shortly before and after it expires', async () => {
  for (const later of [3598000, 3600000, 7200000]) {
    _resetTokenCache();
    const f = mockFetch();
    const first = await graphToken(MS, f, NOW);
    assert.equal(await graphToken(MS, f, NOW + 600000), first);
    assert.notEqual(await graphToken(MS, f, NOW + later), first, String(later));
  }
});

test('token without a stated lifetime is not kept for more than an hour', async () => {
  let n = 0;
  const f = mockFetch({ token: () => Response.json({ access_token: 'tok-' + ++n }) });
  await graphToken(MS, f, NOW);
  assert.equal(await graphToken(MS, f, NOW + 600000), 'tok-1');
  assert.equal(await graphToken(MS, f, NOW + 3600000), 'tok-2');
});

test('a rejected token is replaced for the next mail, other send errors keep it', async () => {
  const mail = { message: {} };
  for (const [status, tokenCalls] of [[401, 2], [403, 1], [500, 1]]) {
    _resetTokenCache();
    const f = mockFetch({ graph: () => new Response(null, { status }) });
    await assert.rejects(sendViaGraph(mail, MS, f));
    await assert.rejects(sendViaGraph(mail, MS, f));
    assert.equal(f.calls.filter((c) => c.url.includes('login.microsoftonline.com')).length, tokenCalls, String(status));
  }
});

test('the relay is used as long as any Microsoft 365 variable is missing', async () => {
  const keys = Object.keys(MS);
  for (let mask = 0; mask < 7; mask++) {
    _resetMemoryRateLimit();
    const partial = Object.fromEntries(keys.filter((_, i) => mask & (1 << i)).map((k) => [k, MS[k]]));
    const { status, f } = await post(good, { env: { ...partial, ...RELAY } });
    assert.equal(status, 200, Object.keys(partial).join());
    assert.deepEqual(f.calls.map((c) => c.url), [RELAY.GMAIL_RELAY_URL]);
  }
});

test('the visitor is told when the relay did not confirm the mail', async () => {
  const answers = {
    'error page': () => new Response('<html>Sorry, unable to open the file</html>'),
    'empty answer': () => Response.json({}),
    'server error': () => Response.json({ ok: true }, { status: 500 }),
    'no connection': () => { throw new TypeError('fetch failed'); }
  };
  for (const [label, relay] of Object.entries(answers)) {
    _resetMemoryRateLimit();
    const { status, body } = await post(good, { env: RELAY, f: mockFetch({ relay }) });
    assert.equal(status, 500, label);
    assert.deepEqual(body, { ok: false, error: ERR.failed }, label);
  }
});

test('the visitor is told when Microsoft 365 cannot be reached', async () => {
  const down = () => { throw new TypeError('fetch failed'); };
  for (const answers of [{ token: down }, { graph: down }]) {
    _resetMemoryRateLimit(); _resetTokenCache();
    const { status, body } = await post(good, { f: mockFetch(answers) });
    assert.equal(status, 500);
    assert.deepEqual(body, { ok: false, error: ERR.failed });
  }
});
