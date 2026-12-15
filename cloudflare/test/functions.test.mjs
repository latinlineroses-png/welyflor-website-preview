// node --test cloudflare/test/   (Node >= 18; no packages). Microsoft Graph and Turnstile are MOCKED: no network, no mail.
import test from 'node:test';
import assert from 'node:assert/strict';
import { handleContact, parseSubmission, buildMail, _resetMemoryRateLimit, _resetTokenCache, ERR } from '../../functions/_lib/contact.js';
import { handleGeo, countryOf } from '../../functions/_lib/geo.js';
import { onRequest as sendRoute } from '../../functions/send.php.js';
import { onRequest as geoRoute } from '../../functions/geo.php.js';

const ENV = { MS_TENANT_ID: 'tenant-guid', MS_CLIENT_ID: 'client-id', MS_CLIENT_SECRET: 'not-a-real-secret', MAIL_FROM: 'sales@welyflor.com' };
const NOW = Date.UTC(2026, 11, 13, 12, 0, 0);
const good = { form: 'Account request', t: NOW - 10000, name: 'Anna Test', company: 'Flowers BV', email: 'anna@example.com',
  phone: '+31 6 1234', region: 'EUROPE', business: 'Wholesaler', message: 'Hello\nwe need roses', website: '' };

function req(body, { method = 'POST', origin = 'https://www.welyflor.com', ip = '203.0.113.7', ct = 'application/json', cf } = {}) {
  const headers = new Headers({ 'Content-Type': ct, 'CF-Connecting-IP': ip, Referer: 'https://www.welyflor.com/nl/' });
  if (origin) headers.set('Origin', origin);
  const r = new Request('https://www.welyflor.com/send.php', { method, headers, body: method === 'POST' ? (typeof body === 'string' ? body : JSON.stringify(body)) : undefined });
  if (cf) Object.defineProperty(r, 'cf', { value: cf });
  return r;
}
function mockFetch({ tokenStatus = 200, sendStatus = 202, turnstile = true } = {}) {
  const calls = [];
  const f = async (url, init = {}) => {
    calls.push({ url: String(url), init });
    if (String(url).startsWith('https://login.microsoftonline.com/')) {
      return new Response(JSON.stringify(tokenStatus === 200 ? { access_token: 'tok-123', expires_in: 3599 } : { error: 'invalid_client' }), { status: tokenStatus });
    }
    if (String(url).startsWith('https://graph.microsoft.com/')) return new Response(null, { status: sendStatus });
    if (String(url).startsWith('https://challenges.cloudflare.com/')) return new Response(JSON.stringify({ success: turnstile }));
    throw new Error('unexpected fetch ' + url);
  };
  f.calls = calls;
  return f;
}
const run = async (r, env = ENV, f = mockFetch()) => { const res = await handleContact(r, env, { fetch: f, now: NOW }); return { res, body: await res.json(), f }; };
test.beforeEach(() => { _resetMemoryRateLimit(); _resetTokenCache(); });

test('valid message: token (client credentials) + Graph sendMail as sales@, Europe also to sales@ (owner 2026-12-15)', async () => {
  const { res, body, f } = await run(req(good));
  assert.equal(res.status, 200); assert.deepEqual(body, { ok: true });
  assert.equal(f.calls.length, 2);
  const tok = f.calls[0];
  assert.equal(tok.url, 'https://login.microsoftonline.com/tenant-guid/oauth2/v2.0/token');
  const form = new URLSearchParams(tok.init.body);
  assert.equal(form.get('grant_type'), 'client_credentials');
  assert.equal(form.get('scope'), 'https://graph.microsoft.com/.default');
  const send = f.calls[1];
  assert.equal(send.url, 'https://graph.microsoft.com/v1.0/users/sales%40welyflor.com/sendMail');
  assert.equal(send.init.headers.Authorization, 'Bearer tok-123');
  const mail = JSON.parse(send.init.body);
  assert.equal(mail.message.toRecipients[0].emailAddress.address, 'sales@welyflor.com');
  assert.equal(mail.message.replyTo[0].emailAddress.address, 'anna@example.com');
  assert.equal(mail.message.subject, 'Account request - Flowers BV (Europe (Amsterdam))');
  assert.match(mail.message.body.content, /Message:\nHello\nwe need roses/);
  assert.equal(mail.saveToSentItems, false);
  assert.equal(res.headers.get('Cache-Control'), 'no-store');
});

