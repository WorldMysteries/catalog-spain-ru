/* ==========================================================================
   Лопе де Вега — «Учитель танцев»
   Логика читалки: темы, шрифт, прогресс, закладки, оглавление и сноски
   ========================================================================== */

(function () {
  "use strict";

  var BOOK_PAGES = [
    { file: "index.html", title: "Оглавление", short: "Главная", group: "nav", countable: false },
    { file: "deistvie-1-gostinitsa.html", title: "Глава 1. Гостиница в Туделе: дерзкий замысел", short: "1. Гостиница в Туделе", group: "act1", countable: true },
    { file: "deistvie-1-dom-alberigo.html", title: "Глава 2. Дом Альбериго: ниццарда и гальярда", short: "2. Дом Альбериго", group: "act1", countable: true },
    { file: "deistvie-1-vandalino.html", title: "Глава 3. Футляр с запиской и тайна Вандалино", short: "3. Тайна Вандалино", group: "act1", countable: true },
    { file: "deistvie-2-urok.html", title: "Глава 4. Первый урок: язык танца и признание", short: "4. Первый урок танцев", group: "act2", countable: true },
    { file: "deistvie-2-balkon.html", title: "Глава 5. Ночь под балконом и подмена писем", short: "5. Ночь под балконом", group: "act2", countable: true },
    { file: "deistvie-2-rytsar.html", title: "Глава 6. Старый слуга и честь идальго", short: "6. Старый слуга и честь", group: "act2", countable: true },
    { file: "deistvie-3-groza.html", title: "Глава 7. Узел ревности и угроза позора", short: "7. Узел ревности", group: "act3", countable: true },
    { file: "deistvie-3-khitrost.html", title: "Глава 8. Хитрость Флорелы и испытание жениха", short: "8. Хитрость Флорелы", group: "act3", countable: true },
    { file: "deistvie-3-final.html", title: "Глава 9. Две свадьбы и торжество танца", short: "9. Две свадьбы", group: "act3", countable: true },
    { file: "posleslovie.html", title: "Послесловие. Судьба комедии от 1594 года до сцены", short: "Послесловие", group: "ref", countable: true },
    { file: "personazhi.html", title: "Словарь героев, мест и танцев", short: "Герои, места и танцы", group: "ref", countable: false }
  ];

  var GROUPS = [
    { id: "act1", label: "Действие первое" },
    { id: "act2", label: "Действие второе" },
    { id: "act3", label: "Действие третье" },
    { id: "ref", label: "Послесловие и справочник" }
  ];

  var KEYS = {
    theme: "lope_ud_theme",
    size: "lope_ud_size",
    leading: "lope_ud_leading",
    read: "lope_ud_read",
    bookmarks: "lope_ud_bookmarks",
    last: "lope_ud_last"
  };

  function getCurrentFile() {
    var path = window.location.pathname || "";
    var name = path.split("/").pop();
    if (!name || name === "") return "index.html";
    return name;
  }

  function safeGet(key, fallback) {
    try {
      var val = localStorage.getItem(key);
      return val !== null ? val : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function safeSet(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (e) {}
  }

  function getJSON(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function setJSON(key, data) {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch (e) {}
  }

  var currentFile = getCurrentFile();
  var currentPage = BOOK_PAGES.find(function (p) { return p.file === currentFile; }) || BOOK_PAGES[0];

  /* ------------------------------------------------------------------
     Настройки темы, размера шрифта и межстрочного интервала
     ------------------------------------------------------------------ */
  function applyTheme(theme) {
    var allowed = ["light", "sepia", "dark"];
    var next = allowed.indexOf(theme) >= 0 ? theme : "light";
    if (next === "light") {
      document.documentElement.removeAttribute("data-theme");
    } else {
      document.documentElement.setAttribute("data-theme", next);
    }
    safeSet(KEYS.theme, next);
    document.querySelectorAll("[data-set-theme]").forEach(function (btn) {
      btn.classList.toggle("is-selected", btn.getAttribute("data-set-theme") === next);
    });
  }

  function applyFontSize(size) {
    var clamped = Math.max(15, Math.min(25, Number(size) || 19));
    document.documentElement.style.setProperty("--reader-size", clamped + "px");
    safeSet(KEYS.size, String(clamped));
    var indicator = document.getElementById("font-size-val");
    if (indicator) indicator.textContent = clamped + " пт";
  }

  function applyLeading(leading) {
    var val = Number(leading) || 1.78;
    val = Math.max(1.5, Math.min(2.05, Math.round(val * 100) / 100));
    document.documentElement.style.setProperty("--reader-leading", String(val));
    safeSet(KEYS.leading, String(val));
    var indicator = document.getElementById("leading-val");
    if (indicator) indicator.textContent = val.toFixed(2);
  }

  // Применяем сохранённые настройки сразу
  applyTheme(safeGet(KEYS.theme, "light"));
  applyFontSize(safeGet(KEYS.size, "19"));
  applyLeading(safeGet(KEYS.leading, "1.78"));

  /* ------------------------------------------------------------------
     Прочитанные страницы и последний визит
     ------------------------------------------------------------------ */
  function getReadList() {
    var list = getJSON(KEYS.read, []);
    return Array.isArray(list) ? list : [];
  }

  function markAsRead(file) {
    var page = BOOK_PAGES.find(function (p) { return p.file === file; });
    if (!page || !page.countable) return;
    var list = getReadList();
    if (list.indexOf(file) === -1) {
      list.push(file);
      setJSON(KEYS.read, list);
    }
  }

  function getProgressStats() {
    var countable = BOOK_PAGES.filter(function (p) { return p.countable; });
    var read = getReadList().filter(function (f) {
      return countable.some(function (p) { return p.file === f; });
    });
    return {
      done: read.length,
      total: countable.length,
      pct: countable.length ? Math.round((read.length / countable.length) * 100) : 0,
      readSet: read
    };
  }

  if (currentPage.countable) {
    markAsRead(currentFile);
    setJSON(KEYS.last, {
      file: currentFile,
      title: currentPage.title,
      short: currentPage.short,
      time: Date.now()
    });
  }

  /* ------------------------------------------------------------------
     Закладки
     ------------------------------------------------------------------ */
  function getBookmarks() {
    var items = getJSON(KEYS.bookmarks, []);
    return Array.isArray(items) ? items : [];
  }

  function saveBookmarks(items) {
    setJSON(KEYS.bookmarks, items);
  }

  function getScrollPercent() {
    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;
    if (max <= 0) return 0;
    return Math.min(100, Math.max(0, Math.round((window.scrollY / max) * 100)));
  }

  function hasBookmarkForCurrent() {
    return getBookmarks().some(function (b) { return b.file === currentFile; });
  }

  function toggleBookmark() {
    var list = getBookmarks();
    var idx = list.findIndex(function (b) { return b.file === currentFile; });
    if (idx >= 0) {
      list.splice(idx, 1);
      saveBookmarks(list);
      showToast("Закладка снята");
    } else {
      var pct = getScrollPercent();
      list.unshift({
        file: currentFile,
        title: currentPage.title,
        short: currentPage.short,
        pct: pct,
        savedAt: new Date().toLocaleDateString("ru-RU", { day: "numeric", month: "short" })
      });
      saveBookmarks(list);
      showToast("Закладка сохранена" + (pct > 3 ? " (" + pct + "% страницы)" : ""));
    }
    syncBookmarkUI();
    renderBookmarksBox();
  }

  function syncBookmarkUI() {
    var btn = document.getElementById("btn-bookmark");
    if (!btn) return;
    var active = hasBookmarkForCurrent();
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", active ? "true" : "false");
    var label = btn.querySelector(".btn-label");
    if (label) label.textContent = active ? "В закладках" : "Закладка";
  }

  /* ------------------------------------------------------------------
     Тост-уведомление
     ------------------------------------------------------------------ */
  var toastTimer = null;
  function showToast(msg) {
    var el = document.getElementById("reader-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "reader-toast";
      el.className = "toast";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove("is-visible");
    }, 2200);
  }

  /* ------------------------------------------------------------------
     Построение единой шапки, панели настроек и выдвижного оглавления
     ------------------------------------------------------------------ */
  function buildChrome() {
    // 1. Полоса прогресса прокрутки
    var track = document.createElement("div");
    track.className = "progress-track";
    track.innerHTML = '<div class="progress-bar" id="scroll-progress"></div>';
    document.body.insertBefore(track, document.body.firstChild);

    // 2. Шапка
    var header = document.createElement("header");
    header.className = "site-header";
    var isHome = currentFile === "index.html";
    header.innerHTML =
      '<div class="header-inner">' +
        '<div style="display:flex;align-items:center;gap:10px;min-width:0;">' +
          '<button type="button" class="ctrl-btn" id="btn-toc" aria-label="Открыть оглавление" aria-expanded="false" aria-controls="toc-drawer">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="15" y2="18"/></svg>' +
            '<span class="btn-label">Оглавление</span>' +
          '</button>' +
          '<a class="brand-link" href="index.html">' +
            '<span class="brand-title">Учитель танцев</span>' +
            '<span class="brand-author">Лопе де Вега</span>' +
          '</a>' +
        '</div>' +
        '<div class="header-controls">' +
          (!isHome
            ? '<button type="button" class="ctrl-btn" id="btn-bookmark" aria-pressed="false" title="Поставить закладку (клавиша B)">' +
                '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M6 4h12v17l-6-4-6 4V4z"/></svg>' +
                '<span class="btn-label">Закладка</span>' +
              '</button>'
            : '') +
          '<button type="button" class="ctrl-btn" id="btn-settings" aria-expanded="false" aria-controls="settings-popover" title="Вид и шрифт">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2.2" fill="currentColor"/><circle cx="15" cy="17" r="2.2" fill="currentColor"/></svg>' +
            '<span class="btn-label">Шрифт и тема</span>' +
          '</button>' +
        '</div>' +
      '</div>';
    document.body.insertBefore(header, track.nextSibling);

    // 3. Панель настроек
    var pop = document.createElement("aside");
    pop.id = "settings-popover";
    pop.className = "settings-popover";
    pop.setAttribute("aria-label", "Настройки чтения");
    pop.innerHTML =
      '<div class="settings-group">' +
        '<div class="settings-label"><span>Оформление</span></div>' +
        '<div class="theme-switch">' +
          '<button type="button" class="theme-opt" data-set-theme="light">Бумага</button>' +
          '<button type="button" class="theme-opt" data-set-theme="sepia">Сепия</button>' +
          '<button type="button" class="theme-opt" data-set-theme="dark">Ночь</button>' +
        '</div>' +
      '</div>' +
      '<div class="settings-group">' +
        '<div class="settings-label"><span>Размер шрифта</span><span id="font-size-val"></span></div>' +
        '<div class="stepper-row">' +
          '<button type="button" class="ctrl-btn" id="font-dec" aria-label="Уменьшить шрифт">A−</button>' +
          '<button type="button" class="ctrl-btn" id="font-reset" aria-label="Сбросить размер">Сброс</button>' +
          '<button type="button" class="ctrl-btn" id="font-inc" aria-label="Увеличить шрифт">A+</button>' +
        '</div>' +
      '</div>' +
      '<div class="settings-group">' +
        '<div class="settings-label"><span>Межстрочный интервал</span><span id="leading-val"></span></div>' +
        '<div class="stepper-row">' +
          '<button type="button" class="ctrl-btn" id="lead-dec">Плотнее</button>' +
          '<button type="button" class="ctrl-btn" id="lead-inc">Свободнее</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(pop);

    // 4. Выдвижное оглавление
    var backdrop = document.createElement("div");
    backdrop.className = "drawer-backdrop";
    backdrop.id = "drawer-backdrop";
    document.body.appendChild(backdrop);

    var stats = getProgressStats();
    var drawer = document.createElement("nav");
    drawer.id = "toc-drawer";
    drawer.className = "toc-drawer";
    drawer.setAttribute("aria-label", "Оглавление книги");

    var groupsHtml =
      '<div class="drawer-progress">' +
        '<div>Прочитано разделов: <strong>' + stats.done + ' из ' + stats.total + '</strong> (' + stats.pct + '%)</div>' +
        '<div class="drawer-progress-bar"><div class="drawer-progress-fill" style="width:' + stats.pct + '%"></div></div>' +
      '</div>' +
      '<ul class="drawer-list">' +
        '<li><a href="index.html" class="' + (currentFile === "index.html" ? "is-current" : "") + '"><span>Обложка и оглавление</span><span class="read-dot"></span></a></li>' +
      '</ul>';

    GROUPS.forEach(function (g) {
      var pages = BOOK_PAGES.filter(function (p) { return p.group === g.id; });
      groupsHtml += '<div class="drawer-group-title">' + g.label + '</div><ul class="drawer-list">';
      pages.forEach(function (p) {
        var cls = [];
        if (p.file === currentFile) cls.push("is-current");
        if (stats.readSet.indexOf(p.file) >= 0) cls.push("is-read");
        groupsHtml +=
          '<li><a href="' + p.file + '" class="' + cls.join(" ") + '">' +
            '<span>' + p.short + '</span><span class="read-dot" title="' + (stats.readSet.indexOf(p.file) >= 0 ? "Прочитано" : "") + '"></span>' +
          '</a></li>';
      });
      groupsHtml += '</ul>';
    });

    drawer.innerHTML =
      '<div class="drawer-head">' +
        '<h2>Оглавление</h2>' +
        '<button type="button" class="ctrl-btn" id="btn-toc-close" aria-label="Закрыть оглавление">✕</button>' +
      '</div>' +
      '<div class="drawer-body">' + groupsHtml + '</div>';
    document.body.appendChild(drawer);

    // Обновим индикаторы настроек
    applyTheme(safeGet(KEYS.theme, "light"));
    applyFontSize(safeGet(KEYS.size, "19"));
    applyLeading(safeGet(KEYS.leading, "1.78"));
    syncBookmarkUI();

    bindChromeEvents(pop, drawer, backdrop);
  }

  function bindChromeEvents(pop, drawer, backdrop) {
    var btnToc = document.getElementById("btn-toc");
    var btnTocClose = document.getElementById("btn-toc-close");
    var btnSettings = document.getElementById("btn-settings");
    var btnBookmark = document.getElementById("btn-bookmark");

    function openDrawer() {
      drawer.classList.add("is-open");
      backdrop.classList.add("is-open");
      btnToc.setAttribute("aria-expanded", "true");
      pop.classList.remove("is-open");
      btnSettings.setAttribute("aria-expanded", "false");
    }

    function closeDrawer() {
      drawer.classList.remove("is-open");
      backdrop.classList.remove("is-open");
      btnToc.setAttribute("aria-expanded", "false");
    }

    btnToc.addEventListener("click", function () {
      if (drawer.classList.contains("is-open")) closeDrawer();
      else openDrawer();
    });

    btnTocClose.addEventListener("click", closeDrawer);
    backdrop.addEventListener("click", closeDrawer);

    btnSettings.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = !pop.classList.contains("is-open");
      pop.classList.toggle("is-open", open);
      btnSettings.setAttribute("aria-expanded", open ? "true" : "false");
    });

    pop.addEventListener("click", function (e) {
      e.stopPropagation();
    });

    document.addEventListener("click", function () {
      if (pop.classList.contains("is-open")) {
        pop.classList.remove("is-open");
        btnSettings.setAttribute("aria-expanded", "false");
      }
    });

    pop.querySelectorAll("[data-set-theme]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyTheme(btn.getAttribute("data-set-theme"));
      });
    });

    document.getElementById("font-dec").addEventListener("click", function () {
      applyFontSize(Number(safeGet(KEYS.size, "19")) - 1);
    });
    document.getElementById("font-inc").addEventListener("click", function () {
      applyFontSize(Number(safeGet(KEYS.size, "19")) + 1);
    });
    document.getElementById("font-reset").addEventListener("click", function () {
      applyFontSize(19);
      applyLeading(1.78);
      showToast("Настройки текста сброшены");
    });
    document.getElementById("lead-dec").addEventListener("click", function () {
      applyLeading(Number(safeGet(KEYS.leading, "1.78")) - 0.1);
    });
    document.getElementById("lead-inc").addEventListener("click", function () {
      applyLeading(Number(safeGet(KEYS.leading, "1.78")) + 0.1);
    });

    if (btnBookmark) {
      btnBookmark.addEventListener("click", toggleBookmark);
    }

    // Горячие клавиши
    document.addEventListener("keydown", function (e) {
      if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key === "Escape") {
        closeDrawer();
        pop.classList.remove("is-open");
        btnSettings.setAttribute("aria-expanded", "false");
        closeNotePopover();
      } else if (e.key === "ArrowRight") {
        var nextLink = document.querySelector(".pager-link.next");
        if (nextLink) window.location.href = nextLink.getAttribute("href");
      } else if (e.key === "ArrowLeft") {
        var prevLink = document.querySelector(".pager-link.prev");
        if (prevLink) window.location.href = prevLink.getAttribute("href");
      } else if (e.key === "m" || e.key === "M" || e.key === "ь" || e.key === "Ь") {
        if (drawer.classList.contains("is-open")) closeDrawer();
        else openDrawer();
      } else if (e.key === "b" || e.key === "B" || e.key === "и" || e.key === "И") {
        if (btnBookmark) toggleBookmark();
      }
    });
  }

  /* ------------------------------------------------------------------
     Лента прогресса прокрутки и переход по сохранённой позиции закладки
     ------------------------------------------------------------------ */
  function initScrollProgress() {
    var bar = document.getElementById("scroll-progress");
    if (!bar) return;

    function update() {
      var pct = getScrollPercent();
      bar.style.width = pct + "%";
    }

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    update();

    // Восстановление позиции, если перешли из закладки (#pos=45)
    var hash = window.location.hash || "";
    var match = hash.match(/^#pos=(\d{1,3})$/);
    if (match) {
      var targetPct = Math.min(100, Number(match[1]));
      setTimeout(function () {
        var max = document.documentElement.scrollHeight - window.innerHeight;
        if (max > 0) {
          window.scrollTo({ top: Math.round((max * targetPct) / 100), behavior: "smooth" });
        }
      }, 120);
    }
  }

  /* ------------------------------------------------------------------
     Интерактивные сноски к старинным словам и понятиям
     ------------------------------------------------------------------ */
  var notePopover = null;
  var activeTermBtn = null;

  function closeNotePopover() {
    if (notePopover) notePopover.classList.remove("is-open");
    if (activeTermBtn) {
      activeTermBtn.setAttribute("aria-expanded", "false");
      activeTermBtn = null;
    }
  }

  function initFootnotes() {
    var terms = document.querySelectorAll(".term-note");
    if (!terms.length) return;

    notePopover = document.createElement("div");
    notePopover.className = "note-popover";
    notePopover.setAttribute("role", "dialog");
    notePopover.innerHTML =
      '<div class="note-popover-head">' +
        '<span class="note-popover-title" id="note-pop-title"></span>' +
        '<button type="button" class="note-close" aria-label="Закрыть примечание">×</button>' +
      '</div>' +
      '<div id="note-pop-body"></div>';
    document.body.appendChild(notePopover);

    notePopover.querySelector(".note-close").addEventListener("click", closeNotePopover);
    notePopover.addEventListener("click", function (e) { e.stopPropagation(); });
    document.addEventListener("click", closeNotePopover);

    terms.forEach(function (btn) {
      btn.setAttribute("aria-expanded", "false");
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        if (activeTermBtn === btn) {
          closeNotePopover();
          return;
        }
        closeNotePopover();
        activeTermBtn = btn;
        btn.setAttribute("aria-expanded", "true");

        document.getElementById("note-pop-title").textContent =
          btn.getAttribute("data-title") || btn.textContent;
        document.getElementById("note-pop-body").textContent =
          btn.getAttribute("data-note") || "";

        notePopover.classList.add("is-open");

        var rect = btn.getBoundingClientRect();
        var popRect = notePopover.getBoundingClientRect();
        var top = rect.bottom + 8;
        if (top + popRect.height > window.innerHeight - 12) {
          top = Math.max(66, rect.top - popRect.height - 8);
        }
        var left = rect.left;
        if (left + popRect.width > window.innerWidth - 14) {
          left = window.innerWidth - popRect.width - 14;
        }
        left = Math.max(14, left);

        notePopover.style.top = top + "px";
        notePopover.style.left = left + "px";
      });
    });
  }

  /* ------------------------------------------------------------------
     Главная страница: «Продолжить чтение», отметки прочитанного и закладки
     ------------------------------------------------------------------ */
  function renderBookmarksBox() {
    var box = document.getElementById("bookmarks-box");
    var listEl = document.getElementById("bookmarks-list");
    if (!box || !listEl) return;

    var items = getBookmarks();
    if (!items.length) {
      box.classList.remove("is-visible");
      return;
    }

    box.classList.add("is-visible");
    listEl.innerHTML = "";
    items.forEach(function (b, index) {
      var li = document.createElement("li");
      var href = b.file + (b.pct > 3 ? "#pos=" + b.pct : "");
      li.innerHTML =
        '<a href="' + href + '">' + b.title + (b.pct > 3 ? ' — ' + b.pct + '%' : '') + '</a>' +
        '<button type="button" class="bookmark-del" data-del-idx="' + index + '">Удалить</button>';
      listEl.appendChild(li);
    });

    listEl.querySelectorAll("[data-del-idx]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var idx = Number(btn.getAttribute("data-del-idx"));
        var arr = getBookmarks();
        arr.splice(idx, 1);
        saveBookmarks(arr);
        renderBookmarksBox();
        showToast("Закладка удалена");
      });
    });
  }

  function initHomeEnhancements() {
    var stats = getProgressStats();
    var statsEl = document.getElementById("toc-stats");
    if (statsEl) {
      statsEl.textContent = "Прочитано: " + stats.done + " из " + stats.total + " разделов";
    }

    // Отмечаем прочитанные карточки в оглавлении
    document.querySelectorAll(".toc-card a").forEach(function (link) {
      var href = link.getAttribute("href");
      if (stats.readSet.indexOf(href) >= 0) {
        var badge = link.querySelector(".toc-card-badge");
        if (badge) badge.textContent = "✓ Прочитано";
      }
    });

    // Плашка «Продолжить чтение»
    var last = getJSON(KEYS.last, null);
    var strip = document.getElementById("resume-strip");
    if (strip && last && last.file) {
      strip.classList.add("is-visible");
      var titleEl = document.getElementById("resume-title");
      var linkEl = document.getElementById("resume-link");
      if (titleEl) titleEl.textContent = last.title;
      if (linkEl) linkEl.setAttribute("href", last.file);
    }

    renderBookmarksBox();
  }

  /* ------------------------------------------------------------------
     Фильтр словаря героев, мест и танцев (personazhi.html)
     ------------------------------------------------------------------ */
  function initGlossaryFilter() {
    var buttons = document.querySelectorAll("[data-filter]");
    var cards = document.querySelectorAll(".glossary-card");
    if (!buttons.length || !cards.length) return;

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var cat = btn.getAttribute("data-filter");
        buttons.forEach(function (b) { b.classList.toggle("is-active", b === btn); });
        cards.forEach(function (card) {
          var show = cat === "all" || card.getAttribute("data-cat") === cat;
          card.hidden = !show;
        });
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    buildChrome();
    initScrollProgress();
    initFootnotes();
    initHomeEnhancements();
    initGlossaryFilter();
  });
})();
