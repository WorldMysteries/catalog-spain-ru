/* Клуб Дюма — сценарии издания (собрано из src/js/ с помощью tools/build.mjs) */
/* Клуб Дюма — общие утилиты, хранилище, прогресс и закладки */
(function (w) {
  'use strict';
  var KD = w.KD = w.KD || {};
  KD.PREFIX = 'kd:';

  /* Хранилище в браузере (localStorage с запасным вариантом «в памяти») */
  var memory = {};
  KD.store = {
    get: function (key, def) {
      try {
        var v = w.localStorage.getItem(KD.PREFIX + key);
        return v === null ? def : JSON.parse(v);
      } catch (e) {
        return Object.prototype.hasOwnProperty.call(memory, key) ? memory[key] : def;
      }
    },
    set: function (key, val) {
      memory[key] = val;
      try { w.localStorage.setItem(KD.PREFIX + key, JSON.stringify(val)); return true; } catch (e) { return false; }
    },
    del: function (key) {
      delete memory[key];
      try { w.localStorage.removeItem(KD.PREFIX + key); } catch (e) {}
    }
  };

  /* Переход на другую страницу (запасной режим может подменить этот вызов) */
  KD.navigate = function (href) { w.location.href = href; };

  KD.$ = function (sel, root) { return (root || document).querySelector(sel); };
  KD.$$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  KD.esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  KD.clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  KD.debounce = function (fn, ms) {
    var t;
    return function () {
      var args = arguments, ctx = this;
      clearTimeout(t);
      t = setTimeout(function () { fn.apply(ctx, args); }, ms);
    };
  };

  KD.book = {
    pages: [],
    page: function (id) {
      for (var i = 0; i < this.pages.length; i++) if (this.pages[i].id === id) return this.pages[i];
      return null;
    }
  };

  /* Прогресс чтения: { id: { pct: 0..1, read: bool, ts } } */
  KD.progress = {
    all: function () {
      var p = KD.store.get('progress', {});
      return p && typeof p === 'object' && !Array.isArray(p) ? p : {};
    },
    get: function (id) { return this.all()[id] || null; },
    set: function (id, pct) {
      var p = this.all(), cur = p[id] || { pct: 0, read: false };
      cur.pct = Math.round(pct * 1000) / 1000;
      cur.ts = Date.now();
      if (cur.pct >= 0.92) cur.read = true;
      p[id] = cur;
      KD.store.set('progress', p);
      return cur.read;
    },
    reset: function () { KD.store.del('progress'); KD.store.del('last'); }
  };

  /* Закладки: [{ id, pct, ts }] */
  KD.bookmarks = {
    all: function () {
      var b = KD.store.get('bookmarks', []);
      return Array.isArray(b) ? b : [];
    },
    has: function (id) {
      return this.all().some(function (b) { return b.id === id; });
    },
    toggle: function (id, pct) {
      var before = this.all();
      var list = before.filter(function (b) { return b.id !== id; });
      if (list.length === before.length) list.unshift({ id: id, pct: Math.round(pct * 1000) / 1000, ts: Date.now() });
      KD.store.set('bookmarks', list);
      return this.has(id);
    },
    remove: function (id) {
      KD.store.set('bookmarks', this.all().filter(function (b) { return b.id !== id; }));
    },
    clear: function () { KD.store.del('bookmarks'); }
  };
})(window);

