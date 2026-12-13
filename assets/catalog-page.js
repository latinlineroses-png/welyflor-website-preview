/* Catalog page: colour filter + search over window.WELYFLOR_CATALOG (assets/catalog.js) */
(function () {
  var CAT = window.WELYFLOR_CATALOG || [];
  var I = window.WF_I18N, t = function (k, v) { return I ? I.t(k, v) : k; }; // colour names etc. in assets/i18n.js (col.<group>)
  var DOT = { 'White': '#fbfaf5', 'Cream': '#f3e6c4', 'Yellow': '#f6cd2a', 'Orange': '#f07b22', 'Peach': '#f6b38e', 'Coral': '#f26b5b', 'Pink': '#ee7fa5', 'Light Pink': '#f7c6d4', 'Hot Pink': '#e0287a', 'Red': '#b5121b', 'Lavender': '#a78bc9', 'Green': '#b9d36b', 'Sand': '#d4b48f', 'Bicolor': 'linear-gradient(135deg,#f6cd2a 50%,#e0287a 50%)', 'Novelty': 'linear-gradient(135deg,#8a6a52 50%,#d4b48f 50%)' };
  var ORDER = Object.keys(DOT);
  var grid = document.getElementById('grid'), sw = document.getElementById('sw'), q = document.getElementById('q'), count = document.getElementById('count'), empty = document.getElementById('empty');
  var active = 'All';
  var colors = ['All'].concat(ORDER.filter(function (c) { return CAT.some(function (v) { return v.color === c; }); }));
  colors.forEach(function (c) {
    var b = document.createElement('button');
    b.className = 'sw'; b.type = 'button'; b.setAttribute('aria-pressed', c === 'All');
    b.innerHTML = (c === 'All' ? '' : '<i></i>') + '<span></span>';
    b._c = c;
    if (c !== 'All') b.querySelector('i').style.background = DOT[c];
    b.addEventListener('click', function () { active = c; sw.querySelectorAll('.sw').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); render(); });
    sw.appendChild(b);
  });
  // Cards are pre-rendered in the HTML by tools/build-pages.py (crawlable names + images); build them only if missing.
  var ROOT = (I && I.root) || '';
  var cards = CAT.map(function (v) {
    var a = document.getElementById(v.name);
    if (!a || !grid.contains(a)) {
      a = document.createElement('a');
      a.className = 'var'; a.id = v.name; a.href = '#' + encodeURIComponent(v.name);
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
      var show = (active === 'All' || c.v.color === active) && (!s || c.v.name.toLowerCase().indexOf(s) >= 0);
      c.el.hidden = !show; if (show) n++;
    });
    count.textContent = t('cat.count', { n: n, total: CAT.length });
    empty.hidden = n > 0;
  }
  function texts() { // (re)labels in the current language
    sw.querySelectorAll('.sw').forEach(function (b) { b.querySelector('span').textContent = b._c === 'All' ? t('cat.all') : t('col.' + b._c); });
    cards.forEach(function (c) { c.el.querySelector('img').alt = t('var.alt', { name: c.v.name }); var sm = c.el.querySelector('small'); sm.removeAttribute('data-i18n'); sm.textContent = t('col.' + c.v.color); });
    render();
  }
  q.addEventListener('input', render);
  texts();
  document.addEventListener('wf:lang', texts);
  var h = decodeURIComponent(location.hash.slice(1));
  var hit = h && document.getElementById(h);
  if (hit) { hit.classList.add('hl'); setTimeout(function () { hit.scrollIntoView({ block: 'center' }); }, 50); }
})();
