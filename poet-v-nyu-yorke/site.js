/* ============================================================
   Федерико Гарсиа Лорка — Поэт в Нью-Йорке · движок сайта
   Чистый JS: темы, размер шрифта, прогресс чтения,
   закладки, метки «прочитано», reveal-анимации.
   ============================================================ */
(function () {
  'use strict';

  var root = document.documentElement;
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
    del: function (k) { try { localStorage.removeItem(k); } catch (e) {} }
  };
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- темы ---------- */
  function syncThemeBtns() {
    var cur = root.getAttribute('data-theme');
    $$('.theme-btn').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-theme') === cur));
    });
  }
  function setTheme(t) {
    root.setAttribute('data-theme', t);
    store.set('lorca:theme', t);
    syncThemeBtns();
  }
  $$('.theme-btn').forEach(function (b) {
    b.addEventListener('click', function () { setTheme(b.getAttribute('data-theme')); });
  });
  syncThemeBtns();

  /* ---------- размер шрифта ---------- */
  var FS = ['s', 'm', 'l', 'xl'];
  function syncFsBtns() {
    var cur = root.getAttribute('data-fsize') || 'm';
    $$('.fz-btn').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-fs') === cur));
    });
  }
  function setFs(f) {
    if (FS.indexOf(f) === -1) return;
    root.setAttribute('data-fsize', f);
    store.set('lorca:fs', f);
    syncFsBtns();
  }
  function stepFs(dir) {
    var cur = root.getAttribute('data-fsize') || 'm';
    var i = FS.indexOf(cur);
    i = Math.max(0, Math.min(FS.length - 1, i + dir));
    setFs(FS[i]);
  }
  $$('.fz-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      var d = b.getAttribute('data-fs');
      if (d === 'in') stepFs(-1); else if (d === 'out') stepFs(1); else setFs(d);
    });
  });
  syncFsBtns();

  /* ---------- полоса прогресса ---------- */
  var bar = $('#progress');
  function onScroll() {
    if (!bar) return;
    var doc = document.documentElement;
    var h = doc.scrollHeight - doc.clientHeight;
    var y = h > 0 ? doc.scrollTop / h : 1;
    bar.style.width = (Math.min(1, Math.max(0, y)) * 100).toFixed(2) + '%';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* ---------- reveal ---------- */
  var reveal = $$('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.07, rootMargin: '0px 0px -4% 0px' });
    reveal.forEach(function (el) { io.observe(el); });
  } else {
    reveal.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- прочитанные страницы ---------- */
  var pageSlug = document.body.getAttribute('data-page');
  var done = {};
  try { done = JSON.parse(store.get('lorca:done')) || {}; } catch (e) { done = {}; }
  function saveDone() { store.set('lorca:done', JSON.stringify(done)); }
  function syncDoneUI() {
    $$('[data-slug]').forEach(function (el) {
      var s = el.getAttribute('data-slug');
      if (done[s]) el.classList.add('done'); else el.classList.remove('done');
    });
  }
  var doneFlag = !!(pageSlug && done[pageSlug]);
  function checkDone() {
    if (!pageSlug || doneFlag) return;
    var doc = document.documentElement;
    var h = doc.scrollHeight - doc.clientHeight;
    if (h <= 0) return;
    if (doc.scrollTop / h >= 0.88) {
      doneFlag = true;
      done[pageSlug] = Date.now();
      saveDone();
      syncDoneUI();
    }
  }
  window.addEventListener('scroll', checkDone, { passive: true });
  checkDone();
  syncDoneUI();

  /* ---------- закладки ---------- */
  function currentUrl() {
    try { return location.pathname.split('/').pop() || 'index.html'; } catch (e) { return 'index.html'; }
  }
  var bm = null;
  try { bm = JSON.parse(store.get('lorca:bm')); } catch (e) { bm = null; }

  var bmBtn = $('#bmBtn');
  function syncBm() {
    if (!bmBtn) return;
    var pressed = !!(bm && bm.page === pageSlug);
    bmBtn.setAttribute('aria-pressed', String(pressed));
    var label = bmBtn.querySelector('.lbl');
    if (label) label.textContent = pressed ? 'В закладках' : 'В закладки';
  }
  if (bmBtn) {
    bmBtn.addEventListener('click', function () {
      var title = document.title.split('·')[0].trim();
      if (bm && bm.page === pageSlug) { bm = null; store.del('lorca:bm'); }
      else { bm = { page: pageSlug, title: title, url: currentUrl() }; store.set('lorca:bm', JSON.stringify(bm)); }
      syncBm();
    });
  }
  syncBm();

  var bmCard = $('#bmContinue');
  if (bmCard) {
    if (bm) {
      bmCard.classList.remove('bm-hidden');
      var t = $('#bmText'); if (t) t.textContent = bm.title;
      var l = $('#bmLink'); if (l) l.href = bm.url;
      var c = $('#bmClear');
      if (c) c.addEventListener('click', function () { store.del('lorca:bm'); bmCard.classList.add('bm-hidden'); });
    } else {
      bmCard.classList.add('bm-hidden');
    }
  }

  /* ---------- активная навигация ---------- */
  var navKey = document.body.getAttribute('data-nav-key');
  if (navKey) {
    $$('.site-nav a').forEach(function (a) {
      if (a.getAttribute('data-nav-key') === navKey) a.classList.add('active');
    });
  }
})();