/* Клуб Дюма — структура издания: пролог, шестнадцать глав, послесловие */
(function (w) {
  'use strict';
  var KD = w.KD;
  KD.book.title = 'Клуб Дюма';
  KD.book.author = 'Артуро Перес-Реверте';
  KD.book.sections = [
    { href: 'index.html', title: 'Книга' },
    { href: 'personazhi.html', title: 'Персонажи' },
    { href: 'o-knige.html', title: 'О романе' },
    { href: 'avtor.html', title: 'Об авторе' },
    { href: 'zakladki.html', title: 'Закладки' }
  ];
  KD.book.pages = [
    { id: 'prolog', href: 'prolog.html', num: 'Пролог', title: 'Пролог', es: 'Prólogo' },
    { id: 'glava-01', href: 'glava-01.html', num: 'I', title: '«Анжуйское вино»', es: 'El vino de Anjou' },
    { id: 'glava-02', href: 'glava-02.html', num: 'II', title: '«Рука покойника»', es: 'La mano del muerto' },
    { id: 'glava-03', href: 'glava-03.html', num: 'III', title: '«Люди в сутанах и люди со шпагами»', es: 'Gente de toga y gente de espada' },
    { id: 'glava-04', href: 'glava-04.html', num: 'IV', title: '«Человек со шрамом»', es: 'El hombre de la cicatriz' },
    { id: 'glava-05', href: 'glava-05.html', num: 'V', title: 'Remember', es: 'Remember' },
    { id: 'glava-06', href: 'glava-06.html', num: 'VI', title: '«Об апокрифах и инфильтратах»', es: 'Sobre apócrifos e infiltrados' },
    { id: 'glava-07', href: 'glava-07.html', num: 'VII', title: '«Номер Один и номер Два»', es: 'El número Uno y el número Dos' },
    { id: 'glava-08', href: 'glava-08.html', num: 'VIII', title: 'Postuma necat', es: 'Postuma necat' },
    { id: 'glava-09', href: 'glava-09.html', num: 'IX', title: '«Букинист с улицы Бонапарта»', es: 'El librero de la Rue Bonaparte' },
    { id: 'glava-10', href: 'glava-10.html', num: 'X', title: '«Номер Три»', es: 'El número Tres' },
    { id: 'glava-11', href: 'glava-11.html', num: 'XI', title: '«Набережные Сены»', es: 'Los muelles del Sena' },
    { id: 'glava-12', href: 'glava-12.html', num: 'XII', title: '«Бекингэм и миледи»', es: 'Buckingham y Milady' },
    { id: 'glava-13', href: 'glava-13.html', num: 'XIII', title: '«Интрига завязывается»', es: 'Se complica la trama' },
    { id: 'glava-14', href: 'glava-14.html', num: 'XIV', title: '«Подвалы Менга»', es: 'Los sótanos de Meung' },
    { id: 'glava-15', href: 'glava-15.html', num: 'XV', title: '«Корсо и Ришелье»', es: 'Corso y Richelieu' },
    { id: 'glava-16', href: 'glava-16.html', num: 'XVI', title: '«Возвращение к готическому роману»', es: 'Un recurso de novela gótica' },
    { id: 'epilogo', href: 'epilogo.html', num: 'Послесловие', title: 'Судьба романа', es: 'Epílogo' }
  ];
})(window);

/* Клуб Дюма — настройки оформления (тема, шрифт, размер, строка, ширина) */
(function (w) {
  'use strict';
  var KD = w.KD;
  var DEFAULTS = { theme: 'paper', font: 'serif', size: 'm', leading: 'normal', width: 'normal', align: 'left' };
  var VALID = {
    theme: ['paper', 'sepia', 'night'],
    font: ['serif', 'georgia', 'sans'],
    size: ['xs', 's', 'm', 'l', 'xl'],
    leading: ['tight', 'normal', 'loose'],
    width: ['narrow', 'normal', 'wide'],
    align: ['left', 'justify']
  };
  var THEME_COLORS = { paper: '#f4efe6', sepia: '#ecdfc3', night: '#15130f' };

  function sanitize(p) {
    var out = {};
    for (var k in DEFAULTS) out[k] = p && VALID[k].indexOf(p[k]) > -1 ? p[k] : DEFAULTS[k];
    return out;
  }

  KD.prefs = {
    defaults: DEFAULTS,
    valid: VALID,
    get: function () { return sanitize(KD.store.get('prefs', {})); },
    set: function (key, val) {
      if (!VALID[key] || VALID[key].indexOf(val) < 0) return;
      var p = this.get();
      p[key] = val;
      KD.store.set('prefs', p);
      this.apply();
    },
    reset: function () { KD.store.set('prefs', DEFAULTS); this.apply(); },
    apply: function () {
      var p = this.get(), d = document.documentElement;
      for (var k in p) d.setAttribute('data-' + k, p[k]);
      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', THEME_COLORS[p.theme]);
    }
  };
})(window);