test('routing of the other markets goes to sales@', async () => {
  for (const region of ['USA', 'POLAND', 'FOBUIO', 'SOURCING', 'OTHER', 'nonsense']) {
    const m = buildMail(parseSubmission({ ...good, region }, NOW).msg, ENV, { now: NOW });
    assert.equal(m.message.toRecipients[0].emailAddress.address, 'sales@welyflor.com', region);
  }
});

test('token is cached between messages (one token call for two mails)', async () => {
  const f = mockFetch();
  await run(req(good, { ip: '198.51.100.1' }), ENV, f);
  await run(req(good, { ip: '198.51.100.2' }), ENV, f);
  assert.equal(f.calls.filter((c) => c.url.includes('login.microsoftonline.com')).length, 1);
});

test('honeypot and too-fast submissions get a fake OK and send nothing', async () => {
  for (const b of [{ ...good, website: 'http://spam' }, { ...good, t: NOW - 500 }]) {
    const { res, body, f } = await run(req(b));
    assert.equal(res.status, 200); assert.deepEqual(body, { ok: true }); assert.equal(f.calls.length, 0);
  }
});

test('validation: name + valid email required, header injection refused', async () => {
  for (const b of [{ ...good, name: '' }, { ...good, email: 'not-an-email' }, { ...good, email: 'a@b.com\nBcc: x@y.z' }]) {
    const { res, body, f } = await run(req(b));
    assert.equal(res.status, 422); assert.equal(f.calls.length, 0);
    assert.ok(body.error === ERR.invalid || body.error === 'invalid input');
  }
  const { res } = await run(req({ ...good, company: 'A\nB' }));
  assert.equal(res.status, 422);
});

test('rate limit: 6th message from one IP within an hour -> 429 with the text main.js translates', async () => {
  const f = mockFetch();
  for (let i = 0; i < 5; i++) assert.equal((await run(req(good), ENV, f)).res.status, 200);
  const { res, body } = await run(req(good), ENV, f);
  assert.equal(res.status, 429); assert.match(body.error, /too many/i);
  assert.equal((await run(req(good, { ip: '203.0.113.99' }), ENV, f)).res.status, 200, 'other IP not affected');
});

test('rate limit uses the KV binding when present', async () => {
  const store = new Map();
  const kv = { get: async (k) => (store.has(k) ? JSON.parse(store.get(k)) : null), put: async (k, v, o) => { assert.ok(o.expirationTtl > 3600); store.set(k, v); } };
  const env = { ...ENV, RATE_LIMIT: kv };
  for (let i = 0; i < 5; i++) assert.equal((await run(req(good), env)).res.status, 200);
  assert.equal((await run(req(good), env)).res.status, 429);
  assert.equal(store.size, 1); assert.ok([...store.keys()][0].startsWith('rl:'), 'IP stored only as a hash');
  assert.ok(![...store.keys()][0].includes('203.0.113.7'));
});

test('Graph failure -> 500 with the generic message; missing configuration -> 500 without network', async () => {
  let r = await run(req(good), ENV, mockFetch({ sendStatus: 403 }));
  assert.equal(r.res.status, 500); assert.equal(r.body.error, ERR.failed);
  _resetTokenCache();
  r = await run(req(good, { ip: '1.1.1.1' }), ENV, mockFetch({ tokenStatus: 401 }));
  assert.equal(r.res.status, 500);
  r = await run(req(good, { ip: '1.1.1.2' }), { MAIL_FROM: 'x@welyflor.com' });
  assert.equal(r.res.status, 500); assert.equal(r.f.calls.length, 0);
});

test('MAIL_DRY_RUN=1 validates but never calls Graph', async () => {
  const { res, body, f } = await run(req(good), { ...ENV, MAIL_DRY_RUN: '1' });
  assert.equal(res.status, 200); assert.equal(body.dryRun, true); assert.equal(f.calls.length, 0);
});

