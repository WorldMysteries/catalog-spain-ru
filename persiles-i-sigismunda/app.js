(function () {
  var root = document.documentElement;
  function get(k, d) { try { var v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function getJSON(k, d) { try { return JSON.parse(get(k, '')) || d; } catch (e) { return d; } }

  // theme + font size
  var theme = root.getAttribute('data-theme') || 'paper';
  function markTheme() {
    document.querySelectorAll('[data-theme-set]').forEach(function (b) {
      b.classList.toggle('on', b.getAttribute('data-theme-set') === root.getAttribute('data-theme'));
    });
  }
  document.querySelectorAll('[data-theme-set]').forEach(function (b) {
    b.addEventListener('click', function () {
      var t = b.getAttribute('data-theme-set');
      root.setAttribute('data-theme', t); set('pers-theme', t); markTheme();
    });
  });
  markTheme();
  document.querySelectorAll('[data-size]').forEach(function (b) {
    b.addEventListener('click', function () {
      var cur = parseInt(getComputedStyle(root).getPropertyValue('--fs')) || 19;
      var n = Math.max(14, Math.min(28, cur + parseInt(b.getAttribute('data-size')) * 1));
      root.style.setProperty('--fs', n + 'px'); set('pers-size', n);
    });
  });

  // progress ribbon
  var bar = document.querySelector('.ribbon i');
  function prog() {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    var p = h > 0 ? Math.min(1, window.scrollY / h) : 0;
    if (bar) bar.style.width = (p * 100) + '%';
    return p;
  }

  var body = document.body;
  var slug = body.getAttribute('data-slug');

  if (slug) {
    // chapter page
    var title = body.getAttribute('data-title');
    var readKey = 'pers-read', posKey = 'pers-pos';
    var pos = getJSON(posKey, {});
    var ticking = false, maxP = 0;
    window.addEventListener('scroll', function () {
      if (ticking) return; ticking = true;
      requestAnimationFrame(function () {
        var p = prog(); ticking = false; if (p > maxP) maxP = p;
        pos[slug] = p; set(posKey, JSON.stringify(pos));
        set('pers-last', slug);
        if (maxP > 0.9) {
          var r = getJSON(readKey, {}); if (!r[slug]) { r[slug] = 1; set(readKey, JSON.stringify(r)); }
        }
      });
    }, { passive: true });
    prog();
    // restore position (unless hash)
    if (!location.hash && pos[slug] > 0.01 && pos[slug] < 0.97) {
      window.addEventListener('load', function () {
        var h = document.documentElement.scrollHeight - window.innerHeight;
        window.scrollTo(0, h * pos[slug]);
      });
    }
    // bookmarks
    var btn = document.getElementById('bm-btn');
    function bms() { return getJSON('pers-bm', []); }
    function paintBm() {
      var has = bms().some(function (b) { return b.slug === slug; });
      btn.textContent = has ? '★ В закладках' : '☆ Закладка';
      btn.classList.toggle('on', has);
    }
    if (btn) {
      btn.addEventListener('click', function () {
        var list = bms();
        var i = list.findIndex(function (b) { return b.slug === slug; });
        if (i >= 0) list.splice(i, 1);
        else list.push({ slug: slug, title: title, p: prog(), t: Date.now() });
        set('pers-bm', JSON.stringify(list)); paintBm();
      });
      paintBm();
    }
    // arrow-key navigation
    document.addEventListener('keydown', function (e) {
      if (e.target.tagName === 'INPUT' || e.altKey || e.ctrlKey || e.metaKey) return;
      var sel = e.key === 'ArrowLeft' ? '.pager a.prev' : e.key === 'ArrowRight' ? '.pager a.next' : null;
      if (!sel) return; var a = document.querySelector(sel); if (a) location.href = a.href;
    });
    // footnote popovers
    var pop = document.getElementById('notepop');
    document.querySelectorAll('a.fn').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var n = a.getAttribute('data-n');
        var li = document.getElementById('n' + n);
        if (!li || !pop) return;
        e.preventDefault();
        var t = li.querySelector('.nt');
        pop.innerHTML = '<b>[' + n + ']</b> ' + t.innerHTML + '<a class="x" href="#n' + n + '">К примечанию внизу ↓</a>';
        pop.hidden = false;
        var r = a.getBoundingClientRect();
        var left = Math.max(12, Math.min(window.scrollX + r.left - 20, window.scrollX + document.documentElement.clientWidth - pop.offsetWidth - 12));
        pop.style.left = left + 'px';
        pop.style.top = (window.scrollY + r.bottom + 8) + 'px';
      });
    });
    document.addEventListener('click', function (e) {
      if (pop && !pop.hidden && !e.target.closest('.notepop') && !e.target.closest('a.fn')) pop.hidden = true;
    });
  } else {
    // home page
    var read = getJSON('pers-read', {});
    document.querySelectorAll('.tgroup li').forEach(function (li) {
      if (read[li.getAttribute('data-slug')]) li.classList.add('read');
    });
    var last = get('pers-last', '');
    var cont = document.getElementById('continue');
    if (last && cont) {
      var a = document.querySelector('.tgroup li[data-slug="' + last + '"] a');
      if (a) { cont.href = a.href; cont.textContent = 'Продолжить: ' + a.querySelector('.t-title').textContent; }
    }
    // tabs
    var tabs = document.querySelectorAll('.tabs button');
    tabs.forEach(function (t) {
      t.addEventListener('click', function () {
        var k = t.getAttribute('data-tab');
        tabs.forEach(function (x) { x.classList.toggle('on', x === t); });
        document.querySelectorAll('.tgroup').forEach(function (g) {
          g.hidden = !(k === 'all' || g.getAttribute('data-group') === k);
        });
      });
    });
    // bookmarks list
    var ul = document.getElementById('bm-list');
    function paint() {
      var list = getJSON('pers-bm', []);
      if (!list.length) return;
      ul.innerHTML = '';
      list.forEach(function (b, i) {
        var li = document.createElement('li');
        var a = document.createElement('a'); a.href = b.slug + '.html';
        a.textContent = b.title;
        var s = document.createElement('small'); s.textContent = 'прочитано ' + Math.round((b.p || 0) * 100) + '%';
        a.appendChild(s);
        a.addEventListener('click', function () {
          var pos = getJSON('pers-pos', {}); pos[b.slug] = b.p || 0; set('pers-pos', JSON.stringify(pos));
        });
        var x = document.createElement('button'); x.textContent = '×'; x.title = 'Удалить';
        x.addEventListener('click', function () {
          var l = getJSON('pers-bm', []); l.splice(i, 1); set('pers-bm', JSON.stringify(l)); location.reload();
        });
        li.appendChild(a); li.appendChild(x); ul.appendChild(li);
      });
    }
    paint(); prog();
    window.addEventListener('scroll', prog, { passive: true });
  }
})();