/* Клуб Дюма — панели: оглавление и настройки оформления */
(function (w) {
  'use strict';
  var KD = w.KD, doc = document;
  var ui = KD.ui = {};
  var bound = false, lastFocus = null;

  var SETTINGS = [
    { key: 'theme', label: 'Тема', options: [['paper', 'Бумага'], ['sepia', 'Сепия'], ['night', 'Ночь']] },
    { key: 'font', label: 'Шрифт', options: [['serif', 'Антиква'], ['georgia', 'Georgia'], ['sans', 'Гротеск']] },
    { key: 'size', label: 'Размер шрифта', cls: 'seg--size', options: [['xs', 'А', 'Очень мелкий'], ['s', 'А', 'Мелкий'], ['m', 'А', 'Обычный'], ['l', 'А', 'Крупный'], ['xl', 'А', 'Очень крупный']] },
    { key: 'leading', label: 'Межстрочный интервал', options: [['tight', 'Плотный'], ['normal', 'Обычный'], ['loose', 'Свободный']] },
    { key: 'width', label: 'Ширина колонки', options: [['narrow', 'Узкая'], ['normal', 'Обычная'], ['wide', 'Широкая']] },
    { key: 'align', label: 'Выравнивание', options: [['left', 'Влево'], ['justify', 'По ширине']] }
  ];

  function renderSettings() {
    var box = KD.$('[data-settings]');
    if (!box) return;
    var p = KD.prefs.get();
    var html = SETTINGS.map(function (g) {
      return '<div class="opt"><span class="opt__label">' + g.label + '</span><div class="seg ' + (g.cls || '') + '" role="group" aria-label="' + g.label + '">' +
        g.options.map(function (o) {
          var extra = o[2] ? ' aria-label="' + o[2] + '" title="' + o[2] + '"' : '';
          return '<button type="button" data-pref="' + g.key + '" data-val="' + o[0] + '" aria-pressed="' + (p[g.key] === o[0] ? 'true' : 'false') + '"' + extra + '>' + o[1] + '</button>';
        }).join('') + '</div></div>';
    }).join('');
    html += '<button class="btn btn--ghost btn--small" type="button" data-pref-reset>Сбросить настройки</button>' +
      '<p class="panel__hint">Оформление сохраняется в браузере и применяется на всех страницах издания.</p>';
    box.innerHTML = html;
  }

  function renderToc() {
    var box = KD.$('[data-toc]');
    if (!box) return;
    var prog = KD.progress.all(), cur = doc.body.getAttribute('data-id');
    var pages = KD.book.pages, read = 0, started = 0;
    var items = pages.map(function (p) {
      var st = prog[p.id], isRead = !!(st && st.read), pct = st ? Math.round(st.pct * 100) : 0;
      if (isRead) read++; else if (st) started++;
      var cls = (isRead ? 'is-read ' : '') + (st && !isRead ? 'is-started ' : '') + (p.id === cur ? 'is-current' : '');
      var state = isRead ? 'прочитано' : (st ? pct + '%' : '');
      return '<li class="' + cls + '"><a href="' + p.href + '"' + (p.id === cur ? ' aria-current="page"' : '') + '>' +
        '<span class="toc__num">' + KD.esc(p.num) + '</span><span class="toc__title">' + KD.esc(p.title) + '</span><span class="toc__state">' + state + '</span></a></li>';
    }).join('');
    var total = pages.length, done = read + started;
    var label = read ? 'Прочитано ' + read + ' из ' + total : (started ? 'Начато ' + done + ' из ' + total : total + ' страниц чтения');
    var sections = KD.book.sections.map(function (s) {
      return '<a href="' + s.href + '">' + s.title + '</a>';
    }).join('');
    box.innerHTML = '<div class="readbar"><div class="bar"><i style="width:' + Math.round(done / total * 100) + '%"></i></div><span>' + label + '</span></div>' +
      '<ol class="toc">' + items + '</ol><nav class="drawer__sections" aria-label="Разделы">' + sections + '</nav>';
  }

  function panel(which) { return KD.$(which === 'toc' ? '#toc-drawer' : '#settings-panel'); }

  function open(which) {
    var el = panel(which);
    if (!el) return;
    closeAll(true);
    el.hidden = false;
    var scrim = KD.$('.scrim');
    if (scrim) scrim.hidden = false;
    var btn = KD.$('[data-action="' + which + '"]');
    if (btn) btn.setAttribute('aria-expanded', 'true');
    lastFocus = doc.activeElement;
    doc.documentElement.classList.add('is-locked');
    var closeBtn = KD.$('[data-close]', el);
    if (closeBtn) closeBtn.focus();
  }

  function closeAll(silent) {
    ['toc', 'settings'].forEach(function (which) {
      var el = panel(which);
      if (el) el.hidden = true;
      var btn = KD.$('[data-action="' + which + '"]');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    });
    var scrim = KD.$('.scrim');
    if (scrim) scrim.hidden = true;
    doc.documentElement.classList.remove('is-locked');
    if (!silent && lastFocus && lastFocus.focus) { try { lastFocus.focus(); } catch (e) {} }
    lastFocus = null;
  }

  function toggle(which) {
    var btn = KD.$('[data-action="' + which + '"]');
    if (btn && btn.getAttribute('aria-expanded') === 'true') closeAll(); else open(which);
  }

  function onClick(e) {
    var t = e.target && e.target.closest ? e.target : null;
    if (!t) return;
    var act = t.closest('[data-action]');
    if (act) {
      var name = act.getAttribute('data-action');
      if (name === 'toc' || name === 'settings') { e.preventDefault(); toggle(name); }
      else if (name === 'bookmark') { e.preventDefault(); if (KD.reader) KD.reader.toggleBookmark(); }
      return;
    }
    if (t.closest('[data-close]')) { e.preventDefault(); closeAll(); return; }
    var pref = t.closest('[data-pref]');
    if (pref) { KD.prefs.set(pref.getAttribute('data-pref'), pref.getAttribute('data-val')); renderSettings(); return; }
    if (t.closest('[data-pref-reset]')) { KD.prefs.reset(); renderSettings(); }
  }

  function onKey(e) {
    if (e.key !== 'Escape') return;
    if (ui.isOpen()) { e.preventDefault(); closeAll(); }
  }

  ui.open = open;
  ui.closeAll = closeAll;
  ui.toggle = toggle;
  ui.isOpen = function () {
    var a = panel('toc'), b = panel('settings');
    return !!((a && !a.hidden) || (b && !b.hidden));
  };
  ui.refresh = function () {
    renderToc();
    if (KD.home) KD.home.refresh();
  };
  ui.init = function () {
    renderSettings();
    renderToc();
    if (bound) return;
    bound = true;
    doc.addEventListener('click', onClick);
    doc.addEventListener('keydown', onKey);
  };
})(window);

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

