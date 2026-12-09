/* Клуб Дюма — страница главы: прогресс, закладка, клавиши, свайпы */
(function (w) {
  'use strict';
  var KD = w.KD, doc = document;
  var r = KD.reader = {};
  var bound = false, state = null, lastY = 0, ticking = false, touch = null;

  function persist(s) {
    if (!s) return;
    var before = KD.progress.get(s.id);
    var read = KD.progress.set(s.id, s.pct);
    if (read && !(before && before.read)) KD.ui.refresh();
  }

  /* Запись с задержкой: сохраняем то состояние страницы, которое её запросило */
  var save = KD.debounce(persist, 250);

  function measure() {
    state.max = Math.max(0, doc.documentElement.scrollHeight - w.innerHeight);
  }

  function update() {
    if (!state) return;
    var y = w.scrollY || w.pageYOffset || 0;
    state.y = y;
    state.pct = state.max > 0 ? KD.clamp(y / state.max, 0, 1) : 1;
    var bar = KD.$('#progress i');
    if (bar) bar.style.width = (state.pct * 100).toFixed(1) + '%';
    var top = KD.$('#topbar');
    if (top) {
      if (y > lastY + 8 && y > 140) top.classList.add('is-hidden');
      else if (y < lastY - 8 || y < 60) top.classList.remove('is-hidden');
    }
    lastY = y;
    var where = KD.$('[data-topbar-title]');
    if (where) where.classList.toggle('is-on', y > 260);
    save(state);
  }

  function onScroll() {
    if (ticking) return;
    ticking = true;
    w.requestAnimationFrame(function () { ticking = false; update(); });
  }

  function restore() {
    var st = KD.progress.get(state.id);
    if (!st || !(st.pct > 0.03)) return;
    var go = function () {
      if (!state) return;
      measure();
      var top = st.pct >= 0.98 ? state.max : st.pct * state.max;
      w.scrollTo(0, Math.round(top));
      lastY = w.scrollY || 0;
    };
    w.requestAnimationFrame(function () {
      go();
      if (doc.fonts && doc.fonts.ready && doc.fonts.ready.then) doc.fonts.ready.then(function () { setTimeout(go, 40); });
    });
  }

  function syncBookmark() {
    var bb = KD.$('[data-action="bookmark"]');
    if (!bb || !state) return;
    var on = KD.bookmarks.has(state.id);
    var label = on ? 'Убрать закладку' : 'Добавить закладку';
    bb.setAttribute('aria-pressed', on ? 'true' : 'false');
    bb.setAttribute('aria-label', label);
    bb.setAttribute('title', label);
  }

  function nav(dir) {
    var a = KD.$('.ch-nav__item--' + dir);
    if (a && a.getAttribute('href')) KD.navigate(a.getAttribute('href'));
  }

  function onKey(e) {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    var t = e.target;
    if (t && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable)) return;
    if (e.key === 'Escape') { KD.ui.closeAll(); return; }
    if (KD.ui.isOpen() || !state) return;
    var sel = w.getSelection ? String(w.getSelection()) : '';
    if (sel) return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); nav('prev'); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); nav('next'); }
    else if (e.key === 't' || e.key === 'T' || e.key === 'е' || e.key === 'Е') { e.preventDefault(); KD.ui.open('toc'); }
  }

  function onTouchStart(e) {
    touch = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY, t: Date.now() } : null;
  }

  function onTouchEnd(e) {
    if (!touch || !state || KD.ui.isOpen()) { touch = null; return; }
    var t = e.changedTouches && e.changedTouches[0];
    if (!t) return;
    var dx = t.clientX - touch.x, dy = t.clientY - touch.y, dt = Date.now() - touch.t;
    touch = null;
    if (dt > 600 || Math.abs(dy) > 60 || Math.abs(dx) < 90) return;
    if (dx > 0) nav('prev'); else nav('next');
  }

  function bind() {
    w.addEventListener('scroll', onScroll, { passive: true });
    w.addEventListener('resize', function () { if (state) { measure(); update(); } });
    w.addEventListener('pagehide', function () { r.flush(); });
    doc.addEventListener('keydown', onKey);
    doc.addEventListener('touchstart', onTouchStart, { passive: true });
    doc.addEventListener('touchend', onTouchEnd, { passive: true });
    try { if ('scrollRestoration' in w.history) w.history.scrollRestoration = 'manual'; } catch (e) {}
  }

  r.toggleBookmark = function () {
    if (!state) return;
    KD.bookmarks.toggle(state.id, state.pct);
    syncBookmark();
  };

  /* Записать прогресс текущей страницы, не дожидаясь таймера */
  r.flush = function () {
    if (!state) return;
    var s = state;
    state = null;
    persist(s);
  };

  function resetChrome() {
    var bar = KD.$('#progress i');
    if (bar) bar.style.width = '0%';
    var top = KD.$('#topbar');
    if (top) top.classList.remove('is-hidden');
    var where = KD.$('[data-topbar-title]');
    if (where) { where.classList.remove('is-on'); where.textContent = ''; }
    var bb = KD.$('[data-action="bookmark"]');
    if (bb) bb.hidden = true;
  }

  r.init = function () {
    r.flush();
    if (doc.body.getAttribute('data-page') !== 'reader') { resetChrome(); return; }
    var id = doc.body.getAttribute('data-id');
    state = { id: id, y: 0, pct: 0, max: 0 };
    KD.store.set('last', id);

    var rt = KD.$('[data-reading-time]'), text = KD.$('.ch-body');
    if (rt && text) {
      var words = (text.textContent.trim().match(/\S+/g) || []).length;
      rt.textContent = '≈ ' + Math.max(1, Math.round(words / 190)) + ' мин';
    }
    var bb = KD.$('[data-action="bookmark"]');
    if (bb) { bb.hidden = false; syncBookmark(); }
    var where = KD.$('[data-topbar-title]'), title = KD.$('.ch-title');
    if (where && title) where.textContent = title.textContent;

    lastY = w.scrollY || 0;
    var top = KD.$('#topbar');
    if (top) top.classList.remove('is-hidden');
    measure();
    update();
    if (!r.skipRestore) restore();
    r.skipRestore = false;
    if (!bound) { bound = true; bind(); }
  };
})(window);
