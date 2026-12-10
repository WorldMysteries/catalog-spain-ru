/* ==========================================================================
   «Донья Перфекта» — слой чтения на чистом JS
   Темы, кегль, шрифт, интерлиньяж, оглавление-дровер, закладки,
   прогресс и восстановление позиции. Всё хранится в localStorage.
   ========================================================================== */
(function () {
  'use strict';

  var STORE_KEY = 'dp-reader-v1';
  var EP_IDS = ['ep1','ep2','ep3','ep4','ep5','ep6','ep7','ep8','ep9','ep10','ep11','ep12','ep13'];

  var DEFAULTS = {
    theme: 'paper', size: 19, font: 'serif', leading: 'cozy',
    marks: {}, done: {}, bookmarks: [], last: null
  };

  function loadStore() {
    var s = {};
    try {
      var raw = localStorage.getItem(STORE_KEY);
      s = raw ? JSON.parse(raw) : {};
    } catch (e) { s = {}; }
    return {
      theme: s.theme || DEFAULTS.theme,
      size: s.size || DEFAULTS.size,
      font: s.font || DEFAULTS.font,
      leading: s.leading || DEFAULTS.leading,
      marks: (s.marks && typeof s.marks === 'object') ? s.marks : {},
      done: (s.done && typeof s.done === 'object') ? s.done : {},
      bookmarks: Array.isArray(s.bookmarks) ? s.bookmarks : [],
      last: s.last || null
    };
  }

  var store = loadStore();
  var saveTimer = null;
  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch (e) {}
  }
  function saveSoon() {
    if (saveTimer) return;
    saveTimer = setTimeout(function () { saveTimer = null; save(); }, 250);
  }

  var root = document.documentElement;
  var body = document.body;
  var pageId = body ? body.getAttribute('data-page') : null;

  /* ---------------- Settings ---------------- */
  function applySettings() {
    root.dataset.theme = store.theme;
    root.dataset.readfont = store.font;
    root.dataset.readleading = store.leading;
    root.style.setProperty('--read-size', store.size + 'px');
    syncSettingsUI();
  }

  function syncSettingsUI() {
    document.querySelectorAll('[data-theme-set]').forEach(function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-theme-set') === store.theme);
      b.setAttribute('aria-pressed', b.getAttribute('data-theme-set') === store.theme ? 'true' : 'false');
    });
    var range = document.getElementById('fontRange');
    var val = document.getElementById('fontRangeVal');
    if (range) range.value = store.size;
    if (val) val.textContent = store.size;
    document.querySelectorAll('[data-font-set]').forEach(function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-font-set') === store.font);
    });
    document.querySelectorAll('[data-leading-set]').forEach(function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-leading-set') === store.leading);
    });
  }

  function wireSettings() {
    var panel = document.getElementById('settingsPanel');
    var openBtn = document.getElementById('settingsOpen');
    var closeBtn = document.getElementById('settingsClose');

    function openPanel() {
      if (!panel) return;
      panel.hidden = false;
      if (openBtn) openBtn.setAttribute('aria-expanded', 'true');
    }
    function closePanel() {
      if (!panel) return;
      panel.hidden = true;
      if (openBtn) openBtn.setAttribute('aria-expanded', 'false');
    }
    function togglePanel() { panel && panel.hidden ? openPanel() : closePanel(); }

    if (openBtn) openBtn.addEventListener('click', function (e) { e.stopPropagation(); togglePanel(); });
    if (closeBtn) closeBtn.addEventListener('click', closePanel);
    if (panel) panel.addEventListener('click', function (e) { e.stopPropagation(); });
    document.addEventListener('pointerdown', function (e) {
      if (panel && !panel.hidden && !panel.contains(e.target) && e.target !== openBtn && !(openBtn && openBtn.contains(e.target))) closePanel();
    });

    document.querySelectorAll('[data-theme-set]').forEach(function (b) {
      b.addEventListener('click', function () { store.theme = b.getAttribute('data-theme-set'); applySettings(); save(); });
    });
    document.querySelectorAll('[data-font-set]').forEach(function (b) {
      b.addEventListener('click', function () { store.font = b.getAttribute('data-font-set'); applySettings(); save(); });
    });
    document.querySelectorAll('[data-leading-set]').forEach(function (b) {
      b.addEventListener('click', function () { store.leading = b.getAttribute('data-leading-set'); applySettings(); save(); });
    });
    var range = document.getElementById('fontRange');
    if (range) range.addEventListener('input', function () {
      store.size = parseInt(range.value, 10) || 19;
      applySettings(); saveSoon();
    });
    var reset = document.getElementById('settingsReset');
    if (reset) reset.addEventListener('click', function () {
      store.theme = DEFAULTS.theme; store.size = DEFAULTS.size; store.font = DEFAULTS.font; store.leading = DEFAULTS.leading;
      applySettings(); save();
    });
  }

  /* ---------------- Drawer (TOC) ---------------- */
  function wireDrawer() {
    var drawer = document.getElementById('drawer');
    var overlay = document.getElementById('drawerOverlay');
    var openBtn = document.getElementById('drawerOpen');
    var closeBtn = document.getElementById('drawerClose');
    if (!drawer || !overlay) return;

    function openDrawer() {
      overlay.hidden = false; drawer.hidden = false;
      requestAnimationFrame(function () {
        overlay.classList.add('is-open');
        drawer.classList.add('is-open');
      });
      if (openBtn) openBtn.setAttribute('aria-expanded', 'true');
      body.style.overflow = 'hidden';
      if (closeBtn) setTimeout(function () { closeBtn.focus({ preventScroll: true }); }, 120);
    }
    function closeDrawer() {
      overlay.classList.remove('is-open');
      drawer.classList.remove('is-open');
      if (openBtn) openBtn.setAttribute('aria-expanded', 'false');
      body.style.overflow = '';
      setTimeout(function () { overlay.hidden = true; drawer.hidden = true; }, 480);
      if (openBtn) openBtn.focus({ preventScroll: true });
    }

    if (openBtn) openBtn.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    overlay.addEventListener('click', closeDrawer);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (drawer.classList.contains('is-open')) closeDrawer();
        var panel = document.getElementById('settingsPanel');
        if (panel && !panel.hidden) panel.hidden = true;
      }
    });

    var search = document.getElementById('drawerSearch');
    if (search) {
      search.addEventListener('input', function () {
        var q = search.value.trim().toLowerCase();
        var nav = document.getElementById('drawerNav');
        if (!nav) return;
        var visible = 0;
        nav.querySelectorAll('.d-link').forEach(function (a) {
          var hay = (a.getAttribute('data-search') || a.textContent || '').toLowerCase();
          var show = !q || hay.indexOf(q) !== -1;
          a.style.display = show ? '' : 'none';
          if (show) visible++;
        });
        nav.querySelectorAll('.d-part').forEach(function (p) {
          var el = p.nextElementSibling, any = false;
          while (el && !el.classList.contains('d-part')) {
            if (el.classList.contains('d-link') && el.style.display !== 'none') { any = true; break; }
            el = el.nextElementSibling;
          }
          p.style.display = (!q || any) ? '' : 'none';
        });
        var empty = document.getElementById('dEmpty');
        if (empty) empty.classList.toggle('is-show', q.length > 0 && visible === 0);
      });
    }
  }

  function drawerLink(id) {
    return document.querySelector('#drawerNav .d-link[data-key="' + id + '"]');
  }

  /* ---------------- Bookmarks ---------------- */
  function renderBookmarks() {
    var box = document.getElementById('bookmarkList');
    var chips = document.getElementById('bmChips');
    if (!box || !chips) return;
    chips.innerHTML = '';
    var items = store.bookmarks.filter(function (id) { return !!drawerLink(id); });
    box.hidden = items.length === 0;
    items.forEach(function (id) {
      var link = drawerLink(id);
      var titleNode = link.querySelector('.d-link__t');
      var label = titleNode ? titleNode.childNodes[0].textContent.trim() : id;
      var a = document.createElement('a');
      a.className = 'bm-chip';
      a.href = link.getAttribute('href');
      a.textContent = '★ ' + label;
      chips.appendChild(a);
    });
  }

  function wireBookmark() {
    var btn = document.getElementById('bookmarkBtn');
    if (!btn) return;
    if (!pageId || EP_IDS.indexOf(pageId) === -1) { btn.style.display = 'none'; return; }
    function sync() {
      var on = store.bookmarks.indexOf(pageId) !== -1;
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      btn.setAttribute('aria-label', on ? 'Убрать закладку' : 'Добавить в закладки');
    }
    btn.addEventListener('click', function () {
      var i = store.bookmarks.indexOf(pageId);
      if (i === -1) store.bookmarks.push(pageId); else store.bookmarks.splice(i, 1);
      save(); sync(); renderBookmarks();
    });
    sync();
  }

  /* ---------------- Reading progress & position ---------------- */
  var bar = document.getElementById('progressBar');
  var pct = document.getElementById('readPct');

  function docMetrics() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    return { max: Math.max(1, max), y: window.scrollY || window.pageYOffset || 0 };
  }

  function currentFraction() {
    var m = docMetrics();
    return Math.min(1, Math.max(0, m.y / m.max));
  }

  function globalReadCount() {
    return EP_IDS.filter(function (id) {
      return !!store.done[id] || (store.marks[id] && store.marks[id].p >= 0.92);
    }).length;
  }

  function renderGlobalProgress() {
    var n = globalReadCount();
    var bar2 = document.getElementById('bookProgressBar');
    var txt = document.getElementById('bookProgressText');
    var pc = document.getElementById('bookProgressPct');
    var pctVal = Math.round(n / EP_IDS.length * 100);
    if (bar2) bar2.style.width = pctVal + '%';
    if (txt) txt.textContent = 'Пройдено ' + n + ' из ' + EP_IDS.length + ' эпизодов';
    if (pc) pc.textContent = pctVal + '%';

    document.querySelectorAll('[data-ep-card]').forEach(function (card) {
      var id = card.getAttribute('data-ep-card');
      var p = store.done[id] ? 1 : (store.marks[id] ? store.marks[id].p : 0);
      var isDone = !!store.done[id] || p >= 0.92;
      var b = card.querySelector('.ep-progress__bar');
      var t = card.querySelector('.ep-progress__txt');
      if (b) b.style.width = Math.round(p * 100) + '%';
      if (t) t.textContent = isDone ? 'прочитано' : (p > 0.02 ? Math.round(p * 100) + '%' : 'не начато');
      card.classList.toggle('is-done', isDone);
    });

    var heroContinue = document.getElementById('heroContinue');
    if (heroContinue && store.last && store.last.href) {
      heroContinue.href = store.last.href;
      var label = heroContinue.querySelector('.hc-label');
      if (label && store.last.title) label.textContent = 'Продолжить: ' + store.last.title;
      heroContinue.classList.add('is-show');
    }

    EP_IDS.forEach(function (id) {
      var link = drawerLink(id);
      if (!link) return;
      var p = store.done[id] ? 1 : (store.marks[id] ? store.marks[id].p : 0);
      link.classList.toggle('is-done', !!store.done[id] || p >= 0.92);
    });
  }

  function wireScroll() {
    var ticking = false;
    function update() {
      ticking = false;
      var p = currentFraction();
      if (bar) bar.style.width = (p * 100) + '%';
      if (pct) pct.textContent = Math.round(p * 100) + '%';

      var toTop = document.getElementById('toTop');
      if (toTop) toTop.classList.toggle('is-show', (window.scrollY || 0) > 640);

      if (pageId) {
        var href = location.pathname.split('/').pop() || 'index.html';
        var title = body.getAttribute('data-title') || document.title;
        store.marks[pageId] = { p: p, href: href, title: title, ts: Date.now() };
        store.last = { id: pageId, href: href, title: title, ts: Date.now() };
        saveSoon();
        if (p >= 0.92) {
          var dl = drawerLink(pageId);
          if (dl) dl.classList.add('is-done');
          var card = document.querySelector('[data-ep-card="' + pageId + '"]');
          if (card) card.classList.add('is-done');
        }
      }
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();

    window.addEventListener('beforeunload', save);

    var toTop = document.getElementById('toTop');
    if (toTop) toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  function restorePosition() {
    if (!pageId || location.hash) return;
    var m = store.marks[pageId];
    if (!m || !(m.p > 0.015) || m.p > 0.985) return;
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    function go() {
      var metrics = docMetrics();
      window.scrollTo(0, Math.round(m.p * metrics.max));
    }
    window.addEventListener('load', function () {
      setTimeout(go, 80);
      setTimeout(go, 360);
      setTimeout(go, 800);
    });
  }

  /* ---------------- Mark read button ---------------- */
  function wireMarkRead() {
    var btn = document.getElementById('markReadBtn');
    if (!btn || !pageId) return;
    function sync() {
      var done = !!store.done[pageId];
      btn.classList.toggle('is-done', done);
      btn.setAttribute('aria-pressed', done ? 'true' : 'false');
      btn.innerHTML = done
        ? '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg> Прочитано'
        : '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg> Отметить прочитанным';
    }
    btn.addEventListener('click', function () {
      if (store.done[pageId]) delete store.done[pageId];
      else store.done[pageId] = true;
      save(); sync(); renderGlobalProgress();
    });
    sync();
  }

  /* ---------------- Keyboard pager ---------------- */
  function wireKeys() {
    document.addEventListener('keydown', function (e) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      var tag = (e.target && e.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (e.target && e.target.isContentEditable)) return;
      var prev = document.querySelector('.pager__prev[href]');
      var next = document.querySelector('.pager__next[href]');
      if (e.key === 'ArrowLeft' && prev) window.location.href = prev.getAttribute('href');
      if (e.key === 'ArrowRight' && next) window.location.href = next.getAttribute('href');
    });
  }

  /* ---------------- Reveal on scroll ---------------- */
  function wireReveal() {
    var nodes = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      nodes.forEach(function (n) { n.classList.add('in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    nodes.forEach(function (n) { io.observe(n); });
  }

  /* ---------------- Reading time ---------------- */
  function wireReadingTime() {
    var slot = document.querySelector('[data-reading-time]');
    var prose = document.querySelector('.prose') || document.querySelector('.prose-wide');
    if (!slot || !prose) return;
    var words = (prose.textContent || '').trim().split(/\s+/).filter(Boolean).length;
    var mins = Math.max(1, Math.round(words / 185));
    slot.textContent = '≈ ' + mins + ' мин чтения';
    var w = document.querySelector('[data-words]');
    if (w) w.textContent = words.toLocaleString('ru-RU') + ' слов';
  }

  /* ---------------- Current drawer state ---------------- */
  function markCurrent() {
    if (!pageId) return;
    var link = drawerLink(pageId);
    if (!link) {
      var file = (location.pathname.split('/').pop() || '');
      link = document.querySelector('#drawerNav .d-link[href="' + file + '"]');
    }
    if (link) { link.classList.add('is-current'); link.setAttribute('aria-current', 'page'); }
  }

  /* ---------------- Boot ---------------- */
  applySettings();
  wireSettings();
  wireDrawer();
  wireBookmark();
  wireMarkRead();
  wireScroll();
  restorePosition();
  wireKeys();
  wireReveal();
  wireReadingTime();
  markCurrent();
  renderBookmarks();
  renderGlobalProgress();
})();
