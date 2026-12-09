/* ==========================================================================
   Чистый JS-движок чтения: темы, шрифт, прогресс, закладки, сноски, словарь
   ========================================================================== */
(function () {
  'use strict';

  var STORAGE_KEYS = {
    theme: 'lorca_llanto_theme',
    font: 'lorca_llanto_font',
    bookmarks: 'lorca_llanto_bookmarks',
    visited: 'lorca_llanto_visited',
    lastPage: 'lorca_llanto_last',
    langMode: 'lorca_llanto_langmode',
    refrain: 'lorca_llanto_refrain'
  };

  var THEMES = [
    { id: 'paper', label: 'Бумага' },
    { id: 'sepia', label: 'Сепия' },
    { id: 'night', label: 'Ночь' }
  ];

  var FONT_SIZES = [16, 17, 18, 20, 22];

  var BOOK_PAGES = [
    { id: 'index', href: 'index.html', title: 'Обложка и оглавление', short: 'Оглавление', group: 'cover' },
    { id: 'cogida', href: 'cogida.html', title: 'I. Смертельная рана и смерть', short: 'Часть I · Рана и смерть', group: 'elegy' },
    { id: 'sangre', href: 'sangre.html', title: 'II. Пролитая кровь', short: 'Часть II · Пролитая кровь', group: 'elegy' },
    { id: 'cuerpo', href: 'cuerpo.html', title: 'III. Тело на каменном ложе', short: 'Часть III · Тело на камне', group: 'elegy' },
    { id: 'alma', href: 'alma.html', title: 'IV. Отлетевшая душа', short: 'Часть IV · Отлетевшая душа', group: 'elegy' },
    { id: 'bilingva', href: 'bilingva.html', title: 'Параллельный текст (ES / RU)', short: 'Билингва', group: 'study' },
    { id: 'kommentarii', href: 'kommentarii.html', title: 'Поэтика, ритм и символика', short: 'Комментарий и символика', group: 'study' },
    { id: 'ignacio', href: 'ignacio.html', title: 'Игнасио Санчес Мехиас', short: 'Игнасио Санчес Мехиас', group: 'context' },
    { id: 'lorka', href: 'lorka.html', title: 'Лорка и рождение «Плача»', short: 'Лорка и рождение элегии', group: 'context' },
    { id: 'slovar', href: 'slovar.html', title: 'Словарь имён, мест и образов', short: 'Словарь', group: 'context' },
    { id: 'khronologiya', href: 'khronologiya.html', title: 'Хронология: 1891–1936', short: 'Хронология', group: 'context' },
    { id: 'o-poeme', href: 'o-poeme.html', title: 'О поэме и об издании', short: 'О поэме', group: 'context' }
  ];

  var toastTimer = null;
  var globalListenersBound = false;

  /* ---------- Safe Storage Helpers ---------- */
  function readStore(key, fallback) {
    try {
      var raw = window.localStorage.getItem(key);
      return raw === null ? fallback : raw;
    } catch (e) {
      return fallback;
    }
  }

  function writeStore(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (e) {
      /* ignore quota or private mode */
    }
  }

  function readJson(key, fallback) {
    var raw = readStore(key, null);
    if (!raw) return fallback;
    try {
      return JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  }

  function writeJson(key, obj) {
    try {
      writeStore(key, JSON.stringify(obj));
    } catch (e) {
      /* ignore */
    }
  }

  /* ---------- Page Helpers ---------- */
  function getCurrentPageId() {
    return document.body.getAttribute('data-page') || 'index';
  }

  function findPageById(id) {
    for (var i = 0; i < BOOK_PAGES.length; i++) {
      if (BOOK_PAGES[i].id === id) return BOOK_PAGES[i];
    }
    return BOOK_PAGES[0];
  }

  function navigateTo(href) {
    if (typeof window.__lorcaNavigate === 'function') {
      window.__lorcaNavigate(href);
    } else {
      window.location.href = href;
    }
  }

  /* ---------- Toast ---------- */
  function showToast(msg) {
    var el = document.getElementById('reader-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'reader-toast';
      el.className = 'reader-toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove('is-visible');
    }, 2200);
  }

  /* ---------- Theme ---------- */
  function getThemeIcon(themeId) {
    if (themeId === 'night') {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>';
    }
    if (themeId === 'sepia') {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v18H6.5A2.5 2.5 0 0 1 4 18.5v-13Z"/><path d="M8 7h8M8 11h8M8 15h5"/></svg>';
    }
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>';
  }

  function applyTheme(themeId, announce) {
    var valid = 'paper';
    var label = 'Бумага';
    for (var i = 0; i < THEMES.length; i++) {
      if (THEMES[i].id === themeId) {
        valid = THEMES[i].id;
        label = THEMES[i].label;
        break;
      }
    }
    document.documentElement.setAttribute('data-theme', valid);
    writeStore(STORAGE_KEYS.theme, valid);

    var btn = document.getElementById('btn-theme');
    if (btn) {
      btn.innerHTML = getThemeIcon(valid) + '<span class="ctrl-btn-label">' + label + '</span>';
      btn.setAttribute('title', 'Тема оформления: ' + label + ' (клавиша T)');
    }
    if (announce) showToast('Тема: ' + label);
  }

  function cycleTheme() {
    var current = document.documentElement.getAttribute('data-theme') || 'paper';
    var idx = 0;
    for (var i = 0; i < THEMES.length; i++) {
      if (THEMES[i].id === current) {
        idx = (i + 1) % THEMES.length;
        break;
      }
    }
    applyTheme(THEMES[idx].id, true);
  }

  /* ---------- Font Size ---------- */
  function applyFontSize(size, announce) {
    var clamped = size;
    if (FONT_SIZES.indexOf(clamped) === -1) clamped = 18;
    document.documentElement.style.setProperty('--font-size-base', clamped + 'px');
    writeStore(STORAGE_KEYS.font, String(clamped));
    if (announce) showToast('Размер шрифта: ' + clamped + ' пт');
  }

  function stepFontSize(delta) {
    var current = parseInt(readStore(STORAGE_KEYS.font, '18'), 10);
    var idx = FONT_SIZES.indexOf(current);
    if (idx === -1) idx = 2;
    var nextIdx = Math.max(0, Math.min(FONT_SIZES.length - 1, idx + delta));
    if (nextIdx !== idx) {
      applyFontSize(FONT_SIZES[nextIdx], true);
    }
  }

  /* ---------- Reading Progress ---------- */
  function updateReadingProgress() {
    var fill = document.getElementById('progress-fill');
    if (!fill) return;
    var scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
    var docHeight = document.documentElement.scrollHeight - window.innerHeight;
    var pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    fill.style.width = pct.toFixed(1) + '%';
  }

  /* ---------- Visited & Bookmarks ---------- */
  function markCurrentVisited() {
    var pageId = getCurrentPageId();
    if (pageId === 'index') return;
    var visited = readJson(STORAGE_KEYS.visited, []);
    if (visited.indexOf(pageId) === -1) {
      visited.push(pageId);
      writeJson(STORAGE_KEYS.visited, visited);
    }
    writeStore(STORAGE_KEYS.lastPage, pageId);
  }

  function getBookmarks() {
    return readJson(STORAGE_KEYS.bookmarks, []);
  }

  function isBookmarked(pageId) {
    return getBookmarks().indexOf(pageId) !== -1;
  }

  function updateBookmarkBtn() {
    var btn = document.getElementById('btn-bookmark');
    if (!btn) return;
    var pageId = getCurrentPageId();
    var saved = isBookmarked(pageId);
    btn.classList.toggle('is-active', saved);
    btn.setAttribute('aria-pressed', saved ? 'true' : 'false');
    btn.setAttribute('title', saved ? 'Удалить страницу из закладок' : 'Сохранить страницу в закладки');
    var icon = saved
      ? '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1Z"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1Z"/></svg>';
    btn.innerHTML = icon + '<span class="ctrl-btn-label">' + (saved ? 'В закладках' : 'Закладка') + '</span>';
  }

  function toggleBookmark() {
    var pageId = getCurrentPageId();
    var list = getBookmarks();
    var idx = list.indexOf(pageId);
    if (idx === -1) {
      list.push(pageId);
      writeJson(STORAGE_KEYS.bookmarks, list);
      showToast('Страница добавлена в закладки');
    } else {
      list.splice(idx, 1);
      writeJson(STORAGE_KEYS.bookmarks, list);
      showToast('Страница удалена из закладок');
    }
    updateBookmarkBtn();
    renderDrawerContent();
    hydrateCoverStatus();
  }

  /* ---------- Cover Status & Read Checkmarks ---------- */
  function hydrateCoverStatus() {
    var visited = readJson(STORAGE_KEYS.visited, []);
    var cards = document.querySelectorAll('.toc-card[data-page-id]');
    for (var i = 0; i < cards.length; i++) {
      var id = cards[i].getAttribute('data-page-id');
      cards[i].classList.toggle('is-visited', visited.indexOf(id) !== -1);
    }

    var strip = document.getElementById('reader-status-strip');
    if (!strip) return;

    var lastId = readStore(STORAGE_KEYS.lastPage, '');
    var bookmarks = getBookmarks();
    var partsHtml = '';

    if (lastId && lastId !== 'index') {
      var lastPage = findPageById(lastId);
      partsHtml +=
        '<div class="status-block">' +
        '<span class="status-label">Продолжить чтение</span>' +
        '<a class="bookmark-pill" href="' + lastPage.href + '">' + lastPage.title + ' →</a>' +
        '</div>';
    }

    if (bookmarks.length > 0) {
      var pills = '';
      for (var b = 0; b < bookmarks.length; b++) {
        var bp = findPageById(bookmarks[b]);
        pills += '<a class="bookmark-pill" href="' + bp.href + '">' + bp.short + '</a>';
      }
      partsHtml +=
        '<div class="status-block">' +
        '<span class="status-label">Закладки (' + bookmarks.length + ')</span>' +
        pills +
        '</div>';
    }

    if (partsHtml) {
      strip.innerHTML = partsHtml;
      strip.classList.add('has-items');
    } else {
      strip.innerHTML = '';
      strip.classList.remove('has-items');
    }
  }

  /* ---------- Slide-Over Drawer ---------- */
  function ensureDrawer() {
    if (document.getElementById('toc-drawer')) return;
    var backdrop = document.createElement('div');
    backdrop.id = 'drawer-backdrop';
    backdrop.className = 'drawer-backdrop';
    backdrop.addEventListener('click', closeDrawer);

    var drawer = document.createElement('aside');
    drawer.id = 'toc-drawer';
    drawer.className = 'toc-drawer';
    drawer.setAttribute('aria-label', 'Оглавление и закладки');
    drawer.setAttribute('aria-hidden', 'true');
    drawer.innerHTML =
      '<div class="drawer-head">' +
      '<h2>Оглавление</h2>' +
      '<button type="button" class="ctrl-btn" id="btn-drawer-close" aria-label="Закрыть оглавление">✕</button>' +
      '</div>' +
      '<div class="drawer-body" id="drawer-body"></div>';

    document.body.appendChild(backdrop);
    document.body.appendChild(drawer);

    var closeBtn = document.getElementById('btn-drawer-close');
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  }

  function renderDrawerContent() {
    var body = document.getElementById('drawer-body');
    if (!body) return;
    var currentId = getCurrentPageId();
    var visited = readJson(STORAGE_KEYS.visited, []);
    var bookmarks = getBookmarks();

    function buildList(group) {
      var items = '';
      for (var i = 0; i < BOOK_PAGES.length; i++) {
        var p = BOOK_PAGES[i];
        if (p.group !== group) continue;
        var currentAttr = p.id === currentId ? ' aria-current="page"' : '';
        var check = visited.indexOf(p.id) !== -1 ? '<span class="drawer-check" title="Прочитано">✓</span>' : '';
        items += '<li><a href="' + p.href + '"' + currentAttr + '><span>' + p.title + '</span>' + check + '</a></li>';
      }
      return '<ul class="drawer-links">' + items + '</ul>';
    }

    var bmHtml = '';
    if (bookmarks.length === 0) {
      bmHtml = '<p class="drawer-bookmarks-empty">Закладок пока нет — нажмите «Закладка» в верхней панели на любой странице.</p>';
    } else {
      var bItems = '';
      for (var b = 0; b < bookmarks.length; b++) {
        var bp = findPageById(bookmarks[b]);
        bItems += '<li><a href="' + bp.href + '"><span>' + bp.title + '</span><span class="drawer-check">★</span></a></li>';
      }
      bmHtml = '<ul class="drawer-links">' + bItems + '</ul>';
    }

    var readCount = visited.length;
    var totalReadable = BOOK_PAGES.length - 1;

    body.innerHTML =
      '<div class="drawer-section-label">Издание · прочитано ' + readCount + ' из ' + totalReadable + '</div>' +
      '<ul class="drawer-links"><li><a href="index.html"' + (currentId === 'index' ? ' aria-current="page"' : '') + '><span>Обложка и оглавление</span></a></li></ul>' +
      '<div class="drawer-section-label">Элегия — четыре части</div>' +
      buildList('elegy') +
      '<div class="drawer-section-label">Чтение и разбор</div>' +
      buildList('study') +
      '<div class="drawer-section-label">Эпоха и контекст</div>' +
      buildList('context') +
      '<div class="drawer-section-label">Мои закладки</div>' +
      bmHtml +
      '<div class="drawer-shortcuts">' +
      '<div><kbd>←</kbd> <kbd>→</kbd> — переход по разделам</div>' +
      '<div><kbd>T</kbd> — смена темы · <kbd>[</kbd> <kbd>]</kbd> — размер шрифта</div>' +
      '<div><kbd>Esc</kbd> — закрыть меню или сноску</div>' +
      '</div>';
  }

  function openDrawer() {
    ensureDrawer();
    renderDrawerContent();
    var backdrop = document.getElementById('drawer-backdrop');
    var drawer = document.getElementById('toc-drawer');
    if (backdrop) backdrop.classList.add('is-open');
    if (drawer) {
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
    }
  }

  function closeDrawer() {
    var backdrop = document.getElementById('drawer-backdrop');
    var drawer = document.getElementById('toc-drawer');
    if (backdrop) backdrop.classList.remove('is-open');
    if (drawer) {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
    }
  }

  /* ---------- Poem Controls (Bilingual, Refrain, Focus, Footnotes) ---------- */
  function applyPoemLangMode(mode) {
    var sheets = document.querySelectorAll('.poem-sheet[data-supports-bilingual="true"]');
    for (var i = 0; i < sheets.length; i++) {
      sheets[i].classList.toggle('is-bilingual', mode === 'bilingual');
      sheets[i].classList.toggle('is-spanish-only', mode === 'es');
    }
    var segs = document.querySelectorAll('[data-lang-mode]');
    for (var j = 0; j < segs.length; j++) {
      var active = segs[j].getAttribute('data-lang-mode') === mode;
      segs[j].classList.toggle('is-active', active);
      segs[j].setAttribute('aria-pressed', active ? 'true' : 'false');
    }
    writeStore(STORAGE_KEYS.langMode, mode);
  }

  function applyRefrainHighlight(enabled) {
    var sheets = document.querySelectorAll('.poem-sheet');
    for (var i = 0; i < sheets.length; i++) {
      sheets[i].classList.toggle('highlight-refrains', enabled);
    }
    var btn = document.getElementById('btn-refrain');
    if (btn) {
      btn.classList.toggle('is-active', enabled);
      btn.setAttribute('aria-pressed', enabled ? 'true' : 'false');
    }
    writeStore(STORAGE_KEYS.refrain, enabled ? '1' : '0');
  }

  function bindPoemControls() {
    var segs = document.querySelectorAll('[data-lang-mode]');
    if (segs.length > 0) {
      var savedMode = readStore(STORAGE_KEYS.langMode, 'ru');
      applyPoemLangMode(savedMode);
      for (var i = 0; i < segs.length; i++) {
        segs[i].addEventListener('click', function () {
          applyPoemLangMode(this.getAttribute('data-lang-mode'));
        });
      }
    }

    var refrainBtn = document.getElementById('btn-refrain');
    if (refrainBtn) {
      var savedRefrain = readStore(STORAGE_KEYS.refrain, '1') === '1';
      applyRefrainHighlight(savedRefrain);
      refrainBtn.addEventListener('click', function () {
        var isNow = !refrainBtn.classList.contains('is-active');
        applyRefrainHighlight(isNow);
      });
    }

    var focusBtn = document.getElementById('btn-focus');
    if (focusBtn) {
      focusBtn.addEventListener('click', function () {
        var active = document.body.classList.toggle('focus-mode');
        focusBtn.classList.toggle('is-active', active);
        focusBtn.setAttribute('aria-pressed', active ? 'true' : 'false');
        showToast(active ? 'Режим тишины включён' : 'Обычный режим');
      });
    }
  }

  function closeAllInlineFootnotes() {
    var boxes = document.querySelectorAll('.fn-inline-box');
    for (var i = 0; i < boxes.length; i++) {
      boxes[i].parentNode.removeChild(boxes[i]);
    }
    var refs = document.querySelectorAll('.fn-ref.is-open');
    for (var j = 0; j < refs.length; j++) {
      refs[j].classList.remove('is-open');
      refs[j].setAttribute('aria-expanded', 'false');
    }
  }

  function bindFootnotes() {
    var refs = document.querySelectorAll('.fn-ref[data-fn]');
    for (var i = 0; i < refs.length; i++) {
      refs[i].setAttribute('aria-expanded', 'false');
      refs[i].addEventListener('click', function () {
        var fnId = this.getAttribute('data-fn');
        var wasOpen = this.classList.contains('is-open');
        closeAllInlineFootnotes();
        if (wasOpen) return;

        var source = document.querySelector('[data-fn-content="' + fnId + '"]');
        if (!source) return;

        var stanzaRow = this.closest('.poem-stanza-row') || this.closest('p') || this.parentNode;
        var box = document.createElement('div');
        box.className = 'fn-inline-box';
        box.setAttribute('role', 'note');
        box.innerHTML =
          '<div class="fn-inline-head">' +
          '<span class="fn-inline-title">Примечание ' + fnId + '</span>' +
          '<button type="button" class="fn-close-btn" aria-label="Закрыть примечание">✕</button>' +
          '</div>' +
          '<div class="fn-inline-text">' + source.innerHTML + '</div>';

        box.querySelector('.fn-close-btn').addEventListener('click', closeAllInlineFootnotes);
        stanzaRow.appendChild(box);
        this.classList.add('is-open');
        this.setAttribute('aria-expanded', 'true');
      });
    }
  }

  /* ---------- Bilingual Part Tabs (bilingva.html) ---------- */
  function bindPartTabs() {
    var tabs = document.querySelectorAll('.part-tab[data-part]');
    if (tabs.length === 0) return;

    function selectPart(partKey) {
      for (var i = 0; i < tabs.length; i++) {
        var isAct = tabs[i].getAttribute('data-part') === partKey;
        tabs[i].classList.toggle('is-active', isAct);
        tabs[i].setAttribute('aria-pressed', isAct ? 'true' : 'false');
      }
      var blocks = document.querySelectorAll('.bilingual-part-block[data-part]');
      for (var b = 0; b < blocks.length; b++) {
        var match = partKey === 'all' || blocks[b].getAttribute('data-part') === partKey;
        blocks[b].classList.toggle('is-hidden', !match);
      }
    }

    for (var t = 0; t < tabs.length; t++) {
      tabs[t].addEventListener('click', function () {
        selectPart(this.getAttribute('data-part'));
      });
    }
  }

  /* ---------- Glossary Search & Filters (slovar.html) ---------- */
  function bindGlossary() {
    var search = document.getElementById('glossary-search');
    var pills = document.querySelectorAll('.filter-pill[data-cat]');
    var cards = document.querySelectorAll('.glossary-card');
    var empty = document.getElementById('glossary-empty');
    if (cards.length === 0) return;

    var activeCat = 'all';

    function filterCards() {
      var q = search ? search.value.trim().toLowerCase() : '';
      var visibleCount = 0;
      for (var i = 0; i < cards.length; i++) {
        var cat = cards[i].getAttribute('data-cat') || '';
        var text = cards[i].textContent.toLowerCase();
        var catOk = activeCat === 'all' || cat === activeCat;
        var qOk = !q || text.indexOf(q) !== -1;
        var show = catOk && qOk;
        cards[i].classList.toggle('is-hidden', !show);
        if (show) visibleCount++;
      }
      if (empty) empty.classList.toggle('is-visible', visibleCount === 0);
    }

    if (search) {
      search.addEventListener('input', filterCards);
      var initialQuery = '';
      try {
        if (window.__lorcaPendingQuery) {
          initialQuery = window.__lorcaPendingQuery;
          window.__lorcaPendingQuery = '';
        } else {
          var params = new URLSearchParams(window.location.search);
          initialQuery = params.get('q') || '';
        }
      } catch (e) {
        /* ignore */
      }
      if (initialQuery) {
        search.value = initialQuery;
        filterCards();
      }
    }

    for (var p = 0; p < pills.length; p++) {
      pills[p].addEventListener('click', function () {
        activeCat = this.getAttribute('data-cat');
        for (var k = 0; k < pills.length; k++) {
          pills[k].classList.toggle('is-active', pills[k] === this);
        }
        filterCards();
      });
    }
  }

  /* ---------- Header Controls ---------- */
  function bindHeaderControls() {
    var btnTheme = document.getElementById('btn-theme');
    if (btnTheme) btnTheme.addEventListener('click', cycleTheme);

    var btnFontDec = document.getElementById('btn-font-dec');
    if (btnFontDec) btnFontDec.addEventListener('click', function () { stepFontSize(-1); });

    var btnFontInc = document.getElementById('btn-font-inc');
    if (btnFontInc) btnFontInc.addEventListener('click', function () { stepFontSize(1); });

    var btnBookmark = document.getElementById('btn-bookmark');
    if (btnBookmark) btnBookmark.addEventListener('click', toggleBookmark);

    var btnToc = document.getElementById('btn-toc');
    if (btnToc) btnToc.addEventListener('click', openDrawer);
  }

  /* ---------- Global Keyboard & Scroll Listeners (bound once) ---------- */
  function bindGlobalEventsOnce() {
    if (globalListenersBound) return;
    globalListenersBound = true;

    window.addEventListener('scroll', updateReadingProgress, { passive: true });
    window.addEventListener('resize', updateReadingProgress, { passive: true });

    document.addEventListener('keydown', function (ev) {
      var tag = ev.target && ev.target.tagName ? ev.target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || ev.metaKey || ev.ctrlKey || ev.altKey) {
        return;
      }

      if (ev.key === 'Escape') {
        closeDrawer();
        closeAllInlineFootnotes();
        if (document.body.classList.contains('focus-mode')) {
          document.body.classList.remove('focus-mode');
          var fBtn = document.getElementById('btn-focus');
          if (fBtn) fBtn.classList.remove('is-active');
        }
        return;
      }

      if (ev.key === 't' || ev.key === 'T' || ev.key === 'е' || ev.key === 'Е') {
        cycleTheme();
        return;
      }

      if (ev.key === '[' || ev.key === 'х') {
        stepFontSize(-1);
        return;
      }

      if (ev.key === ']' || ev.key === 'ъ') {
        stepFontSize(1);
        return;
      }

      if (ev.key === 'ArrowLeft') {
        var prevLink = document.querySelector('.pager-link--prev');
        if (prevLink && prevLink.getAttribute('href')) {
          navigateTo(prevLink.getAttribute('href'));
        }
      } else if (ev.key === 'ArrowRight') {
        var nextLink = document.querySelector('.pager-link--next');
        if (nextLink && nextLink.getAttribute('href')) {
          navigateTo(nextLink.getAttribute('href'));
        }
      }
    });
  }

  /* ---------- Public Init ---------- */
  function initPage() {
    document.body.classList.remove('focus-mode');
    closeDrawer();

    var savedTheme = readStore(STORAGE_KEYS.theme, 'paper');
    applyTheme(savedTheme, false);

    var savedFont = parseInt(readStore(STORAGE_KEYS.font, '18'), 10);
    applyFontSize(savedFont, false);

    markCurrentVisited();
    bindHeaderControls();
    updateBookmarkBtn();
    hydrateCoverStatus();
    bindPoemControls();
    bindFootnotes();
    bindPartTabs();
    bindGlossary();
    updateReadingProgress();
    bindGlobalEventsOnce();
  }

  window.LorcaReader = {
    init: initPage,
    closeDrawer: closeDrawer
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPage);
  } else {
    initPage();
  }
})();