/* Клуб Дюма — главная страница: продолжить чтение, отметки в оглавлении */
(function (w) {
  'use strict';
  var KD = w.KD;

  function plural(n, one, few, many) {
    var m = Math.abs(n) % 100, n1 = m % 10;
    if (m > 10 && m < 20) return many;
    if (n1 > 1 && n1 < 5) return few;
    if (n1 === 1) return one;
    return many;
  }

  KD.home = {
    init: function () {
      if (document.body.getAttribute('data-page') !== 'home') return;
      var cta = KD.$('[data-cta-start]');
      if (cta) {
        var prog = KD.progress.all(), pages = KD.book.pages, i;
        var last = KD.store.get('last', null), lp = last && KD.book.page(last);
        var target = lp && prog[lp.id] && !prog[lp.id].read ? lp : null;
        for (i = 0; i < pages.length && !target; i++) {
          if (!prog[pages[i].id] || !prog[pages[i].id].read) target = pages[i];
        }
        var any = false;
        for (i = 0; i < pages.length; i++) if (prog[pages[i].id]) any = true;
        var label = KD.$('[data-cta-label]', cta), sub = KD.$('[data-cta-sub]', cta);
        if (target) {
          cta.href = target.href;
          if (label) label.textContent = any ? 'Продолжить чтение' : 'Начать чтение';
          if (sub) sub.textContent = (target.num === 'Пролог' || target.num === 'Послесловие' ? '' : 'Глава ' + target.num + ' · ') + target.title;
        } else {
          cta.href = pages[0].href;
          if (label) label.textContent = 'Читать заново';
          if (sub) sub.textContent = 'Пролог · ' + pages.length + ' страниц';
        }
      }
      this.refresh();
    },

    refresh: function () {
      if (document.body.getAttribute('data-page') !== 'home') return;
      var prog = KD.progress.all(), total = KD.book.pages.length, opened = 0, read = 0;
      KD.$$('[data-toc-item]').forEach(function (li) {
        var id = li.getAttribute('data-toc-item'), st = prog[id];
        var stateEl = KD.$('[data-toc-state]', li);
        li.classList.toggle('is-read', !!(st && st.read));
        li.classList.toggle('is-started', !!(st && !st.read));
        if (st) { opened++; if (st.read) read++; }
        if (!stateEl) return;
        if (st && st.read) stateEl.textContent = '✓ прочитано';
        else if (st) stateEl.innerHTML = '<span class="bar"><i style="width:' + Math.round(st.pct * 100) + '%"></i></span>прочитано ' + Math.round(st.pct * 100) + '%';
        else stateEl.textContent = '';
      });
      var bar = KD.$('[data-readbar]');
      if (!bar) return;
      var label;
      if (read) label = 'Прочитано ' + read + ' из ' + total;
      else if (opened) label = 'Начато ' + opened + ' из ' + total;
      else label = total + ' ' + plural(total, 'страница', 'страницы', 'страниц') + ' чтения';
      bar.innerHTML = '<div class="bar"><i style="width:' + Math.round(opened / total * 100) + '%"></i></div><span>' + label + '</span>';
    }
  };
})(window);

