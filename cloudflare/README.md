# Cloudflare Pages: www.welyflor.com

The repository root is the static site (also served as the GitHub Pages team preview, with `noindex` meta tags).
`cloudflare/build.mjs` turns it into the production build in `dist/`; `functions/` holds the two server endpoints.

## Pages project settings (Workers & Pages > Create > Pages > Connect to Git)

| Setting | Value |
| --- | --- |
| Repository | `latinlineroses-png/welyflor-website-preview` |
| Production branch | `main` |
| Framework preset | None |
| Build command | `node cloudflare/build.mjs` |
| Build output directory | `dist` |
| Root directory | *(empty = repository root; `functions/` is found there)* |
| Environment variable | `NODE_VERSION` = `22` |
| Preview branches | "None" or "Custom: p2/*" (each preview build counts toward 500 builds/month) |

Production variables (Settings > Variables and Secrets, type **Secret** for the client secret; never in git):
`MS_TENANT_ID`, `MS_CLIENT_ID`, `MS_CLIENT_SECRET`, `MAIL_FROM` (`sales@welyflor.com`; owner 2026-12-15: all website mail to and from sales@).
Optional: `MAIL_TO_EUROPE`, `MAIL_TO_DEFAULT`, `TURNSTILE_SECRET_KEY`, KV binding `RATE_LIMIT`.

**Until Microsoft 365 is connected (owner 2026-12-13):** set only `GMAIL_RELAY_URL` (the Apps Script web-app URL)
and `GMAIL_RELAY_KEY` (type **Secret**, the KEY in the script). Every form message then goes from Welyflor's Google
account to the owner (`cloudflare/gmail-relay.gs`). As soon as the `MS_*` variables exist, Microsoft 365 is used instead.
Preview variables: `MAIL_DRY_RUN` = `1` (forms are validated but nothing is sent).

## What the build writes

- HTML without the preview `noindex` meta; own URLs in the form Pages serves (`/catalog`, not `/catalog.html`,
  which Pages 308-redirects); self-hosted fonts (`cloudflare/fonts`, no Google request).
- `robots.txt`, `sitemap.xml` (from every page's canonical + hreflang; `lastmod` = the day the page's own text last changed, `tools/lastmod.json`; variety photos), `404.html` (`cloudflare/404.html`).
- `_headers` (`cloudflare/_headers`): security headers, cache times, `X-Robots-Tag: noindex` on `*.pages.dev`.
- `_redirects` from `cloudflare/redirects.txt`: old WordPress URLs, 301. A target that no longer exists falls back
  to the next one in the line (e.g. a dropped variety -> `/catalog`). Static rules are written before splats
  (Pages only allows 100 rules after the first splat).
- `_routes.json`: only `/send.php` and `/geo.php` run a Function; all other requests are free static requests.

## Functions

- `POST /send.php` (`functions/send.php.js`, logic `functions/_lib/contact.js`): same JSON as the old PHP; honeypot,
  3-second minimum, same-origin check, 5 messages/hour/IP (KV if bound, else per isolate), optional Turnstile,
  mail via Microsoft Graph `POST /users/{MAIL_FROM}/sendMail` (app-only token, `Mail.Send` application permission
  restricted to that one mailbox).
- `GET /geo.php` (`functions/geo.php.js`): `{"country":"PL"}` from `request.cf.country` / `CF-IPCountry`.

## Test locally (no Cloudflare account needed)

```sh
node cloudflare/build.mjs
node --test cloudflare/test/                       # Functions with mocked Graph/Turnstile, no network
npx wrangler pages dev dist --ip 127.0.0.1 --port 8793 --binding MAIL_DRY_RUN=1   # full emulation incl. _headers/_redirects
```

`tools/publish-preview.sh` (in the source folder) must keep excluding `cloudflare`, `functions`, `.gitignore` and
`dist`, otherwise its `rsync --delete` removes them from the repository.
