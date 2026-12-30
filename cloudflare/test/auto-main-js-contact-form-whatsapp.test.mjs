// Behaviour tests for assets/main.js: WhatsApp routing, market preselect and the contact form.
// The script has no exports, so it runs in a small fake page with a fake clock, fetch and Turnstile. No network, no waiting.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const script = new vm.Script(readFileSync(new URL('../../assets/main.js', import.meta.url), 'utf8'), { filename: 'main.js' });
const START = Date.UTC(2026, 0, 15, 12, 0, 0);

class El {
  #text = '';
  constructor(tag, attrs = {}) {
    this.tagName = tag;
    this.attrs = { ...attrs };
    this.childNodes = [];
    this.parentNode = null;
    this.listeners = {};
    this.name = attrs.name || '';
    this.type = attrs.type || '';
    this.className = attrs.class || '';
    this.value = this.defaultValue = attrs.value || '';
    this.disabled = false;
    this.classList = { add() {}, remove() {}, toggle() {}, contains: () => false };
  }
  get textContent() { return this.#text + this.childNodes.map((n) => n.textContent).join(''); }
  set textContent(v) {
    this.childNodes.forEach((n) => { n.parentNode = null; });
    this.childNodes = [];
    this.#text = String(v);
  }
  appendChild(n) {
    if (n.parentNode) n.parentNode.childNodes.splice(n.parentNode.childNodes.indexOf(n), 1);
    n.parentNode = this;
    this.childNodes.push(n);
    return n;
  }
  setAttribute(k, v) { this.attrs[k] = String(v); }
  getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
  addEventListener(type, fn) { (this.listeners[type] ||= []).push(fn); }
  dispatch(type) { (this.listeners[type] || []).forEach((fn) => fn({ type, target: this, preventDefault() {}, stopPropagation() {} })); }
  all() { return this.childNodes.flatMap((n) => [n, ...n.all()]); }
  matches(sel) {
    if (sel.startsWith('.')) return this.className.split(' ').includes(sel.slice(1));
    if (sel === 'button[type=submit]') return this.tagName === 'button' && this.type === 'submit';
    const attr = /^\[([\w-]+)\]$/.exec(sel);
    return !!attr && attr[1] in this.attrs;
  }
  querySelectorAll(sel) { return this.all().filter((n) => n.matches(sel)); }
  querySelector(sel) { return this.querySelectorAll(sel)[0] || null; }
  reset() { this.all().forEach((n) => { n.value = n.defaultValue; }); }
}

function open({ country = null, replies = [], tokenDelay = 0 } = {}) {
  const body = new El('body');
  const add = (parent, tag, attrs) => parent.appendChild(new El(tag, attrs));

  const link = add(body, 'a', { 'data-wa': '' });
  const region = add(body, 'a', { 'data-region': 'europe' });
  const form = add(body, 'form', { class: 'js-mailform', 'data-subject': 'Test enquiry' });
  const email = add(form, 'input', { name: 'email', type: 'email' });
  const select = add(form, 'select', { name: 'region', value: 'americas' });
  const button = add(form, 'button', { type: 'submit' });
  const label = [add(button, 'span'), add(button, 'svg')];

  // fake clock
  let now = START;
  let timers = [];
  const setTimer = (fn, ms) => { timers.push({ at: now + ms, fn }); };
  const flush = () => new Promise((ok) => setImmediate(ok));
  async function advance(ms) {
    const end = now + ms;
    await flush();
    for (;;) {
      const next = timers.filter((x) => x.at <= end).sort((a, b) => a.at - b.at)[0];
      if (!next) break;
      timers = timers.filter((x) => x !== next);
      now = next.at;
      next.fn();
      await flush();
    }
    now = end;
  }
  class FakeDate extends Date {
    constructor(...args) { super(...(args.length ? args : [now])); }
    static now() { return now; }
  }

  // Turnstile: the same token until reset() is called; a token appears tokenDelay ms after rendering or reset.
  let serial = 1;
  let readyAt = 0;
  const turnstile = {
    render() { readyAt = now + tokenDelay; return 'widget-1'; },
    getResponse() { return now >= readyAt ? 'token-' + serial : ''; },
    reset() { serial += 1; readyAt = now + tokenDelay; },
  };

  const window = { WF_I18N: { t: (k) => k, lang: 'en', country, root: '' }, scrollY: 0, innerHeight: 800, innerWidth: 1200, turnstile, addEventListener() {} };
  const head = new El('head');
  head.appendChild = (s) => { queueMicrotask(() => window.wfTsLoaded()); return s; };
  const document = new El('#document');
  Object.assign(document, {
    documentElement: new El('html'),
    head,
    body,
    createElement: (tag) => new El(tag),
    querySelectorAll: (sel) => body.querySelectorAll(sel),
    querySelector: (sel) => body.querySelector(sel),
    getElementById: (id) => (id === 'regionSelect' ? select : null),
  });

  const sent = [];
  const fetch = async (url, init) => {
    sent.push({ url, method: init.method, body: JSON.parse(init.body) });
    const reply = replies.length ? replies.shift() : { ok: true };
    if (reply === 'offline') throw new TypeError('Failed to fetch');
    return { json: async () => { if (reply === 'not json') throw new SyntaxError('bad json'); return reply; } };
  };
  class FormData {
    constructor(f) { this.fields = f.all().filter((n) => n.name); }
    forEach(fn) { this.fields.forEach((n) => fn(n.value, n.name)); }
  }

  script.runInNewContext({ window, document, fetch, FormData, Date: FakeDate, setTimeout: setTimer });

  const message = () => form.querySelector('.form-msg');
  async function submit(ms = 10000) { form.dispatch('submit'); await advance(ms); }
  return { window, document, link, region, form, email, select, button, label, sent, advance, submit, message };
}

function assertButtonRestored(page) {
  assert.equal(page.button.disabled, false);
  assert.equal(page.button.childNodes.length, page.label.length);
  page.label.forEach((node, i) => assert.equal(page.button.childNodes[i], node));
}

const numberOf = (a) => new URL(a.href).pathname.slice(1);

for (const [country, number] of [['PL', '48514909019'], ['DE', '31618248582'], ['NL', '31618248582'], ['EC', '593999214269'], [null, '593999214269']]) {
  test(`WhatsApp links for visitor country ${country}`, () => {
    const page = open({ country });
    const links = page.document.body.querySelectorAll('[data-wa]');
    assert.equal(links.length, 2); // the page link and the floating button
    links.forEach((a) => assert.equal(numberOf(a), number));
    assert.equal(new URL(page.link.href).searchParams.get('text'), 'wa.greet');
  });
}

test('WhatsApp links follow the country when it becomes known later', () => {
  const page = open();
  page.window.WF_I18N.country = 'PL';
  page.document.dispatch('wf:geo');
  page.document.body.querySelectorAll('[data-wa]').forEach((a) => assert.equal(numberOf(a), '48514909019'));
});

test('an account link replaces the market already selected in the form', () => {
  const page = open();
  assert.equal(page.select.value, 'americas');
  page.region.dispatch('click');
  assert.equal(page.select.value, 'europe');
});

test('the form posts its fields, the page-load time, the honeypot and the spam token', async () => {
  const page = open();
  page.email.value = 'buyer@example.com';
  const trap = page.form.all().find((n) => n.name === 'website');
  trap.value = 'https://bot.example';
  await page.advance(60000);
  await page.submit();
  assert.equal(page.sent.length, 1);
  assert.equal(page.sent[0].url, 'send.php');
  assert.equal(page.sent[0].method, 'POST');
  assert.deepEqual(page.sent[0].body, {
    form: 'Test enquiry', t: START, email: 'buyer@example.com', region: 'americas',
    website: 'https://bot.example', 'cf-turnstile-response': 'token-1',
  });
});

test('after a successful send the form is cleared and the button is restored', async () => {
  const page = open();
  page.email.value = 'buyer@example.com';
  await page.submit();
  assert.equal(page.message().textContent, 'form.ok');
  assert.equal(page.message().className, 'form-msg full ok');
  assert.equal(page.email.value, '');
  assertButtonRestored(page);
});

for (const [name, reply, text] of [
  ['refusal without a reason', { ok: false }, 'form.err'],
  ['refused email address', { ok: false, error: 'Please enter a valid email address' }, 'form.errInvalid'],
  ['rate limit', { ok: false, error: 'Too many messages' }, 'form.errRate'],
  ['unreadable answer', 'not json', 'form.err'],
  ['lost connection', 'offline', 'form.err'],
]) {
  test(`${name}: shows the error, keeps the input and restores the button`, async () => {
    const page = open({ replies: [reply] });
    page.email.value = 'buyer@example.com';
    await page.submit();
    assert.equal(page.message().textContent, text);
    assert.equal(page.message().className, 'form-msg full err');
    assert.equal(page.email.value, 'buyer@example.com');
    assertButtonRestored(page);
  });
}

test('a second send uses a new spam token', async () => {
  const page = open({ replies: [{ ok: false }, { ok: true }] });
  await page.submit();
  await page.submit();
  assert.deepEqual(page.sent.map((s) => s.body['cf-turnstile-response']), ['token-1', 'token-2']);
});

test('the send waits for a slow spam token', async () => {
  const page = open({ tokenDelay: 2000 });
  await page.submit(1000);
  assert.equal(page.sent.length, 0);
  assert.equal(page.button.disabled, true);
  assert.equal(page.button.textContent, 'form.sending');
  await page.advance(2000);
  assert.equal(page.sent[0].body['cf-turnstile-response'], 'token-1');
});

test('the message is still sent when no spam token arrives', async () => {
  const page = open({ tokenDelay: 60000 });
  await page.submit();
  assert.equal(page.sent.length, 1);
  assert.equal('cf-turnstile-response' in page.sent[0].body, false);
});