/* Клуб Дюма — страница «Закладки»: список закладок и общий прогресс */
(function (w) {
  'use strict';
  var KD = w.KD;

  function fmtDate(ts) {
    try {
      return new Date(ts).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });
    } catch (e) {
      return new Date(ts).toDateString();
    }
  }

  KD.bookmarksPage = {
    init: function () {
      if (document.body.getAttribute('data-page') !== 'bookmarks') return;
      this.render();
    },

    render: function () {
      var box = KD.$('[data-bookmarks]');
      if (!box) return;
      var list = KD.bookmarks.all();
      if (!list.length) {
        box.innerHTML = '<div class="empty"><p><b>Закладок пока нет.</b></p>' +
          '<p>Откройте любую главу и нажмите значок закладки в верхней панели — она сохранится вместе с местом, где вы остановились.</p></div>';
      } else {
        box.innerHTML = '<ul class="bm-list">' + list.map(function (b) {
          var p = KD.book.page(b.id);
          if (!p) return '';
          var name = (p.num === 'Пролог' || p.num === 'Послесловие' ? '' : 'Глава ' + p.num + '. ') + p.title;
          return '<li class="bm"><a href="' + p.href + '">' + KD.esc(name) + '</a>' +
            '<span class="bm__meta">' + Math.round(b.pct * 100) + '% страницы · ' + KD.esc(fmtDate(b.ts)) + '</span>' +
            '<button class="bm__del" type="button" data-bm-del="' + b.id + '">Удалить</button></li>';
        }).join('') + '</ul>';
      }

      var prog = KD.progress.all(), pages = KD.book.pages, read = 0, opened = 0;
      pages.forEach(function (p) {
        var st = prog[p.id];
        if (st) { opened++; if (st.read) read++; }
      });
      var stats = KD.$('[data-stats]');
      if (stats) {
        stats.innerHTML = '<div><b>' + read + '</b><span>прочитано страниц</span></div>' +
          '<div><b>' + opened + '</b><span>открыто</span></div>' +
          '<div><b>' + list.length + '</b><span>закладок</span></div>' +
          '<div><b>' + pages.length + '</b><span>всего страниц</span></div>';
      }
      var reset = KD.$('[data-progress-reset]');
      if (reset) reset.hidden = !(opened || list.length);
    }
  };
})(window);

/* Клуб Дюма — запуск */
(function (w) {
  'use strict';
  var KD = w.KD, doc = document;

  KD.boot = {
    run: function () {
      KD.ui.closeAll(true);
      KD.prefs.apply();
      KD.ui.init();
      var page = doc.body.getAttribute('data-page');
      if (page === 'reader') KD.reader.init();
      else if (page === 'home') KD.home.init();
      else if (page === 'bookmarks') KD.bookmarksPage.init();
      KD.ui.refresh();
    }
  };

  doc.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target : null;
    if (!t) return;
    var del = t.closest('[data-bm-del]');
    if (del) {
      KD.bookmarks.remove(del.getAttribute('data-bm-del'));
      KD.bookmarksPage.render();
      return;
    }
    if (t.closest('[data-progress-reset]')) {
      if (w.confirm('Очистить весь прогресс чтения и все закладки?')) {
        KD.progress.reset();
        KD.bookmarks.clear();
        KD.bookmarksPage.render();
      }
    }
  });

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', function () { KD.boot.run(); });
  else KD.boot.run();
})(window);
