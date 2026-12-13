// Contact form logic for Cloudflare Pages Functions (replaces send.php). Pure ES module: no Node/Workers-only APIs
// except fetch/crypto, so cloudflare/test/contact.test.mjs can run it in Node with a mocked fetch.
//
// Mail goes out through Microsoft 365 (Microsoft Graph, client-credentials flow) as MAIL_FROM.
// Pages environment variables (Settings > Variables and Secrets; secrets encrypted, never in git):
//   MS_TENANT_ID        Entra ID tenant id (GUID) of welyflor.com
//   MS_CLIENT_ID        app registration (client) id, Microsoft Graph application permission Mail.Send,
//                       limited to the MAIL_FROM mailbox with an Exchange Online application access policy / RBAC
//   MS_CLIENT_SECRET    client secret (type: Secret)
//   MAIL_FROM           sending mailbox, default website@welyflor.com (a shared mailbox needs no licence)
//   MAIL_TO_EUROPE / MAIL_TO_DEFAULT   optional overrides of the recipients below
//   TURNSTILE_SECRET_KEY optional: when set, a valid Cloudflare Turnstile token is required
//   RATE_LIMIT          optional KV namespace binding; without it the limit is kept per Worker isolate (best effort)
//   MAIL_DRY_RUN        "1" = do everything except the Graph calls (answers {ok:true, dryRun:true}); for previews
//   GMAIL_RELAY_URL / GMAIL_RELAY_KEY   temporary route (owner 2026-12-13) while Microsoft 365 is not connected: the
//                       message goes to a Google Apps Script web app in Welyflor's Google account, which e-mails it to
//                       the owner (cloudflare/gmail-relay.gs). Used only when the MS_* variables are missing.

export const MARKET = {
  USA: 'North America (Miami)', EUROPE: 'Europe (Amsterdam)', POLAND: 'Poland (Kraków)',
  FOBUIO: 'FOB Quito (Welyflor Trade)', SOURCING: 'Sourcing request', OTHER: 'Other'
};
export function recipients(env = {}) {
  const def = env.MAIL_TO_DEFAULT || 'sales@welyflor.com';
  return { USA: def, EUROPE: env.MAIL_TO_EUROPE || 'verkoop@welyflor.com', POLAND: def, FOBUIO: def, SOURCING: def, OTHER: def };
}

// Same English messages as send.php: assets/main.js recognises "valid email" and "too many" and translates them.
export const ERR = {
  invalid: 'Please fill in your name and a valid email address.',
  rate: 'Too many messages, please try again later or call us.',
  failed: 'The message could not be sent. Please email or call us.',
  bad: 'bad request', method: 'method', origin: 'forbidden', captcha: 'Please confirm you are not a robot and try again.'
};
const MAX_BODY = 20000, RATE_MAX = 5, RATE_WINDOW_S = 3600, MIN_FILL_MS = 3000;
const EMAIL_RE = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[^\s@<>()",;:]{2,}$/;

export function json(status, obj, extra = {}) {
  return new Response(JSON.stringify(obj), { status, headers: {
    'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff',
    'X-Robots-Tag': 'noindex', ...extra } });
}
export function clean(v, max = 500) {
  return Array.from(String(v ?? '').replace(/[\r\0]/g, '').trim()).slice(0, max).join('');
}

// Validates and normalises the posted JSON. Returns {spam:true} | {error} | {msg}.
export function parseSubmission(input, now = Date.now()) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return { error: ERR.bad, status: 400 };
  if (clean(input.website)) return { spam: true };                                  // honeypot filled
  if (input.t !== undefined && now - Number(input.t) < MIN_FILL_MS) return { spam: true }; // faster than a human
  const m = {
    name: clean(input.name, 120), company: clean(input.company, 160), email: clean(input.email, 160),
    phone: clean(input.phone, 60), region: clean(input.region || 'OTHER', 20).toUpperCase(),
    business: clean(input.business, 80), message: clean(input.message, 5000), form: clean(input.form || 'Website', 60)
  };
  if (!m.name || !EMAIL_RE.test(m.email)) return { error: ERR.invalid, status: 422 };
  if ([m.name, m.company, m.email, m.phone, m.form].some((h) => /\n/.test(h))) return { error: 'invalid input', status: 422 };
  if (!MARKET[m.region]) m.region = 'OTHER';
  return { msg: m };
}

