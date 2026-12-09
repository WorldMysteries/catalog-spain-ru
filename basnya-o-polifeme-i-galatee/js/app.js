/* ──────────────────────────────────────────────────────────────
   Полифем и Галатея — чистый JS. Темизация, закладки чтения,
   размер шрифта, фильтр героев, scroll-spy, клавиатурная навигация.
   ────────────────────────────────────────────────────────────── */
(function () {
  'use strict';

  var THEMES = ['pergamino', 'tinta', 'mar'];
  var THEME_LABEL = { pergamino: 'Пергамент', tinta: 'Чернила', mar: 'Сине море' };
  var READ_KEY = 'poli-read';
  var THEME_KEY = 'poli-theme';
  var FS_KEY = 'poli-fs';

  /* ── storage helpers (graceful when disabled) ── */
  function store(key, value) { try { localStorage.setItem(key, value); } catch (e) {} }
  function load(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
  function loadRead() {
    try { return JSON.parse(localStorage.getItem(READ_KEY) || '[]'); } catch (e) { return []; }
  }
  function saveRead(list) { store(READ_KEY, JSON.stringify(list)); }

  /* ── Тема ─────────────────────────────────────────── */
  var themeBtn = document.querySelector('[data-action="theme"]');
  function applyTheme(name) {
    document.documentElement.setAttribute('data-theme', name);
    store(THEME_KEY, name);
    if (themeBtn) {
      themeBtn.setAttribute('title', 'Тема: ' + (THEME_LABEL[name] || name));
      var label = themeBtn.querySelector('.icon-btn__label');
      if (label) label.textContent = THEME_LABEL[name] || name;
    }
    document.querySelectorAll('[data-theme-dot]').forEach(function (dot) {
      dot.classList.toggle('is-active', dot.getAttribute('data-theme-dot') === name);
    });
  }
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var cur = document.documentElement.getAttribute('data-theme') || 'pergamino';
      var next = THEMES[(THEMES.indexOf(cur) + 1) % THEMES.length];
      applyTheme(next);
    });
  }
  document.querySelectorAll('[data-theme-dot]').forEach(function (dot) {
    dot.addEventListener('click', function () { applyTheme(dot.getAttribute('data-theme-dot')); });
  });

  /* ── Размер шрифта ─────────────────────────────────── */
  var FS_MIN = 0.92, FS_MAX = 1.28, FS_STEP = 0.08;
  function currentFs() {
    var raw = load(FS_KEY);
    var v = raw ? parseFloat(raw) : 1.06;
    return isNaN(v) ? 1.06 : Math.min(FS_MAX, Math.max(FS_MIN, v));
  }
  function applyFs(v) {
    v = Math.min(FS_MAX, Math.max(FS_MIN, v));
    document.documentElement.style.setProperty('--fs', v.toFixed(2) + 'rem');
    store(FS_KEY, v.toFixed(2));
  }
  var fsDown = document.querySelector('[data-action="fs-down"]');
  var fsUp = document.querySelector('[data-action="fs-up"]');
  if (fsDown) fsDown.addEventListener('click', function () { applyFs(currentFs() - FS_STEP); });
  if (fsUp) fsUp.addEventListener('click', function () { applyFs(currentFs() + FS_STEP); });

  /* ── Полоса прогресса чтения ───────────────────────── */
  var bar = document.querySelector('.progress__bar');
  function updateProgress() {
    if (!bar) return;
    var doc = document.documentElement;
    var max = doc.scrollHeight - doc.clientHeight;
    var ratio = max > 0 ? (doc.scrollTop || document.body.scrollTop) / max : 0;
    bar.style.transform = 'scaleX(' + Math.min(1, Math.max(0, ratio)) + ')';
  }
  document.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress);
  updateProgress();

  /* ── Мобильная навигация ───────────────────────────── */
  var masthead = document.querySelector('.masthead');
  var navToggle = document.querySelector('.nav-toggle');
  if (navToggle && masthead) {
    navToggle.addEventListener('click', function () {
      var open = masthead.classList.toggle('nav-open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    masthead.addEventListener('click', function (e) {
      if (e.target.closest('.mobile-panel a')) masthead.classList.remove('nav-open');
    });
  }

  /* ── «Прочитано» — общий механизм ──────────────────── */
  var READ_TOTAL = 10; // частей чтения (страницы rio.html…roca.html)
  function refreshReadUI() {
    var read = loadRead();
    // Строки оглавления на главной
    document.querySelectorAll('.toc-row[data-slug]').forEach(function (row) {
      row.classList.toggle('is-read', read.indexOf(row.getAttribute('data-slug')) !== -1);
    });
    // Кнопки «Отметить прочитанным» на страницах частей
    document.querySelectorAll('.btn-read[data-slug]').forEach(function (btn) {
      var isRead = read.indexOf(btn.getAttribute('data-slug')) !== -1;
      btn.classList.toggle('is-read', isRead);
      btn.setAttribute('aria-pressed', isRead ? 'true' : 'false');
      var txt = btn.querySelector('.btn-read__txt');
      if (txt) txt.textContent = isRead ? 'Прочитано' : 'Отметить прочитанным';
    });
    // Счётчик на главной
    document.querySelectorAll('[data-read-count]').forEach(function (el) {
      el.textContent = String(read.filter(function (s) { return true; }).length);
    });
    // Шкала
    document.querySelectorAll('.read-meter__fill').forEach(function (fill) {
      fill.style.width = Math.min(100, (read.length / READ_TOTAL) * 100) + '%';
    });
    document.querySelectorAll('[data-read-label]').forEach(function (el) {
      el.textContent = 'Прочитано ' + read.length + ' из ' + READ_TOTAL + ' частей';
    });
  }
  document.querySelectorAll('.btn-read[data-slug]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var slug = btn.getAttribute('data-slug');
      var read = loadRead();
      var i = read.indexOf(slug);
      if (i === -1) read.push(slug); else read.splice(i, 1);
      saveRead(read);
      refreshReadUI();
    });
  });
  refreshReadUI();

  /* ── Сброс прогресса (кнопка на оглавлении / в издании) ── */
  document.querySelectorAll('[data-action="reset-read"]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      saveRead([]);
      refreshReadUI();
    });
  });

  /* ── Клавиатурная навигация ← / → ───────────────────── */
  var pagerPrev = document.querySelector('.pager a[rel="prev"]');
  var pagerNext = document.querySelector('.pager a[rel="next"]');
  document.addEventListener('keydown', function (e) {
    var t = e.target;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable)) return;
    if (e.key === 'ArrowLeft' && pagerPrev) window.location.href = pagerPrev.getAttribute('href');
    if (e.key === 'ArrowRight' && pagerNext) window.location.href = pagerNext.getAttribute('href');
  });

  /* ── Scroll-spy для указателя полного текста ───────── */
  var textNav = document.querySelector('.text-nav');
  if (textNav) {
    var links = Array.prototype.slice.call(textNav.querySelectorAll('a[href^="#"]'));
    var targets = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
    var spy = function () {
      var idx = 0;
      var y = window.scrollY + 120;
      for (var i = 0; i < targets.length; i++) {
        if (targets[i] && targets[i].offsetTop <= y) idx = i;
      }
      links.forEach(function (a, i) { a.classList.toggle('active', i === idx); });
    };
    document.addEventListener('scroll', spy, { passive: true });
    spy();
  }

  /* ── Фильтр «Герои и места» ─────────────────────────── */
  var search = document.getElementById('charSearch');
  var grid = document.querySelector('.person-grid');
  if (search && grid) {
    var chips = Array.prototype.slice.call(document.querySelectorAll('.filter-chip'));
    var cards = Array.prototype.slice.call(grid.querySelectorAll('.person-card'));
    var empty = document.querySelector('.no-results');
    var activeCat = 'all';
    var applyFilter = function () {
      var q = search.value.trim().toLowerCase();
      var shown = 0;
      cards.forEach(function (card) {
        var cat = card.getAttribute('data-cat') || 'all';
        var hay = (card.textContent || '').toLowerCase();
        var okCat = activeCat === 'all' || cat === activeCat;
        var okQuery = !q || hay.indexOf(q) !== -1;
        var visible = okCat && okQuery;
        card.style.display = visible ? '' : 'none';
        if (visible) shown++;
      });
      if (empty) empty.classList.toggle('show', shown === 0);
    };
    search.addEventListener('input', applyFilter);
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        activeCat = chip.getAttribute('data-cat') || 'all';
        chips.forEach(function (c) { c.classList.toggle('active', c === chip); });
        applyFilter();
      });
    });
  }

  /* ── Год в футере ─────────────────────────────────────── */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
