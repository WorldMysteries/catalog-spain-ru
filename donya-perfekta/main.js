/* ============================================================
   «Донья Перфекта» — Бенито Перес Гальдос
   Общий скрипт издания: темы, шрифт, прогресс, оглавление,
   закладки, «продолжить чтение», навигация по страницам.
   ============================================================ */
(function () {
  "use strict";

  /* ---------- Данные издания ---------- */

  var PARTS = [
    { file: "villahorrenda.html", label: "Главы I–III",  part: "Приезд" },
    { file: "llegada.html",       label: "Главы IV–VI",  part: "Первые тени" },
    { file: "desavenencia.html",  label: "Главы VII–IX", part: "Разлад" },
    { file: "discordia.html",     label: "Главы X–XII",  part: "Раздор" },
    { file: "guerra.html",        label: "Главы XIII–XV", part: "Повод к войне" },
    { file: "noche.html",         label: "Главы XVI–XVIII", part: "Ночь и войско" },
    { file: "estrategia.html",    label: "Главы XIX–XXI", part: "Сражение" },
    { file: "desperta.html",      label: "Главы XXII–XXIV", part: "Мятеж" },
    { file: "remedios.html",      label: "Главы XXV–XXVII", part: "Тайные пружины" },
    { file: "cartas.html",        label: "Главы XXVIII–XXX", part: "Письма" },
    { file: "final.html",         label: "Главы XXXI–XXXIII", part: "Развязка" }
  ];

  var CHAPTERS = [
    { n: "I",      t: "«Вильяорренда!.. Пять минут!»",  p: "villahorrenda.html", a: "glava-1",  part: "Приезд" },
    { n: "II",     t: "Путешествие в сердце Испании",   p: "villahorrenda.html", a: "glava-2",  part: "Приезд" },
    { n: "III",    t: "Пепе Рей",                       p: "villahorrenda.html", a: "glava-3",  part: "Приезд" },
    { n: "IV",     t: "Приезд кузена",                  p: "llegada.html",       a: "glava-4",  part: "Первые тени" },
    { n: "V",      t: "Неужели разлад?",                p: "llegada.html",       a: "glava-5",  part: "Первые тени" },
    { n: "VI",     t: "Разлад может начаться, когда его меньше всего ждёшь", p: "llegada.html", a: "glava-6", part: "Первые тени" },
    { n: "VII",    t: "Разлад растёт",                  p: "desavenencia.html",  a: "glava-7",  part: "Разлад" },
    { n: "VIII",   t: "Во всю прыть",                   p: "desavenencia.html",  a: "glava-8",  part: "Разлад" },
    { n: "IX",     t: "Разлад грозит обратиться раздором", p: "desavenencia.html", a: "glava-9", part: "Разлад" },
    { n: "X",      t: "Существование раздора очевидно", p: "discordia.html",     a: "glava-10", part: "Раздор" },
    { n: "XI",     t: "Раздор растёт",                  p: "discordia.html",     a: "glava-11", part: "Раздор" },
    { n: "XII",    t: "Здесь была Троя",                p: "discordia.html",     a: "glava-12", part: "Раздор" },
    { n: "XIII",   t: "Повод к войне",                  p: "guerra.html",        a: "glava-13", part: "Повод к войне" },
    { n: "XIV",    t: "Раздор продолжает расти",        p: "guerra.html",        a: "glava-14", part: "Повод к войне" },
    { n: "XV",     t: "Он растёт, пока не объявляется война", p: "guerra.html",  a: "glava-15", part: "Повод к войне" },
    { n: "XVI",    t: "Ночь",                           p: "noche.html",         a: "glava-16", part: "Ночь и войско" },
    { n: "XVII",   t: "Свет во тьме",                   p: "noche.html",         a: "glava-17", part: "Ночь и войско" },
    { n: "XVIII",  t: "Войско",                         p: "noche.html",         a: "glava-18", part: "Ночь и войско" },
    { n: "XIX",    t: "Грозное сражение. Стратегия",    p: "estrategia.html",    a: "glava-19", part: "Сражение" },
    { n: "XX",     t: "Слухи. Тревоги",                 p: "estrategia.html",    a: "glava-20", part: "Сражение" },
    { n: "XXI",    t: "«Desperta ferro»",               p: "estrategia.html",    a: "glava-21", part: "Сражение" },
    { n: "XXII",   t: "«Десперта!»",                    p: "desperta.html",      a: "glava-22", part: "Мятеж" },
    { n: "XXIII",  t: "Тайна",                          p: "desperta.html",      a: "glava-23", part: "Мятеж" },
    { n: "XXIV",   t: "Исповедь",                       p: "desperta.html",      a: "glava-24", part: "Мятеж" },
    { n: "XXV",    t: "Непредвиденные события",         p: "remedios.html",      a: "glava-25", part: "Тайные пружины" },
    { n: "XXVI",   t: "Мария Ремедиос",                 p: "remedios.html",      a: "glava-26", part: "Тайные пружины" },
    { n: "XXVII",  t: "Мука каноника",                  p: "remedios.html",      a: "glava-27", part: "Тайные пружины" },
    { n: "XXVIII", t: "Пепе Рей — дону Хуану Рею",      p: "cartas.html",        a: "glava-28", part: "Письма" },
    { n: "XXIX",   t: "Пепе Рей — Росарито Полентинос", p: "cartas.html",        a: "glava-29", part: "Письма" },
    { n: "XXX",    t: "Облава",                         p: "cartas.html",        a: "glava-30", part: "Письма" },
    { n: "XXXI",   t: "Донья Перфекта",                 p: "final.html",         a: "glava-31", part: "Развязка" },
    { n: "XXXII",  t: "Дон Каетано Полентинос — другу в Мадрид", p: "final.html", a: "glava-32", part: "Развязка" },
    { n: "XXXIII", t: "Эпилог",                         p: "final.html",         a: "glava-33", part: "Развязка" }
  ];

  /* ---------- Иконки (штриховые) ---------- */

  var I = {
    list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><circle cx="4" cy="6" r="0.6" fill="currentColor"/><circle cx="4" cy="12" r="0.6" fill="currentColor"/><circle cx="4" cy="18" r="0.6" fill="currentColor"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><line x1="12" y1="2" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="22"/><line x1="2" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="22" y2="12"/><line x1="4.5" y1="4.5" x2="6.6" y2="6.6"/><line x1="17.4" y1="17.4" x2="19.5" y2="19.5"/><line x1="4.5" y1="19.5" x2="6.6" y2="17.4"/><line x1="17.4" y1="6.6" x2="19.5" y2="4.5"/></svg>',
    coffee: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M17 8h1a3 3 0 0 1 0 6h-1"/><path d="M4 8h13v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z"/><line x1="7" y1="2.5" x2="7" y2="5"/><line x1="11" y1="2.5" x2="11" y2="5"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/></svg>',
    bookmark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><line x1="5" y1="5" x2="19" y2="19"/><line x1="19" y1="5" x2="5" y2="19"/></svg>'
  };

  /* ---------- Хранилище ---------- */

  function store(key, val) {
    try {
      if (arguments.length === 1) return localStorage.getItem(key);
      localStorage.setItem(key, val);
    } catch (e) { return null; }
  }
  function storeJSON(key, val) {
    try {
      if (arguments.length === 1) return JSON.parse(localStorage.getItem(key) || "[]");
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) { return []; }
  }

  /* ---------- Тема ---------- */

  var THEMES = ["paper", "sepia", "night"];
  var THEME_ICON = { paper: I.sun, sepia: I.coffee, night: I.moon };
  var THEME_NAME = { paper: "бумажная", sepia: "сепия", night: "ночная" };

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    store("dp-theme", theme);
    var btn = document.getElementById("ctl-theme");
    if (btn) {
      btn.innerHTML = THEME_ICON[theme];
      btn.setAttribute("title", "Тема: " + THEME_NAME[theme]);
      btn.setAttribute("aria-label", "Тема оформления: " + THEME_NAME[theme]);
    }
  }

  function cycleTheme() {
    var cur = document.documentElement.getAttribute("data-theme") || "paper";
    var next = THEMES[(THEMES.indexOf(cur) + 1) % THEMES.length];
    applyTheme(next);
  }

  /* ---------- Размер шрифта ---------- */

  var FONT_STEPS = [17, 19, 21, 23];
  function fontIdx() {
    var v = parseInt(store("dp-font") || "1", 10);
    return isNaN(v) ? 1 : Math.min(Math.max(v, 0), FONT_STEPS.length - 1);
  }
  function applyFont() {
    document.documentElement.style.setProperty("--reader-fs", FONT_STEPS[fontIdx()] + "px");
  }
  function stepFont(d) {
    store("dp-font", String(Math.min(Math.max(fontIdx() + d, 0), FONT_STEPS.length - 1)));
    applyFont();
  }

  /* ---------- Верхняя панель ---------- */

  var pageFile = document.body.getAttribute("data-page") || "";
  var isReader = document.body.classList.contains("page-reader");

  function buildTopbar() {
    var bar = document.createElement("header");
    bar.className = "topbar";
    bar.innerHTML =
      '<a class="topbar-home" href="index.html">' + I.home + '<span>Оглавление</span></a>' +
      '<div class="topbar-title">Бенито Перес Гальдос · <b>Донья Перфекта</b></div>' +
      '<div class="topbar-controls">' +
        '<button class="ctl-btn ctl-font" id="ctl-fminus" title="Уменьшить шрифт" aria-label="Уменьшить шрифт">А−</button>' +
        '<button class="ctl-btn ctl-font" id="ctl-fplus" title="Увеличить шрифт" aria-label="Увеличить шрифт">А+</button>' +
        '<span class="ctl-sep"></span>' +
        '<button class="ctl-btn" id="ctl-theme" title="Сменить тему" aria-label="Сменить тему"></button>' +
        '<button class="ctl-btn" id="ctl-toc" title="Список глав" aria-label="Список глав">' + I.list + "</button>" +
      "</div>";
    document.body.appendChild(bar);

    var prog = document.createElement("div");
    prog.className = "progress";
    prog.innerHTML = "<i></i>";
    document.body.appendChild(prog);

    document.getElementById("ctl-theme").addEventListener("click", cycleTheme);
    document.getElementById("ctl-fminus").addEventListener("click", function () { stepFont(-1); });
    document.getElementById("ctl-fplus").addEventListener("click", function () { stepFont(1); });
    document.getElementById("ctl-toc").addEventListener("click", openToc);
  }

  /* ---------- Прогресс чтения ---------- */

  function bindProgress() {
    var bar = document.querySelector(".progress i");
    if (!bar) return;
    var ticking = false;
    function update() {
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      var p = max > 0 ? (h.scrollTop / max) * 100 : 100;
      bar.style.width = Math.min(100, Math.max(0, p)) + "%";
      ticking = false;
    }
    window.addEventListener("scroll", function () {
      if (!ticking) { window.requestAnimationFrame(update); ticking = true; }
    }, { passive: true });
    update();
  }

  /* ---------- Оверлей оглавления ---------- */

  var overlay = null;

  function tocMark(id) {
    var read = storeJSON("dp-read");
    var books = storeJSON("dp-bookmarks");
    var out = "";
    if (books.indexOf(id) !== -1) out += '<span class="toc-mark is-book" title="В закладках">' + I.bookmark + "</span>";
    if (read.indexOf(id) !== -1) out += '<span class="toc-mark is-read" title="Прочитано">' + I.check + "</span>";
    return out;
  }

  function buildToc() {
    overlay = document.createElement("div");
    overlay.className = "toc-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-label", "Список глав");

    var html = '<div class="toc-inner"><div class="toc-head"><h2>Содержание</h2><span>33 главы · 11 страниц</span></div>';
    var lastPart = null;
    CHAPTERS.forEach(function (c) {
      if (c.part !== lastPart) {
        if (lastPart !== null) html += "</ul>";
        html += '<span class="toc-part-label">' + c.part + "</span><ul class=\"toc-list\">";
        lastPart = c.part;
      }
      var cur = (c.p === pageFile) ? " is-current" : "";
      html += '<li><a class="toc-link' + cur + '" href="' + c.p + "#" + c.a + '">' +
        '<span class="toc-roman">' + c.n + "</span>" +
        '<span class="toc-name">' + c.t + "</span>" +
        tocMark(c.a) + "</a></li>";
    });
    html += "</ul></div>";
    overlay.innerHTML = html;

    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) closeToc();
    });
    document.body.appendChild(overlay);
  }

  function openToc() {
    if (!overlay) buildToc();
    overlay.classList.add("is-open");
    document.body.style.overflow = "hidden";
    var cur = overlay.querySelector(".is-current");
    if (cur) cur.scrollIntoView({ block: "center" });
  }
  function closeToc() {
    if (overlay) overlay.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  /* ---------- Пейджер ---------- */

  function buildPager() {
    if (!isReader) return;
    var idx = -1;
    PARTS.forEach(function (p, i) { if (p.file === pageFile) idx = i; });
    if (idx === -1) return;

    var nav = document.createElement("nav");
    nav.className = "pager";
    nav.setAttribute("aria-label", "Навигация по страницам книги");

    var html = "";
    if (idx > 0) {
      html += '<a class="pager-card" href="' + PARTS[idx - 1].file + '">' +
        '<span class="pager-dir">← Назад · ' + PARTS[idx - 1].label + "</span>" +
        '<span class="pager-name">' + PARTS[idx - 1].part + "</span></a>";
    } else {
      html += '<a class="pager-card" href="index.html">' +
        '<span class="pager-dir">← К началу</span>' +
        '<span class="pager-name">Обложка и оглавление</span></a>';
    }
    if (idx < PARTS.length - 1) {
      html += '<a class="pager-card next" href="' + PARTS[idx + 1].file + '">' +
        '<span class="pager-dir">Далее · ' + PARTS[idx + 1].label + " →</span>" +
        '<span class="pager-name">' + PARTS[idx + 1].part + "</span></a>";
    } else {
      html += '<a class="pager-card next" href="index.html">' +
        '<span class="pager-dir">Конец книги →</span>' +
        '<span class="pager-name">К оглавлению</span></a>';
    }
    html += '<a class="pager-toc" href="index.html#toc">Полное содержание романа</a>';
    nav.innerHTML = html;

    var main = document.querySelector("main");
    if (main && main.nextSibling) main.parentNode.insertBefore(nav, main.nextSibling);
    else document.body.appendChild(nav);
  }

  /* ---------- Закладки ---------- */

  function bindBookmarks() {
    if (!isReader) return;
    var books = storeJSON("dp-bookmarks");
    document.querySelectorAll(".chapter").forEach(function (ch) {
      var head = ch.querySelector(".chapter-head");
      if (!head) return;
      var btn = document.createElement("button");
      btn.className = "ctl-btn chapter-bookmark";
      btn.innerHTML = I.bookmark;
      var id = ch.id;
      function sync() {
        var on = storeJSON("dp-bookmarks").indexOf(id) !== -1;
        btn.classList.toggle("is-on", on);
        btn.setAttribute("title", on ? "Убрать из закладок" : "В закладки");
        btn.setAttribute("aria-label", on ? "Убрать главу из закладок" : "Добавить главу в закладки");
      }
      btn.addEventListener("click", function () {
        var arr = storeJSON("dp-bookmarks");
        var i = arr.indexOf(id);
        if (i === -1) arr.push(id); else arr.splice(i, 1);
        storeJSON("dp-bookmarks", arr);
        sync();
        overlay = null;
        var old = document.querySelector(".toc-overlay");
        if (old) old.remove();
      });
      sync();
      head.appendChild(btn);
    });
  }

  /* ---------- Отметки «прочитано» и «продолжить» ---------- */

  function bindReadTracking() {
    if (!isReader) return;
    var chapters = Array.prototype.slice.call(document.querySelectorAll(".chapter"));
    if (!chapters.length) return;

    var ticking = false;
    function update() {
      var read = storeJSON("dp-read");
      var changed = false;
      var lastPassed = null;
      chapters.forEach(function (ch) {
        var r = ch.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.55) lastPassed = ch;
        if (r.bottom < window.innerHeight * 0.75 && read.indexOf(ch.id) === -1) {
          read.push(ch.id);
          changed = true;
        }
      });
      if (changed) { storeJSON("dp-read", read); overlay = null; var o = document.querySelector(".toc-overlay"); if (o) o.remove(); }
      if (lastPassed) {
        var num = lastPassed.getAttribute("data-num") || "";
        var title = lastPassed.getAttribute("data-title") || "";
        try {
          localStorage.setItem("dp-continue", JSON.stringify({ p: pageFile, a: lastPassed.id, label: "Глава " + num + ". " + title }));
        } catch (e) {}
      }
      ticking = false;
    }
    window.addEventListener("scroll", function () {
      if (!ticking) { window.requestAnimationFrame(update); ticking = true; }
    }, { passive: true });
    update();
  }

  /* ---------- «Продолжить чтение» на главной ---------- */

  function initContinue() {
    var btn = document.getElementById("continue-btn");
    if (!btn) return;
    try {
      var raw = localStorage.getItem("dp-continue");
      if (!raw) return;
      var data = JSON.parse(raw);
      if (!data || !data.p) return;
      btn.hidden = false;
      btn.href = data.p + "#" + data.a;
      var span = btn.querySelector("[data-label]");
      if (span) span.textContent = data.label;
    } catch (e) {}
  }

  /* ---------- Отметки в статичном оглавлении главной ---------- */

  function markStaticToc() {
    var read = storeJSON("dp-read");
    var books = storeJSON("dp-bookmarks");
    document.querySelectorAll("[data-chapter]").forEach(function (a) {
      var id = a.getAttribute("data-chapter");
      var holder = a.querySelector(".toc-mark");
      if (!holder) return;
      var html = "";
      if (books.indexOf(id) !== -1) html += '<span class="toc-mark is-book">' + I.bookmark + "</span>";
      if (read.indexOf(id) !== -1) html += '<span class="toc-mark is-read">' + I.check + "</span>";
      if (html) holder.outerHTML = html;
    });
  }

  /* ---------- Появление блоков ---------- */

  function bindReveal() {
    var els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) || !els.length) {
      els.forEach(function (el) { el.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -6% 0px" });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Параллакс героя ---------- */

  function bindHero() {
    var bg = document.querySelector(".hero-bg");
    if (!bg) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var ticking = false;
    window.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        var y = window.scrollY;
        if (y < window.innerHeight * 1.2) bg.style.transform = "translateY(" + y * 0.28 + "px)";
        ticking = false;
      });
    }, { passive: true });
  }

  /* ---------- Клавиатура ---------- */

  function bindKeys() {
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeToc();
      if (!isReader) return;
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      var idx = -1;
      PARTS.forEach(function (p, i) { if (p.file === pageFile) idx = i; });
      if (idx === -1) return;
      if (e.key === "ArrowRight" && idx < PARTS.length - 1) location.href = PARTS[idx + 1].file;
      if (e.key === "ArrowLeft") location.href = idx > 0 ? PARTS[idx - 1].file : "index.html";
    });
  }

  /* ---------- Старт ---------- */

  function init() {
    var saved = store("dp-theme") || "paper";
    buildTopbar();
    applyTheme(THEMES.indexOf(saved) !== -1 ? saved : "paper");
    applyFont();
    bindProgress();
    buildPager();
    bindBookmarks();
    bindReadTracking();
    initContinue();
    markStaticToc();
    bindReveal();
    bindHero();
    bindKeys();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