export function buildMail(m, env = {}, meta = {}) {
  const to = recipients(env)[m.region];
  const subject = `${m.form} - ${m.company || m.name} (${MARKET[m.region]})`;
  const when = new Date(meta.now ?? Date.now()).toISOString().replace('T', ' ').slice(0, 16) + ' UTC';
  const body = `New ${m.form} from welyflor.com\n\n` +
    `Name:     ${m.name}\nCompany:  ${m.company}\nEmail:    ${m.email}\nPhone:    ${m.phone}\n` +
    `Market:   ${MARKET[m.region]}\n` + (m.business ? `Business: ${m.business}\n` : '') +
    `\nMessage:\n${m.message}\n\n--\nSent ${when} from ${meta.page || 'welyflor.com'}` +
    (meta.country ? ` (visitor country ${meta.country})` : '') + '\n';
  return {
    message: {
      subject, body: { contentType: 'Text', content: body },
      toRecipients: [{ emailAddress: { address: to } }],
      replyTo: [{ emailAddress: { address: m.email, name: m.name } }]
    },
    saveToSentItems: false
  };
}

// --- rate limit: KV when bound, else in-memory per isolate ----------------------------------------------------------
const memHits = new Map();
async function ipKey(ip) {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('wf-form:' + ip));
  return 'rl:' + Array.from(new Uint8Array(d).slice(0, 12), (b) => b.toString(16).padStart(2, '0')).join('');
}
export async function rateLimited(ip, env = {}, nowS = Math.floor(Date.now() / 1000)) {
  const key = await ipKey(ip || '0');
  let hits;
  if (env.RATE_LIMIT) hits = (await env.RATE_LIMIT.get(key, 'json')) || [];
  else hits = memHits.get(key) || [];
  hits = hits.filter((t) => t > nowS - RATE_WINDOW_S);
  if (hits.length >= RATE_MAX) return true;
  hits.push(nowS);
  if (env.RATE_LIMIT) await env.RATE_LIMIT.put(key, JSON.stringify(hits), { expirationTtl: RATE_WINDOW_S + 60 });
  else { memHits.set(key, hits); if (memHits.size > 5000) memHits.clear(); }
  return false;
}
export function _resetMemoryRateLimit() { memHits.clear(); }

// --- Turnstile (optional) --------------------------------------------------------------------------------------------
export async function turnstileOk(token, ip, env, fetchImpl = fetch) {
  if (!env.TURNSTILE_SECRET_KEY) return true;
  if (!token) return false;
  const r = await fetchImpl('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST', body: new URLSearchParams({ secret: env.TURNSTILE_SECRET_KEY, response: String(token), remoteip: ip || '' })
  });
  const j = await r.json().catch(() => ({}));
  return j.success === true;
}

// --- Microsoft Graph ---------------------------------------------------------------------------------------------------
let tokenCache = null; // { token, exp } per isolate
export function _resetTokenCache() { tokenCache = null; }
export async function graphToken(env, fetchImpl = fetch, nowMs = Date.now()) {
  if (tokenCache && tokenCache.exp > nowMs + 60000) return tokenCache.token;
  const r = await fetchImpl(`https://login.microsoftonline.com/${encodeURIComponent(env.MS_TENANT_ID)}/oauth2/v2.0/token`, {
    method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ client_id: env.MS_CLIENT_ID, client_secret: env.MS_CLIENT_SECRET,
      scope: 'https://graph.microsoft.com/.default', grant_type: 'client_credentials' })
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !j.access_token) throw new Error('graph token ' + r.status + ' ' + (j.error || ''));
  tokenCache = { token: j.access_token, exp: nowMs + (Number(j.expires_in) || 3000) * 1000 };
  return tokenCache.token;
}
export async function sendViaGraph(mail, env, fetchImpl = fetch) {
  const from = env.MAIL_FROM || 'website@welyflor.com';
  const token = await graphToken(env, fetchImpl);
  const r = await fetchImpl(`https://graph.microsoft.com/v1.0/users/${encodeURIComponent(from)}/sendMail`, {
    method: 'POST', headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' }, body: JSON.stringify(mail)
  });
  if (r.status !== 202) {
    if (r.status === 401) tokenCache = null;
    throw new Error('graph sendMail ' + r.status);
  }
}

