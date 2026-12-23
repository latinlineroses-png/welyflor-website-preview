/* Welyflor site behaviour */
(function () {
  var root = document.documentElement;
  var I = window.WF_I18N || { t: function (k) { return k; }, lang: 'en', country: null };
  var t = function (k, v) { return I.t(k, v); };

  // Webshop links in ONE place. Welyflor Trade (Holland box webshop) is not live yet: fill in its URL here and every
  // button marked data-shop="trade" opens it; until then those buttons scroll to the Welyflor Trade section.
  var SHOPS = { trade: '' /* e.g. 'https://trade.welyflor.com' */ };
  document.querySelectorAll('[data-shop]').forEach(function (a) {
    var u = SHOPS[a.getAttribute('data-shop')];
    if (u) { a.href = u; a.target = '_blank'; a.rel = 'noopener'; }
  });

  // Kraków: shown only to visitors from Poland (owner 2026-12-01), switched in assets/i18n.js setKrakow (preview: ?krakow=1).
  function hubTexts() {
    var on = root.getAttribute('data-krakow') === 'on';
    document.querySelectorAll('.hubcount').forEach(function (el) { el.textContent = t(on ? 'strip.hubs3' : 'strip.hubs2'); });
    document.querySelectorAll('.hubnames').forEach(function (el) { el.textContent = on ? 'Miami · Amsterdam · Kraków' : 'Miami · Amsterdam'; });
  }
  hubTexts();
  document.addEventListener('wf:lang', hubTexts);

  // WhatsApp contact, routed by visitor country (owner 2026-11-30). The ONLY place for these numbers.
  // Country comes from geo.php via assets/i18n.js (test: ?geo=DE / ?geo=PL / ?geo=EC). Unknown -> Sven.
  var WA = {
    lars:  { number: '31618248582',  countries: ['DE', 'GB', 'NL', 'FR', 'AT', 'CH'] }, // Lars  +31 6 18248582
    dawid: { number: '48514909019',  countries: ['PL'] },                               // Dawid +48 514 909 019
    sven:  { number: '593999214269', countries: [] }                                    // Sven  +593 99 921 4269 (everyone else)
  };
  function waContact(cc) {
    for (var k in WA) if (WA[k].countries.indexOf(cc) >= 0) return k;
    return 'sven';
  }
  var fab = document.createElement('a');
  fab.className = 'wa-fab'; fab.target = '_blank'; fab.rel = 'noopener'; fab.setAttribute('data-wa', '');
  fab.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2c0 1.3.9 2.5 1.1 2.7.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>';
  document.body.appendChild(fab);
  function waLinks() {
    var who = waContact(I.country), url = 'https://wa.me/' + WA[who].number + '?text=' + encodeURIComponent(t('wa.greet'));
    document.querySelectorAll('[data-wa]').forEach(function (a) { a.href = url; a.setAttribute('data-wa', who); });
    fab.setAttribute('aria-label', t('wa.fab')); fab.title = t('wa.fab');
  }
  waLinks();
  document.addEventListener('wf:lang', waLinks);
  document.addEventListener('wf:geo', waLinks);

  // Header: transparent over the hero, solid after scrolling (always solid on pages without a hero)
  var hdr = document.querySelector('.hdr');
  var hasHero = !!document.querySelector('.hero');
  var mbar = document.getElementById('mbar');
  function onScroll() {
    var y = window.scrollY;
    if (hdr) hdr.classList.toggle('is-solid', !hasHero || y > 40);
    if (mbar) { var sh = y > window.innerHeight * 0.8; mbar.classList.toggle('show', sh); document.body.classList.toggle('mbar-on', sh); }
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Order menu
  var ob = document.getElementById('orderBtn'), om = document.getElementById('orderMenu');
  if (ob && om) {
    ob.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = om.classList.toggle('is-open');
      ob.setAttribute('aria-expanded', open);
    });
    document.addEventListener('click', function (e) { if (!om.contains(e.target)) { om.classList.remove('is-open'); ob.setAttribute('aria-expanded', false); } });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') om.classList.remove('is-open'); });
  }

  // Header fit: translated menus differ in length. If the full menu does not fit next to the buttons, use the burger menu.
  var hin = document.querySelector('.hdr__in'), navEl = document.getElementById('nav'), cta = document.querySelector('.hdr__cta');
  function fitHeader() {
    if (!hdr || !hin || !navEl || !cta) return;
    if (window.innerWidth <= 1080) { hdr.classList.remove('hdr--compact'); return; } // CSS media query handles phones/tablets
    if (navEl.classList.contains('is-open')) return;
    hdr.classList.remove('hdr--compact');
    var last = navEl.querySelector('a:last-of-type');
    var tooWide = navEl.scrollWidth > navEl.clientWidth + 1 || hin.scrollWidth > hin.clientWidth + 1 || (last && last.getBoundingClientRect().right > cta.getBoundingClientRect().left - 4);
    hdr.classList.toggle('hdr--compact', tooWide);
  }
  fitHeader();
  window.addEventListener('resize', fitHeader);
  document.addEventListener('wf:lang', fitHeader);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitHeader);

  // Mobile menu (the language switcher sits inside it on phones)
  var bg = document.getElementById('burger'), nav = document.getElementById('nav');
  if (bg && nav) {
    bg.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      bg.setAttribute('aria-expanded', open);
      if (open && hdr) hdr.classList.add('is-solid');
    });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) { nav.classList.remove('is-open'); bg.setAttribute('aria-expanded', false); } });
  }

  // Reveal on scroll
  var els = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach(function (el) { io.observe(el); });
  } else { els.forEach(function (el) { el.classList.add('in'); }); }

  // "Open an account" links preselect the market in the contact form
  document.querySelectorAll('[data-region]').forEach(function (a) {
    a.addEventListener('click', function () {
      var sel = document.getElementById('regionSelect');
      if (sel) sel.value = a.getAttribute('data-region');
    });
  });

  // Forms -> sent straight away by send.php on the web server (no mail program opens). The visitor stays on the page.
  // Cloudflare Turnstile (spam check, usually invisible). The server (functions/_lib/contact.js) requires the token
  // once TURNSTILE_SECRET_KEY is set in Cloudflare Pages. Site key is public.
  var TS_KEY = '0x4AAAAAAGxPk9L89wnZwTMG', tsLoad = null;
  function loadTs() {
    if (tsLoad) return tsLoad;
    tsLoad = new Promise(function (res) {
      window.wfTsLoaded = function () { res(window.turnstile || null); };
      var s = document.createElement('script');
      s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=wfTsLoaded';
      s.async = true; s.defer = true; s.onerror = function () { res(null); };
      document.head.appendChild(s);
    });
    return tsLoad;
  }
  function tsToken(ts, wid, ms) { // the token can take a moment; wait up to ms
    return new Promise(function (res) {
      var end = Date.now() + ms;
      (function poll() {
        var v = ts && wid != null ? ts.getResponse(wid) : '';
        if (v || !ts || wid == null || Date.now() > end) return res(v || '');
        setTimeout(poll, 250);
      })();
    });
  }

  document.querySelectorAll('.js-mailform').forEach(function (f) {
    var started = Date.now();
    var tsBox = document.createElement('div'); tsBox.className = 'ts-box full';
    var ts = null, wid = null, ready = null;
    // Turnstile (~2.6 MB) loads only when the visitor gets near the form: form scrolled into view, focused, touched,
    // or at the latest on submit (owner 2026-12-23: lighter home page). The submit handler waits for it.
    function ensureTs() {
      if (ready) return ready;
      ready = loadTs().then(function (api) {
        if (!api) return;
        ts = api;
        try { wid = api.render(tsBox, { sitekey: TS_KEY, appearance: 'interaction-only', size: 'flexible' }); } catch (x) { wid = null; }
      });
      return ready;
    }
    ['focusin', 'pointerdown', 'touchstart'].forEach(function (ev) { f.addEventListener(ev, ensureTs, { once: true, passive: true }); });
    if ('IntersectionObserver' in window) {
      var tio = new IntersectionObserver(function (en) {
        if (en.some(function (x) { return x.isIntersecting; })) { tio.disconnect(); ensureTs(); }
      }, { rootMargin: '200px 0px' });
      tio.observe(f);
    }
    var hp = document.createElement('input'); // honeypot: hidden from people, bots fill it
    hp.type = 'text'; hp.name = 'website'; hp.tabIndex = -1; hp.autocomplete = 'off'; hp.className = 'hp'; hp.setAttribute('aria-hidden', 'true');
    f.appendChild(hp);
    f.appendChild(tsBox);
    var msg = document.createElement('p'); msg.className = 'form-msg full'; msg.setAttribute('role', 'status'); f.appendChild(msg);
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = f.querySelector('button[type=submit]'), kids = Array.prototype.slice.call(btn.childNodes); // same nodes back later (keeps their translations)
      var data = { form: f.getAttribute('data-subject') || 'Website', t: started };
      new FormData(f).forEach(function (v, k) { data[k] = v; });
      btn.disabled = true; btn.textContent = t('form.sending'); msg.className = 'form-msg full'; msg.textContent = '';
      ensureTs()
        .then(function () { return tsToken(ts, wid, 8000); })
        .then(function (tok) {
          if (tok) data['cf-turnstile-response'] = tok;
          return fetch(((window.WF_I18N && window.WF_I18N.root) || '') + 'send.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
        })
        .then(function (r) { return r.json().catch(function () { return { ok: false }; }); })
        .then(function (r) {
          if (!r.ok) throw new Error(r.error || '');
          f.reset(); msg.className = 'form-msg full ok';
          msg.textContent = t('form.ok');
        })
        .catch(function (err) {
          msg.className = 'form-msg full err';
          // send.php answers in English: show a translated message instead
          var e = (err && err.message) || '';
          msg.textContent = /valid email/i.test(e) ? t('form.errInvalid') : /too many/i.test(e) ? t('form.errRate') : t('form.err');
        })
        .then(function () {
          if (ts && wid != null) { try { ts.reset(wid); } catch (x) { /* widget gone */ } } // a token works only once
          btn.disabled = false; btn.textContent = ''; kids.forEach(function (n) { btn.appendChild(n); });
        });
    });
  });

  // Featured varieties carousel (home)
  var vars = document.getElementById('vars');
  var CAT = window.WELYFLOR_CATALOG || [];
  if (vars && CAT.length) {
    var pick = ['Pink Floyd', 'Wild Spirit', 'Mondial', 'Explorer', 'Country Blues', 'Brighton', 'Mother of Pearl', 'Coral Reef', 'Freedom', 'Deep Purple', 'Tiffany', 'Playa Blanca', 'Cherry O!', 'High Magic'];
    pick.map(function (n) { return CAT.find(function (c) { return c.name === n; }); }).filter(Boolean).forEach(function (v) {
      var a = document.createElement('a');
      a.className = 'var'; a.href = 'rose-' + v.name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '.html'; // own variety page (SEO)
      a.innerHTML = '<img loading="lazy" alt=""><div><b></b><small></small></div>';
      a.querySelector('img').src = ((window.WF_I18N && window.WF_I18N.root) || '') + v.img;
      a.querySelector('b').textContent = v.name;
      a._v = v;
      vars.appendChild(a);
    });
    var more = document.createElement('a');
    more.className = 'var var--more'; more.href = 'catalog.html';
    vars.appendChild(more);
    var varTexts = function () {
      vars.querySelectorAll('.var').forEach(function (a) {
        if (!a._v) return;
        a.querySelector('img').alt = t('var.alt', { name: a._v.name });
        a.querySelector('small').textContent = t('col.' + a._v.color);
      });
      more.innerHTML = '<span>' + t('var.more', { n: CAT.length }) + '</span>';
    };
    varTexts();
    document.addEventListener('wf:lang', varTexts);
    document.querySelectorAll('[data-scroll]').forEach(function (b) {
      b.addEventListener('click', function () { vars.scrollBy({ left: +b.getAttribute('data-scroll') * 560, behavior: 'smooth' }); });
    });
  }

  var yr = document.getElementById('yr'); if (yr) yr.textContent = new Date().getFullYear();
})();
