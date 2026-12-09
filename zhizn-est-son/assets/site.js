/* Жизнь есть сон — интерактивный слой издания */
(function () {
  "use strict";

  var PAGES = (window.SITE_PAGES || []);
  var STORE = {
    theme: "jes-theme",
    font: "jes-font",
    marks: "jes-marks"
  };

  function read(key, fallback) {
    try {
      var v = localStorage.getItem(key);
      return v === null ? fallback : v;
    } catch (e) { return fallback; }
  }

  function write(key, value) {
    try { localStorage.setItem(key, value); } catch (e) {}
  }

  /* ——— Тема ——— */
  var themeButtons = document.querySelectorAll("[data-theme-value]");
  var themes = ["paper", "sepia", "night"];

  function setTheme(name) {
    if (themes.indexOf(name) < 0) name = "paper";
    document.documentElement.setAttribute("data-theme", name);
    write(STORE.theme, name);
    themeButtons.forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-theme-value") === name));
    });
  }

  themeButtons.forEach(function (b) {
    b.addEventListener("click", function () { setTheme(b.getAttribute("data-theme-value")); });
  });
  setTheme(read(STORE.theme, "paper"));

  /* ——— Размер шрифта ——— */
  var sizes = [0.92, 1, 1.09, 1.19, 1.3];
  var fontIndex = 1;
  var savedFont = parseFloat(read(STORE.font, "1"));
  if (!isNaN(savedFont)) {
    fontIndex = sizes.reduce(function (acc, v, i) {
      return Math.abs(v - savedFont) < Math.abs(sizes[acc] - savedFont) ? i : acc;
    }, 0);
  }
  applyFont();

  function applyFont() {
    document.documentElement.style.setProperty("--fs", String(sizes[fontIndex]));
    write(STORE.font, String(sizes[fontIndex]));
  }

  document.querySelectorAll("[data-fs]").forEach(function (b) {
    b.addEventListener("click", function () {
      var d = parseInt(b.getAttribute("data-fs"), 10);
      fontIndex = Math.min(sizes.length - 1, Math.max(0, fontIndex + d));
      applyFont();
      toast(d > 0 ? "Кегль увеличен" : "Кегль уменьшен");
    });
  });

  /* ——— Боковое оглавление ——— */
  var sidebar = document.getElementById("sidebar");
  var backdrop = document.getElementById("backdrop");

  function openSidebar() {
    if (!sidebar) return;
    sidebar.classList.add("open");
    if (backdrop) backdrop.classList.add("show");
  }

  function closeSidebar() {
    if (!sidebar) return;
    sidebar.classList.remove("open");
    if (backdrop) backdrop.classList.remove("show");
  }

  var tocToggle = document.getElementById("tocToggle");
  if (tocToggle) {
    tocToggle.addEventListener("click", function () {
      if (sidebar.classList.contains("open")) closeSidebar(); else openSidebar();
    });
  }
  if (backdrop) backdrop.addEventListener("click", closeSidebar);

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeSidebar();
  });

  /* ——— Прогресс чтения ——— */
  var bar = document.getElementById("progressBar");
  var article = document.querySelector(".page");

  function updateProgress() {
    if (!bar) return;
    var total = 0;
    var done = 0;
    if (article) {
      var rect = article.getBoundingClientRect();
      var top = rect.top + window.pageYOffset;
      total = article.offsetHeight - window.innerHeight * 0.55;
      done = window.pageYOffset - top + window.innerHeight * 0.35;
    } else {
      total = document.body.scrollHeight - window.innerHeight;
      done = window.pageYOffset;
    }
    var pct = total > 0 ? Math.min(100, Math.max(0, (done / total) * 100)) : 0;
    bar.style.width = pct.toFixed(2) + "%";
  }

  var ticking = false;
  window.addEventListener("scroll", function () {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(function () { updateProgress(); ticking = false; });
    }
  }, { passive: true });
  window.addEventListener("resize", updateProgress);
  updateProgress();

  /* ——— Закладки и отметки «прочитано» ——— */
  function getMarks() {
    var raw = read(STORE.marks, "{}");
    try { return JSON.parse(raw) || {}; } catch (e) { return {}; }
  }

  function setMarks(obj) { write(STORE.marks, JSON.stringify(obj)); }

  var current = document.body.getAttribute("data-page");
  var bookmarkBtn = document.getElementById("bookmarkBtn");
  var marks = getMarks();

  function refreshMarkUI() {
    marks = getMarks();
    if (bookmarkBtn && current) {
      bookmarkBtn.classList.toggle("is-on", !!marks[current]);
      bookmarkBtn.setAttribute("aria-pressed", String(!!marks[current]));
      bookmarkBtn.title = marks[current] ? "Убрать из закладок" : "Добавить в закладки";
    }
    document.querySelectorAll(".side-list a[data-slug]").forEach(function (a) {
      var slug = a.getAttribute("data-slug");
      a.classList.toggle("done", !!marks[slug]);
    });
    var bmList = document.getElementById("bookmarkList");
    if (bmList) {
      var items = PAGES.filter(function (p) { return marks[p.id]; });
      bmList.innerHTML = "";
      if (!items.length) {
        var li = document.createElement("li");
        li.innerHTML = '<span style="color:var(--muted)">Пока пусто</span>';
        bmList.appendChild(li);
        return;
      }
      items.forEach(function (p) {
        var li = document.createElement("li");
        var a = document.createElement("a");
        a.href = p.id + ".html";
        a.innerHTML = '<span class="num">★</span><span>' + p.title + "</span>";
        var rm = document.createElement("button");
        rm.type = "button";
        rm.setAttribute("aria-label", "Убрать из закладок");
        rm.textContent = "✕";
        rm.addEventListener("click", function () {
          var m = getMarks();
          delete m[p.id];
          setMarks(m);
          refreshMarkUI();
          toast("Убрано из закладок");
        });
        li.appendChild(a);
        li.appendChild(rm);
        bmList.appendChild(li);
      });
    }
  }

  if (bookmarkBtn && current) {
    bookmarkBtn.addEventListener("click", function () {
      var m = getMarks();
      if (m[current]) {
        delete m[current];
        toast("Убрано из закладок");
      } else {
        m[current] = Date.now();
        toast("Добавлено в закладки");
      }
      setMarks(m);
      refreshMarkUI();
    });
  }

  var readBtn = document.getElementById("markReadBtn");
  if (readBtn && current) {
    readBtn.addEventListener("click", function () {
      var m = getMarks();
      if (m[current]) {
        delete m[current];
        toast("Отметка снята");
      } else {
        m[current] = Date.now();
        toast("Отмечено как прочитанное");
      }
      setMarks(m);
      refreshMarkUI();
      readBtn.classList.toggle("is-on", !!getMarks()[current]);
    });
  }
  refreshMarkUI();

  /* ——— Поиск по страницам ——— */
  var search = document.getElementById("search");
  var results = document.getElementById("searchResults");

  function normalize(s) {
    return (s || "").toLowerCase().replace(/ё/g, "е");
  }

  function renderResults(list) {
    if (!results) return;
    results.innerHTML = "";
    if (!list.length) {
      var li = document.createElement("li");
      li.className = "empty";
      li.textContent = "Ничего не найдено";
      results.appendChild(li);
      results.hidden = false;
      return;
    }
    list.forEach(function (p) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = p.id + ".html";
      a.innerHTML = '<span class="r-title">' + p.title + '</span><span class="r-sub">' + (p.sub || "") + "</span>";
      li.appendChild(a);
      results.appendChild(li);
    });
    results.hidden = false;
  }

  if (search) {
    search.addEventListener("input", function () {
      var q = normalize(search.value.trim());
      if (q.length < 2) { results.hidden = true; return; }
      var list = PAGES.filter(function (p) {
        return normalize(p.title + " " + (p.sub || "") + " " + (p.keywords || "") + " " + (p.text || "")).indexOf(q) > -1;
      }).slice(0, 8);
      renderResults(list);
    });

    search.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        var first = results.querySelector("a");
        if (first) window.location.href = first.getAttribute("href");
      }
      if (e.key === "Escape") { results.hidden = true; search.blur(); }
    });

    document.addEventListener("click", function (e) {
      if (!results.contains(e.target) && e.target !== search) results.hidden = true;
    });
  }

  /* ——— Навигация клавишами ——— */
  document.addEventListener("keydown", function (e) {
    var tag = (e.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea" || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      var link = document.querySelector(".pager a." + (e.key === "ArrowLeft" ? "prev" : "next"));
      if (link) { e.preventDefault(); window.location.href = link.getAttribute("href"); }
    }
  });

  /* ——— Печать и копирование ссылки ——— */
  var printBtn = document.getElementById("printBtn");
  if (printBtn) {
    printBtn.addEventListener("click", function () { window.print(); });
  }

  var copyBtn = document.getElementById("copyBtn");
  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var url = window.location.href;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(
          function () { toast("Ссылка скопирована"); },
          function () { toast(url); }
        );
      } else {
        toast(url);
      }
    });
  }

  /* ——— Кнопка «наверх» ——— */
  var topBtn = document.getElementById("topBtn");
  if (topBtn) {
    window.addEventListener("scroll", function () {
      topBtn.classList.toggle("show", window.pageYOffset > 700);
    }, { passive: true });
    topBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ——— Всплывающие сообщения ——— */
  var toastEl = null;
  var toastTimer = null;

  function toast(text) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "toast";
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = text;
    requestAnimationFrame(function () { toastEl.classList.add("show"); });
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 1900);
  }

  /* ——— Раскрытие разделов боковой панели ——— */
  document.querySelectorAll("[data-collapse]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var target = document.getElementById(btn.getAttribute("data-collapse"));
      if (!target) return;
      var open = target.style.display !== "none";
      target.style.display = open ? "none" : "";
      btn.setAttribute("aria-expanded", String(!open));
    });
  });
})();