// --- temporary Gmail route (Google Apps Script web app) ---------------------------------------------------------------
export async function sendViaGmailRelay(mail, env, fetchImpl = fetch) {
  const m = mail.message, to = m.toRecipients[0].emailAddress.address, rt = m.replyTo[0].emailAddress;
  const r = await fetchImpl(env.GMAIL_RELAY_URL, {
    method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, redirect: 'follow',
    body: JSON.stringify({ key: env.GMAIL_RELAY_KEY, subject: m.subject, body: m.body.content + `\n(Meant for ${to}; temporary Gmail route.)\n`, replyTo: rt.address, replyName: rt.name })
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.ok !== true) throw new Error('gmail relay ' + r.status + ' ' + (j.error || ''));
}

// --- request handler ---------------------------------------------------------------------------------------------------
export async function handleContact(request, env = {}, deps = {}) {
  const fetchImpl = deps.fetch || fetch, now = deps.now || Date.now();
  if (request.method !== 'POST') return json(405, { ok: false, error: ERR.method }, { Allow: 'POST' });
  // Same-origin only (the form is on this site): a browser always sends Origin on a cross-site POST.
  const origin = request.headers.get('Origin');
  if (origin) {
    let same = false; try { same = new URL(origin).host === new URL(request.url).host; } catch { same = false; }
    if (!same) return json(403, { ok: false, error: ERR.origin });
  }
  if (!/^application\/json\b/i.test(request.headers.get('Content-Type') || '')) return json(415, { ok: false, error: ERR.bad });
  const raw = await request.text();
  if (raw.length > MAX_BODY) return json(413, { ok: false, error: ERR.bad });
  let input; try { input = JSON.parse(raw); } catch { return json(400, { ok: false, error: ERR.bad }); }

  const p = parseSubmission(input, now);
  if (p.spam) return json(200, { ok: true });                // bots get a normal-looking answer
  if (p.error) return json(p.status, { ok: false, error: p.error });

  const ip = request.headers.get('CF-Connecting-IP') || '';
  if (!(await turnstileOk(input['cf-turnstile-response'], ip, env, fetchImpl))) return json(403, { ok: false, error: ERR.captcha });
  if (await rateLimited(ip, env, Math.floor(now / 1000))) return json(429, { ok: false, error: ERR.rate });

  const country = (request.cf && request.cf.country) || request.headers.get('CF-IPCountry') || '';
  const mail = buildMail(p.msg, env, { now, country, page: request.headers.get('Referer') || '' });
  if (env.MAIL_DRY_RUN === '1') return json(200, { ok: true, dryRun: true });
  if ((!env.MS_TENANT_ID || !env.MS_CLIENT_ID || !env.MS_CLIENT_SECRET) && env.GMAIL_RELAY_URL && env.GMAIL_RELAY_KEY) {
    try { await sendViaGmailRelay(mail, env, fetchImpl); }
    catch (e) { console.error('contact: ' + e.message); return json(500, { ok: false, error: ERR.failed }); }
    return json(200, { ok: true });
  }
  if (!env.MS_TENANT_ID || !env.MS_CLIENT_ID || !env.MS_CLIENT_SECRET) {
    console.error('contact: Microsoft Graph variables missing');
    return json(500, { ok: false, error: ERR.failed });
  }
  try { await sendViaGraph(mail, env, fetchImpl); }
  catch (e) { console.error('contact: ' + e.message); return json(500, { ok: false, error: ERR.failed }); }
  return json(200, { ok: true });
}
