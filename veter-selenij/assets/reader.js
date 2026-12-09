(function () {
  "use strict";

  var STORAGE_PREFIX = "mh_veter_selenij_v1_";
  var KEYS = {
    theme: STORAGE_PREFIX + "theme",
    fontSize: STORAGE_PREFIX + "font_size",
    bilingual: STORAGE_PREFIX + "bilingual",
    bookmarks: STORAGE_PREFIX + "bookmarks",
    readPages: STORAGE_PREFIX + "read_pages",
    lastPage: STORAGE_PREFIX + "last_page"
  };

  var FONT_SIZES = ["sm", "md", "lg", "xl"];
  var THEMES = ["paper", "sepia", "night"];
  var THEME_LABELS = {
    paper: "Бумага",
    sepia: "Сепия",
    night: "Ночь"
  };

  /* Полный маршрут чтения (27 страниц книги) */
  var BOOK_PAGES = [
    { file: "posvyashchenie.html", num: "·", title: "Посвящение Висенте Алейксандре", orig: "Dedicatoria a Vicente Aleixandre" },
    { file: "01-elegiya-pervaya.html", num: "01", title: "Элегия первая", orig: "Elegía primera" },
    { file: "02-sidya-nad-pavshimi.html", num: "02", title: "Сидя среди павших", orig: "Sentado sobre los muertos" },
    { file: "03-veter-selenij.html", num: "03", title: "Ветер селений несёт меня", orig: "Vientos del pueblo me llevan" },
    { file: "04-malchik-pahar.html", num: "04", title: "Мальчик-пахарь", orig: "El niño yuntero" },
    { file: "05-trusy.html", num: "05", title: "Трусы", orig: "Los cobardes" },
    { file: "06-elegiya-vtoraya.html", num: "06", title: "Элегия вторая", orig: "Elegía segunda" },
    { file: "07-nasha-yunost.html", num: "07", title: "Наша юность не умирает", orig: "Nuestra juventud no muere" },
    { file: "08-zovu-yunost.html", num: "08", title: "Зову молодёжь", orig: "Llamo a la juventud" },
    { file: "09-uslysh-etot-golos.html", num: "09", title: "Примите этот голос", orig: "Recoged esta voz" },
    { file: "10-rosario-dinamitera.html", num: "10", title: "Росарио, динамитчица", orig: "Rosario, dinamitera" },
    { file: "11-podenshchiki.html", num: "11", title: "Подёнщики", orig: "Jornaleros" },
    { file: "12-interbrigadovcu.html", num: "12", title: "Интернациональному солдату", orig: "Al soldado internacional caído en España" },
    { file: "13-sborshchiki-oliv.html", num: "13", title: "Сборщики олив", orig: "Aceituneros" },
    { file: "14-videnie-sevili.html", num: "14", title: "Видение Севильи", orig: "Visión de Sevilla" },
    { file: "15-pepelnyj-mussolini.html", num: "15", title: "Пепельный Муссолини", orig: "Ceniciento Mussolini" },
    { file: "16-ruki.html", num: "16", title: "Руки", orig: "Las manos" },
    { file: "17-pot.html", num: "17", title: "Пот", orig: "El sudor" },
    { file: "18-klyatva-radosti.html", num: "18", title: "Клятва радости", orig: "Juramento de la alegría" },
    { file: "19-pervoe-maya.html", num: "19", title: "Первое мая 1937", orig: "Primero de mayo de 1937" },
    { file: "20-pozhar.html", num: "20", title: "Пожар", orig: "El incendio" },
    { file: "21-pesnya-zhenatogo-soldata.html", num: "21", title: "Песня женатого солдата", orig: "Canción del esposo soldado" },
    { file: "22-krestyanin-ispanii.html", num: "22", title: "Крестьянин Испании", orig: "Campesino de España" },
    { file: "23-pasionariya.html", num: "23", title: "Пасионария", orig: "Pasionaria" },
    { file: "24-euskadi.html", num: "24", title: "Эускади", orig: "Euzkadi" },
    { file: "25-sila-mansanaresa.html", num: "25", title: "Сила Мансанареса", orig: "Fuerza del Manzanares" },
    { file: "posleslovie.html", num: "§", title: "Послесловие: судьба книги", orig: "Epílogo" }
  ];

  function storageGet(key, fallback) {
    try {
      var val = localStorage.getItem(key);
      return val !== null ? val : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function storageSet(key, val) {
    try {
      localStorage.setItem(key, val);
    } catch (e) {
      /* игнорируем ограничения приватного режима */
    }
  }

  function getList(key) {
    try {
      var raw = localStorage.getItem(key);
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function setList(key, list) {
    storageSet(key, JSON.stringify(list));
  }

  function currentPageFile() {
    var attr = document.body.getAttribute("data-page");
    if (attr) return attr;
    var path = window.location.pathname || "";
    var name = path.split("/").pop();
    return name || "index.html";
  }

  /* Всплывающее уведомление */
  var toastEl = null;
  var toastTimer = null;

  function showToast(message) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "toast";
      toastEl.setAttribute("role", "status");
      toastEl.setAttribute("aria-live", "polite");
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("is-visible");
    }, 2000);
  }

  /* Тема оформления */
  function applyTheme(theme) {
    if (THEMES.indexOf(theme) === -1) theme = "paper";
    document.documentElement.setAttribute("data-theme", theme);
    storageSet(KEYS.theme, theme);

    var buttons = document.querySelectorAll("[data-set-theme]");
    for (var i = 0; i < buttons.length; i++) {
      var btn = buttons[i];
      var active = btn.getAttribute("data-set-theme") === theme;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    }
  }

  function cycleTheme() {
    var current = document.documentElement.getAttribute("data-theme") || "paper";
    var next = THEMES[(THEMES.indexOf(current) + 1) % THEMES.length];
    applyTheme(next);
    showToast("Тема: " + THEME_LABELS[next]);
  }

  /* Размер шрифта */
  function applyFontSize(size) {
    if (FONT_SIZES.indexOf(size) === -1) size = "md";
    document.documentElement.setAttribute("data-font-size", size);
    storageSet(KEYS.fontSize, size);
  }

  function stepFontSize(delta) {
    var current = document.documentElement.getAttribute("data-font-size") || "md";
    var idx = FONT_SIZES.indexOf(current);
    if (idx === -1) idx = 1;
    var nextIdx = Math.max(0, Math.min(FONT_SIZES.length - 1, idx + delta));
    applyFontSize(FONT_SIZES[nextIdx]);
    var labels = ["Мелкий шрифт", "Обычный шрифт", "Крупный шрифт", "Очень крупный шрифт"];
    showToast(labels[nextIdx]);
  }

  /* Режим чтения стиха: Русский / С оригиналом */
  function applyBilingual(enabled) {
    document.body.classList.toggle("mode-bilingual", !!enabled);
    storageSet(KEYS.bilingual, enabled ? "1" : "0");

    var btns = document.querySelectorAll("[data-poem-mode]");
    for (var i = 0; i < btns.length; i++) {
      var mode = btns[i].getAttribute("data-poem-mode");
      var isActive = (mode === "bilingual") === !!enabled;
      btns[i].classList.toggle("is-active", isActive);
      btns[i].setAttribute("aria-pressed", isActive ? "true" : "false");
    }
  }

  /* Закладки и прочитанные страницы */
  function isBookmarked(file) {
    return getList(KEYS.bookmarks).indexOf(file) !== -1;
  }

  function toggleBookmark(file) {
    var list = getList(KEYS.bookmarks);
    var idx = list.indexOf(file);
    var added = false;
    if (idx === -1) {
      list.push(file);
      added = true;
    } else {
      list.splice(idx, 1);
    }
    setList(KEYS.bookmarks, list);
    updateBookmarkUI();
    renderDrawerContent();
    showToast(added ? "Страница добавлена в закладки" : "Закладка снята");
  }

  function markPageRead(file) {
    var isBookPage = BOOK_PAGES.some(function (p) { return p.file === file; });
    if (!isBookPage) return;

    storageSet(KEYS.lastPage, file);

    var read = getList(KEYS.readPages);
    if (read.indexOf(file) === -1) {
      read.push(file);
      setList(KEYS.readPages, read);
    }
  }

  function updateBookmarkUI() {
    var file = currentPageFile();
    var bookmarks = getList(KEYS.bookmarks);
    var active = bookmarks.indexOf(file) !== -1;

    var btn = document.querySelector("[data-action='toggle-bookmark']");
    if (btn) {
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
      btn.setAttribute("title", active ? "Убрать закладку (B)" : "Поставить закладку (B)");
    }

    var badge = document.querySelector("[data-bookmark-count]");
    if (badge) {
      badge.textContent = bookmarks.length > 0 ? String(bookmarks.length) : "";
    }
  }

  /* Выдвижная панель «Содержание / Закладки» */
  var drawerEl = null;
  var backdropEl = null;
  var activeDrawerTab = "toc";

  function buildDrawer() {
    if (drawerEl) return;

    backdropEl = document.createElement("div");
    backdropEl.className = "drawer-backdrop";
    backdropEl.addEventListener("click", closeDrawer);

    drawerEl = document.createElement("aside");
    drawerEl.className = "drawer";
    drawerEl.setAttribute("aria-label", "Навигация по книге");
    drawerEl.innerHTML =
      '<div class="drawer__header">' +
        '<div class="drawer__tabs" role="tablist">' +
          '<button type="button" class="drawer__tab is-active" data-drawer-tab="toc">Содержание</button>' +
          '<button type="button" class="drawer__tab" data-drawer-tab="bookmarks">Закладки</button>' +
        '</div>' +
        '<button type="button" class="drawer__close" aria-label="Закрыть">&times;</button>' +
      '</div>' +
      '<div class="drawer__body" id="drawer-body"></div>' +
      '<div class="drawer__footer" id="drawer-footer"></div>';

    document.body.appendChild(backdropEl);
    document.body.appendChild(drawerEl);

    drawerEl.querySelector(".drawer__close").addEventListener("click", closeDrawer);
    var tabs = drawerEl.querySelectorAll("[data-drawer-tab]");
    for (var i = 0; i < tabs.length; i++) {
      tabs[i].addEventListener("click", function () {
        activeDrawerTab = this.getAttribute("data-drawer-tab");
        updateDrawerTabs();
        renderDrawerContent();
      });
    }
  }

  function updateDrawerTabs() {
    if (!drawerEl) return;
    var tabs = drawerEl.querySelectorAll("[data-drawer-tab]");
    for (var i = 0; i < tabs.length; i++) {
      var isAct = tabs[i].getAttribute("data-drawer-tab") === activeDrawerTab;
      tabs[i].classList.toggle("is-active", isAct);
    }
  }

  function renderDrawerContent() {
    if (!drawerEl) return;
    var body = drawerEl.querySelector("#drawer-body");
    var footer = drawerEl.querySelector("#drawer-footer");
    var cur = currentPageFile();
    var bookmarks = getList(KEYS.bookmarks);
    var read = getList(KEYS.readPages);

    if (activeDrawerTab === "toc") {
      var html = '<ul class="drawer-list">';
      html += '<li class="drawer-item' + (cur === "index.html" ? " is-current" : "") + '">' +
        '<a href="index.html"><span class="drawer-item__main"><span class="drawer-item__num">⌂</span><span>Оглавление</span></span></a></li>';

      for (var i = 0; i < BOOK_PAGES.length; i++) {
        var p = BOOK_PAGES[i];
        var flags = "";
        if (bookmarks.indexOf(p.file) !== -1) flags += '<span title="В закладках">★</span>';
        if (read.indexOf(p.file) !== -1) flags += '<span title="Прочитано">✓</span>';

        html += '<li class="drawer-item' + (cur === p.file ? " is-current" : "") + '">' +
          '<a href="' + p.file + '">' +
            '<span class="drawer-item__main"><span class="drawer-item__num">' + p.num + '</span><span>' + p.title + '</span></span>' +
            '<span class="drawer-item__flags">' + flags + '</span>' +
          '</a></li>';
      }

      html += '<li class="drawer-item' + (cur === "slovar.html" ? " is-current" : "") + '">' +
        '<a href="slovar.html"><span class="drawer-item__main"><span class="drawer-item__num">А–Я</span><span>Лица, образы и места</span></span></a></li>';
      html += '<li class="drawer-item' + (cur === "o-knige.html" ? " is-current" : "") + '">' +
        '<a href="o-knige.html"><span class="drawer-item__main"><span class="drawer-item__num">i</span><span>О книге и поэте</span></span></a></li>';
      html += '</ul>';
      body.innerHTML = html;
    } else {
      if (bookmarks.length === 0) {
        body.innerHTML =
          '<div class="drawer-empty">Закладок пока нет.<br><br>Нажмите значок закладки в верхней панели или клавишу <span class="kbd">B</span> на любом стихотворении, чтобы быстро вернуться к нему позже.</div>';
      } else {
        var bHtml = '<ul class="drawer-list">';
        for (var j = 0; j < BOOK_PAGES.length; j++) {
          var item = BOOK_PAGES[j];
          if (bookmarks.indexOf(item.file) !== -1) {
            bHtml += '<li class="drawer-item' + (cur === item.file ? " is-current" : "") + '">' +
              '<a href="' + item.file + '">' +
                '<span class="drawer-item__main"><span class="drawer-item__num">' + item.num + '</span><span>' + item.title + '</span></span>' +
                '<span class="drawer-item__flags">★</span>' +
              '</a></li>';
          }
        }
        bHtml += '</ul>';
        body.innerHTML = bHtml;
      }
    }

    footer.innerHTML =
      '<span>Прочитано: ' + read.length + ' из ' + BOOK_PAGES.length + '</span>' +
      '<span>Закладок: ' + bookmarks.length + '</span>';
  }

  function openDrawer(tab) {
    buildDrawer();
    if (tab) activeDrawerTab = tab;
    updateDrawerTabs();
    renderDrawerContent();
    backdropEl.classList.add("is-open");
    drawerEl.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function closeDrawer() {
    if (!drawerEl) return;
    backdropEl.classList.remove("is-open");
    drawerEl.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  /* Прогресс прокрутки и умное скрытие панели */
  function initScrollChrome() {
    var bar = document.getElementById("reading-progress-bar");
    var topbar = document.querySelector(".topbar");
    var lastY = window.scrollY || 0;
    var ticking = false;

    function update() {
      var y = window.scrollY || 0;
      var docHeight = document.documentElement.scrollHeight - window.innerHeight;
      var pct = docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0;
      if (bar) {
        bar.style.width = pct.toFixed(1) + "%";
      }

      if (topbar && document.body.getAttribute("data-page") !== "index.html") {
        if (y > 140 && y > lastY + 8) {
          topbar.classList.add("is-hidden");
        } else if (y < lastY - 6 || y < 80) {
          topbar.classList.remove("is-hidden");
        }
      }
      lastY = y;
      ticking = false;
    }

    window.addEventListener("scroll", function () {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    }, { passive: true });
    update();
  }

  /* Оглавление: прогресс, «Продолжить чтение», поиск и фильтр */
  function initTocPage() {
    var read = getList(KEYS.readPages);
    var bookmarks = getList(KEYS.bookmarks);
    var last = storageGet(KEYS.lastPage, "");

    /* Отметки прочитанного и закладок в списке */
    var items = document.querySelectorAll(".toc-item[data-file]");
    for (var i = 0; i < items.length; i++) {
      var file = items[i].getAttribute("data-file");
      var slot = items[i].querySelector(".toc-status");
      if (!slot) continue;
      var marks = [];
      if (bookmarks.indexOf(file) !== -1) marks.push("★ закладка");
      if (read.indexOf(file) !== -1) marks.push("✓ прочитано");
      slot.textContent = marks.join(" · ");
    }

    /* Плашка «Продолжить чтение» */
    var resumeCard = document.getElementById("resume-card");
    if (resumeCard && (last || read.length > 0)) {
      var target = BOOK_PAGES.filter(function (p) { return p.file === last; })[0];
      if (target) {
        var titleEl = document.getElementById("resume-title");
        var statsEl = document.getElementById("resume-stats");
        var linkEl = document.getElementById("resume-link");
        if (titleEl) titleEl.textContent = target.title;
        if (statsEl) {
          statsEl.textContent = "Прочитано " + read.length + " из " + BOOK_PAGES.length + " страниц" +
            (bookmarks.length ? " · Закладок: " + bookmarks.length : "");
        }
        if (linkEl) linkEl.setAttribute("href", target.file);
        resumeCard.classList.add("is-visible");
      }
    }

    /* Поиск и фильтр */
    var searchInput = document.getElementById("toc-search");
    var filterBtns = document.querySelectorAll("[data-filter]");
    var emptyBox = document.getElementById("toc-empty");
    var currentFilter = "all";

    function applyFilter() {
      var q = searchInput ? searchInput.value.trim().toLowerCase() : "";
      var visibleCount = 0;

      for (var j = 0; j < items.length; j++) {
        var el = items[j];
        var hay = (el.textContent || "").toLowerCase();
        var cat = el.getAttribute("data-category") || "";
        var matchText = !q || hay.indexOf(q) !== -1;
        var matchCat = currentFilter === "all" || cat === currentFilter;
        var show = matchText && matchCat;
        el.classList.toggle("is-hidden", !show);
        if (show) visibleCount++;
      }

      /* Скрыть пустые секции */
      var sections = document.querySelectorAll(".toc-section");
      for (var k = 0; k < sections.length; k++) {
        var anyVisible = sections[k].querySelector(".toc-item:not(.is-hidden)");
        sections[k].style.display = anyVisible ? "" : "none";
      }

      if (emptyBox) {
        emptyBox.classList.toggle("is-visible", visibleCount === 0);
      }
    }

    if (searchInput) {
      searchInput.addEventListener("input", applyFilter);
    }

    for (var b = 0; b < filterBtns.length; b++) {
      filterBtns[b].addEventListener("click", function () {
        currentFilter = this.getAttribute("data-filter") || "all";
        for (var x = 0; x < filterBtns.length; x++) {
          filterBtns[x].classList.toggle("is-active", filterBtns[x] === this);
        }
        applyFilter();
      });
    }
  }

  /* Поиск на странице словаря */
  function initGlossaryPage() {
    var searchInput = document.getElementById("glossary-search");
    if (!searchInput) return;

    var cards = document.querySelectorAll(".glossary-card");
    var groups = document.querySelectorAll(".glossary-group");

    searchInput.addEventListener("input", function () {
      var q = searchInput.value.trim().toLowerCase();
      for (var i = 0; i < cards.length; i++) {
        var match = !q || (cards[i].textContent || "").toLowerCase().indexOf(q) !== -1;
        cards[i].style.display = match ? "" : "none";
      }
      for (var g = 0; g < groups.length; g++) {
        var hasVisible = false;
        var groupCards = groups[g].querySelectorAll(".glossary-card");
        for (var c = 0; c < groupCards.length; c++) {
          if (groupCards[c].style.display !== "none") {
            hasVisible = true;
            break;
          }
        }
        groups[g].style.display = hasVisible ? "" : "none";
      }
    });
  }

  /* Горячие клавиши */
  function initKeyboard() {
    document.addEventListener("keydown", function (e) {
      var tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : "";
      if (tag === "input" || tag === "textarea" || e.ctrlKey || e.metaKey || e.altKey) return;

      if (e.key === "Escape") {
        closeDrawer();
        return;
      }

      if (e.key === "ArrowLeft") {
        var prev = document.querySelector("a[rel='prev']");
        if (prev) window.location.href = prev.getAttribute("href");
      } else if (e.key === "ArrowRight") {
        var next = document.querySelector("a[rel='next']");
        if (next) window.location.href = next.getAttribute("href");
      } else if (e.key === "b" || e.key === "B" || e.key === "и" || e.key === "И") {
        var file = currentPageFile();
        if (BOOK_PAGES.some(function (p) { return p.file === file; })) {
          toggleBookmark(file);
        }
      } else if (e.key === "t" || e.key === "T" || e.key === "е" || e.key === "Е") {
        cycleTheme();
      } else if (e.key === "m" || e.key === "M" || e.key === "ь" || e.key === "Ь") {
        if (drawerEl && drawerEl.classList.contains("is-open")) {
          closeDrawer();
        } else {
          openDrawer("toc");
        }
      }
    });
  }

  /* Привязка кнопок в панели */
  function bindControls() {
    var themeBtns = document.querySelectorAll("[data-set-theme]");
    for (var i = 0; i < themeBtns.length; i++) {
      themeBtns[i].addEventListener("click", function () {
        var t = this.getAttribute("data-set-theme");
        applyTheme(t);
        showToast("Тема: " + THEME_LABELS[t]);
      });
    }

    var decBtn = document.querySelector("[data-action='font-dec']");
    if (decBtn) decBtn.addEventListener("click", function () { stepFontSize(-1); });

    var incBtn = document.querySelector("[data-action='font-inc']");
    if (incBtn) incBtn.addEventListener("click", function () { stepFontSize(1); });

    var bmBtn = document.querySelector("[data-action='toggle-bookmark']");
    if (bmBtn) {
      bmBtn.addEventListener("click", function () {
        toggleBookmark(currentPageFile());
      });
    }

    var tocBtn = document.querySelector("[data-action='open-toc']");
    if (tocBtn) {
      tocBtn.addEventListener("click", function () { openDrawer("toc"); });
    }

    var bmDrawerBtn = document.querySelector("[data-action='open-bookmarks']");
    if (bmDrawerBtn) {
      bmDrawerBtn.addEventListener("click", function () { openDrawer("bookmarks"); });
    }

    var modeBtns = document.querySelectorAll("[data-poem-mode]");
    for (var m = 0; m < modeBtns.length; m++) {
      modeBtns[m].addEventListener("click", function () {
        var mode = this.getAttribute("data-poem-mode");
        applyBilingual(mode === "bilingual");
      });
    }
  }

  /* Инициализация */
  function init() {
    applyTheme(storageGet(KEYS.theme, "paper"));
    applyFontSize(storageGet(KEYS.fontSize, "md"));

    if (document.querySelector(".poem-body")) {
      applyBilingual(storageGet(KEYS.bilingual, "0") === "1");
    }

    var cur = currentPageFile();
    markPageRead(cur);
    updateBookmarkUI();
    bindControls();
    initScrollChrome();
    initKeyboard();

    if (cur === "index.html") {
      initTocPage();
    } else if (cur === "slovar.html") {
      initGlossaryPage();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