test('Turnstile: required only when TURNSTILE_SECRET_KEY is set', async () => {
  const env = { ...ENV, TURNSTILE_SECRET_KEY: 'ts-secret' };
  assert.equal((await run(req(good), env)).res.status, 403, 'no token');
  assert.equal((await run(req({ ...good, 'cf-turnstile-response': 'bad' }, { ip: '9.9.9.1' }), env, mockFetch({ turnstile: false }))).res.status, 403);
  const ok = await run(req({ ...good, 'cf-turnstile-response': 'good' }, { ip: '9.9.9.2' }), env);
  assert.equal(ok.res.status, 200);
  assert.equal(ok.f.calls[0].url, 'https://challenges.cloudflare.com/turnstile/v0/siteverify');
});

test('wrong method, cross-site origin, wrong content type, bad JSON, oversized body', async () => {
  assert.equal((await handleContact(req(null, { method: 'GET' }), ENV)).status, 405);
  assert.equal((await run(req(good, { origin: 'https://evil.example' }))).res.status, 403);
  assert.equal((await run(req(good, { origin: 'null' }))).res.status, 403);
  assert.equal((await run(req(good, { ct: 'text/plain' }))).res.status, 415);
  assert.equal((await run(req('{not json'))).res.status, 400);
  assert.equal((await run(req({ ...good, message: 'x'.repeat(30000) }))).res.status, 413);
  assert.equal((await run(req(good, { origin: null }))).res.status, 200, 'no Origin header (old browsers) is allowed');
});

test('send.php route wires context.request/env', async () => {
  const res = await sendRoute({ request: req(null, { method: 'GET' }), env: ENV });
  assert.equal(res.status, 405);
});

test('geo: request.cf.country, CF-IPCountry header, XX/T1/garbage -> null, no caching', async () => {
  const mk = (h = {}, cf) => { const r = new Request('https://www.welyflor.com/geo.php', { headers: h }); if (cf) Object.defineProperty(r, 'cf', { value: cf }); return r; };
  assert.equal(countryOf(mk({}, { country: 'PL' })), 'PL');
  assert.equal(countryOf(mk({ 'CF-IPCountry': 'ec' })), 'EC');
  for (const c of ['XX', 'T1', 'ABC', '']) assert.equal(countryOf(mk({ 'CF-IPCountry': c })), null, c);
  const res = await geoRoute({ request: mk({}, { country: 'NL' }) });
  assert.deepEqual(await res.json(), { country: 'NL' });
  assert.equal(res.headers.get('Cache-Control'), 'private, no-store');
  assert.equal(handleGeo(new Request('https://x/geo.php', { method: 'POST' })).status, 405);
});

// temporary Gmail route (owner 2026-12-13): used only while the Microsoft 365 variables are missing
const RELAY = { GMAIL_RELAY_URL: 'https://script.google.com/macros/s/TEST/exec', GMAIL_RELAY_KEY: 'relay-test-key' };
function relayFetch(answer = { ok: true }, status = 200) {
  const calls = []; const f = async (url, init = {}) => { calls.push({ url: String(url), init }); if (!String(url).startsWith('https://script.google.com/')) throw new Error('unexpected fetch ' + url); return new Response(JSON.stringify(answer), { status }); };
  f.calls = calls; return f;
}
test('Gmail route: no Microsoft 365 variables -> the message goes to the Apps Script with the key and reply-to', async () => {
  const { res, body, f } = await run(req(good), RELAY, relayFetch());
  assert.equal(res.status, 200); assert.deepEqual(body, { ok: true });
  assert.equal(f.calls.length, 1); assert.equal(f.calls[0].url, RELAY.GMAIL_RELAY_URL);
  const d = JSON.parse(f.calls[0].init.body);
  assert.equal(d.key, 'relay-test-key'); assert.equal(d.replyTo, 'anna@example.com'); assert.equal(d.replyName, 'Anna Test');
  assert.equal(d.subject, 'Account request - Flowers BV (Europe (Amsterdam))');
  assert.match(d.body, /Message:\nHello\nwe need roses/); assert.match(d.body, /Meant for sales@welyflor\.com/);
});
test('Gmail route: script refuses (wrong key) -> visitor sees the normal failure message', async () => {
  const { res, body } = await run(req(good), RELAY, relayFetch({ ok: false, error: 'key' }));
  assert.equal(res.status, 500); assert.equal(body.error, ERR.failed);
});
test('Gmail route is not used once Microsoft 365 is connected', async () => {
  const { res, f } = await run(req(good), { ...ENV, ...RELAY });
  assert.equal(res.status, 200); assert.ok(f.calls.every((c) => !c.url.startsWith('https://script.google.com/')));
});
