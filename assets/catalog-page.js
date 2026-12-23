/* Catalog page: colour filter + search over window.WELYFLOR_CATALOG (assets/catalog.js) */
(function () {
  var CAT = window.WELYFLOR_CATALOG || [];
  var I = window.WF_I18N, t = function (k, v) { return I ? I.t(k, v) : k; }; // colour names etc. in assets/i18n.js (col.<group>)
  var DOT = { 'White': '#fbfaf5', 'Cream': '#f3e6c4', 'Yellow': '#f6cd2a', 'Orange': '#f07b22', 'Peach': '#f6b38e', 'Coral': '#f26b5b', 'Pink': '#ee7fa5', 'Light Pink': '#f7c6d4', 'Hot Pink': '#e0287a', 'Red': '#b5121b', 'Lavender': '#a78bc9', 'Green': '#b9d36b', 'Sand': '#d4b48f', 'Bicolor': 'linear-gradient(135deg,#f6cd2a 50%,#e0287a 50%)', 'Novelty': 'linear-gradient(135deg,#8a6a52 50%,#d4b48f 50%)' };
  var ORDER = Object.keys(DOT);
  var grid = document.getElementById('grid'), sw = document.getElementById('sw'), q = document.getElementById('q'), count = document.getElementById('count'), empty = document.getElementById('empty');
  var active = 'All';
  // owner 2026-12-13: fewer, calmer filters, 16 colours grouped into 8
  var GROUPS = [['White', 'Cream'], ['Yellow'], ['Orange', 'Peach', 'Coral'], ['Pink', 'Light Pink', 'Hot Pink'], ['Red'], ['Lavender'], ['Green'], ['Bicolor', 'Novelty', 'Sand']];
  var GDOT = { 'White': 'linear-gradient(135deg,#fbfaf5 50%,#f3e6c4 50%)', 'Orange': 'linear-gradient(135deg,#f07b22 50%,#f6b38e 50%)', 'Pink': 'linear-gradient(135deg,#ee7fa5 50%,#f7c6d4 50%)', 'Bicolor': DOT['Bicolor'] };
  var inGroup = function (g, c) { return g === 'All' || GROUPS.some(function (x) { return x[0] === g && x.indexOf(c) >= 0; }); };
  var colors = ['All'].concat(GROUPS.filter(function (g) { return CAT.some(function (v) { return g.indexOf(v.color) >= 0; }); }).map(function (g) { return g[0]; }));
  colors.forEach(function (c) {
    var b = document.createElement('button');
    b.className = 'sw'; b.type = 'button'; b.setAttribute('aria-pressed', c === 'All');
    b.innerHTML = (c === 'All' ? '' : '<i></i>') + '<span></span>';
    b._c = c;
    if (c !== 'All') b.querySelector('i').style.background = GDOT[c] || DOT[c];
    b.addEventListener('click', function () { active = c; sw.querySelectorAll('.sw').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); render(); });
    sw.appendChild(b);
  });
  // Cards are pre-rendered in the HTML by tools/build-pages.py (crawlable names + images); build them only if missing.
  var ROOT = (I && I.root) || '';
  // variety page slug, same as tools/seo-pages.mjs
  var slug = function (n) { return n.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); };
  var cards = CAT.map(function (v) {
    var a = document.getElementById(v.name);
    if (!a || !grid.contains(a)) {
      a = document.createElement('a');
      a.className = 'var'; a.id = v.name; a.href = 'rose-' + slug(v.name) + '.html';
      a.innerHTML = '<img loading="lazy" alt=""><div><b></b><span class="vmeta"><small></small><em></em></span></div>';
      a.querySelector('img').src = ROOT + v.img;
      a.querySelector('b').textContent = v.name;
      grid.appendChild(a);
    }
    return { el: a, v: v };
  });
  function render() {
    var s = (q.value || '').trim().toLowerCase(), n = 0;
    cards.forEach(function (c) {
      var show = inGroup(active, c.v.color) && (!s || c.v.name.toLowerCase().indexOf(s) >= 0);
      c.el.hidden = !show; if (show) n++;
    });
    count.textContent = t('cat.count', { n: n, total: CAT.length });
    empty.hidden = n > 0;
  }
  function texts() { // (re)labels in the current language
    sw.querySelectorAll('.sw').forEach(function (b) { var g = GROUPS.filter(function (x) { return x[0] === b._c; })[0] || [b._c]; b.querySelector('span').textContent = b._c === 'All' ? t('cat.all') : g.slice(0, 2).map(function (c) { return t('col.' + c); }).join(' & '); });
    cards.forEach(function (c) { c.el.querySelector('img').alt = t('var.alt', { name: c.v.name }); var sm = c.el.querySelector('small'); sm.removeAttribute('data-i18n'); sm.textContent = t('col.' + c.v.color); });
    render();
  }
  cards.forEach(function (c) { var im = c.el.querySelector('img'); if (im.complete) im.classList.add('ok'); else im.addEventListener('load', function () { im.classList.add('ok'); }); });
  q.addEventListener('input', render);
  texts();
  document.addEventListener('wf:lang', texts);
  var h = decodeURIComponent(location.hash.slice(1));
  var hit = h && document.getElementById(h);
  if (hit) { hit.classList.add('hl'); setTimeout(function () { hit.scrollIntoView({ block: 'center' }); }, 50); }
})();
