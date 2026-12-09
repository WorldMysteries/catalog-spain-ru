(function () {
  "use strict";

  const PAGES = [
    { id: "home", file: "index.html", title: "История одной лестницы", section: "Главная", description: "Многостраничный путеводитель по пьесе Антонио Буэро Вальехо.", keywords: "буэро вальехо пьеса драма лестница" },
    { id: "akt-1", file: "akt-1.html", title: "I действие · 1919 год", section: "Чтение", description: "Знакомство с жильцами, спор Фернандо и Урбано, признание Кармины и планы на будущее.", keywords: "фернандо кармина урбано эльвира пепе роса пака дон мануэль 1919 первый акт" },
    { id: "akt-2", file: "akt-2.html", title: "II действие · 1929 год", section: "Чтение", description: "Десять лет спустя: смерть Грегорио, брак Фернандо и Эльвиры, предложение Урбано.", keywords: "кармина урбано фернандо эльвира похороны грегорио 1929 второй акт" },
    { id: "akt-3", file: "akt-3.html", title: "III действие · 1949 год", section: "Чтение", description: "Новое поколение повторяет судьбу родителей. Ссора семей и открытый финал.", keywords: "фернандо сын кармина дочь манолин ссора финал 1949 третий акт" },
    { id: "personazhi", file: "personazhi.html", title: "Герои и семьи", section: "Справочник", description: "Портреты персонажей, три поколения жильцов и распределение квартир.", keywords: "персонажи герои семьи квартиры кармина фернандо урбано эльвира трини роса пепе" },
    { id: "hronologiya", file: "hronologiya.html", title: "Тридцать лет — три дня", section: "Разбор", description: "Хронология событий, временные пропуски и повторяющиеся ситуации.", keywords: "хронология время 1919 1929 1949 повторы поколение война" },
    { id: "lestnitsa", file: "lestnitsa.html", title: "Лестница как пространство и символ", section: "Разбор", description: "Устройство сцены, четыре двери, касинильо и символика движения.", keywords: "лестница сцена двери касинильо пространство символ декор" },
    { id: "temy", file: "temy.html", title: "Темы и мотивы", section: "Разбор", description: "Круг времени, любовь и расчёт, личный успех и солидарность, открытый финал.", keywords: "темы анализ смысл финал время любовь деньги общество трагедия" },
    { id: "o-piese", file: "o-piese.html", title: "О пьесе и авторе", section: "Справочник", description: "Антонио Буэро Вальехо, исторический контекст, премьера и жанр.", keywords: "автор биография премьера 1949 театро эспаньоль лопе де вега контекст цензура" },
    { id: "istochniki", file: "istochniki.html", title: "Источники и примечания", section: "Справочник", description: "Библиографические ориентиры, принципы пересказа и материалы для дальнейшего чтения.", keywords: "источники библиография примечания литература сервантес виртуальная библиотека" }
  ];

  const DEFAULT_SETTINGS = { theme: "paper", font: 20, width: 720, leading: 1.82 };
  const STORE_KEYS = {
    settings: "escalera.settings",
    bookmarks: "escalera.bookmarks",
    read: "escalera.read",
    last: "escalera.last"
  };

  function readStore(key, fallback) {
    try {
      const value = localStorage.getItem(key);
      return value === null ? fallback : JSON.parse(value);
    } catch (error) {
      return fallback;
    }
  }

  function writeStore(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (error) { /* storage can be unavailable */ }
  }

  let settings = Object.assign({}, DEFAULT_SETTINGS, readStore(STORE_KEYS.settings, {}));
  let bookmarks = readStore(STORE_KEYS.bookmarks, []);
  let readPages = readStore(STORE_KEYS.read, []);
  if (!Array.isArray(bookmarks)) bookmarks = [];
  if (!Array.isArray(readPages)) readPages = [];

  const pageId = document.body ? document.body.dataset.page : "home";
  const currentPage = PAGES.find(page => page.id === pageId) || PAGES[0];

  function applySettings() {
    settings.font = Math.max(17, Math.min(25, Number(settings.font) || 20));
    settings.width = [640, 720, 800].includes(Number(settings.width)) ? Number(settings.width) : 720;
    settings.leading = [1.65, 1.82, 2].includes(Number(settings.leading)) ? Number(settings.leading) : 1.82;
    if (!["paper", "sepia", "night"].includes(settings.theme)) settings.theme = "paper";
    document.documentElement.dataset.theme = settings.theme;
    document.documentElement.style.setProperty("--reader-size", settings.font + "px");
    document.documentElement.style.setProperty("--reader-width", settings.width + "px");
    document.documentElement.style.setProperty("--reader-leading", settings.leading);
    writeStore(STORE_KEYS.settings, settings);
  }
  applySettings();

  const icons = {
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"></circle><path d="m16 16 4.2 4.2"></path></svg>',
    bookmark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21l-6-3.8L6 21Z"></path></svg>',
    settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="12" r="3"></circle><path d="M19 13.5v-3l-2-.7a7 7 0 0 0-.7-1.6l.9-1.9-2.1-2.1-1.9.9a7 7 0 0 0-1.7-.7L10.5 2h-3l-.7 2.4a7 7 0 0 0-1.6.7l-1.9-.9-2.1 2.1.9 1.9a7 7 0 0 0-.7 1.6l-2 .7v3l2 .7a7 7 0 0 0 .7 1.6l-.9 1.9 2.1 2.1 1.9-.9a7 7 0 0 0 1.6.7l.8 2.4h3l.7-2.4a7 7 0 0 0 1.7-.7l1.9.9 2.1-2.1-.9-1.9a7 7 0 0 0 .7-1.6Z" transform="translate(2.5 -0.5) scale(.8)"></path></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"></path></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"></path></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M5 12h14m-5-5 5 5-5 5"></path></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m5 12 4 4L19 6"></path></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M12 11v6M12 7.5v.2"></path></svg>',
    stairs: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M6 40h8v-7h8v-7h8v-7h8V8h6"></path><path d="M7 44h35"></path></svg>',
    people: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="9" cy="8" r="3"></circle><path d="M3 20v-2a6 6 0 0 1 12 0v2M16 5.5a3 3 0 0 1 0 5.8M17 14a5 5 0 0 1 4 4.9V20"></path></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m12 3 9 5-9 5-9-5Z"></path><path d="m3 12 9 5 9-5M3 16l9 5 9-5"></path></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H11v18H6.5A2.5 2.5 0 0 0 4 22Z"></path><path d="M20 4.5A2.5 2.5 0 0 0 17.5 2H13v18h4.5A2.5 2.5 0 0 1 20 22Z"></path></svg>'
  };

  function activeFor(group) {
    if (group === "home") return pageId === "home";
    if (group === "read") return ["akt-1", "akt-2", "akt-3"].includes(pageId);
    if (group === "analysis") return ["hronologiya", "lestnitsa", "temy"].includes(pageId);
    if (group === "about") return ["o-piese", "istochniki"].includes(pageId);
    return pageId === group;
  }

  function buildHeader() {
    const progress = document.createElement("div");
    progress.className = "reading-progress";
    progress.innerHTML = "<span></span>";
    const header = document.createElement("header");
    header.className = "site-header";
    header.innerHTML = `
      <div class="header-inner">
        <a class="brand" href="index.html" aria-label="Лестница — на главную">
          <span class="brand-mark">${icons.stairs}</span>
          <span class="brand-copy"><strong>Лестница</strong><small>Библиотека испанской драмы</small></span>
        </a>
        <button class="icon-button menu-toggle" data-action="menu" aria-label="Открыть меню" aria-expanded="false">${icons.menu}</button>
        <nav class="main-nav" aria-label="Основная навигация">
          <a href="index.html" class="${activeFor("home") ? "active" : ""}">Пьеса</a>
          <a href="akt-1.html" class="${activeFor("read") ? "active" : ""}">Читать</a>
          <a href="personazhi.html" class="${activeFor("personazhi") ? "active" : ""}">Герои</a>
          <a href="temy.html" class="${activeFor("analysis") ? "active" : ""}">Разбор</a>
          <a href="o-piese.html" class="${activeFor("about") ? "active" : ""}">О пьесе</a>
        </nav>
        <div class="header-actions">
          <button class="search-shortcut" data-action="search" aria-label="Поиск по изданию">${icons.search}<span>Поиск</span><kbd>Ctrl K</kbd></button>
          ${pageId !== "home" ? `<button class="icon-button" data-action="bookmark" aria-label="Добавить страницу в закладки" title="Закладка">${icons.bookmark}</button>` : ""}
          <button class="icon-button" data-action="library" aria-label="Мои закладки и прогресс" title="Моя полка">${icons.book}</button>
          <button class="icon-button" data-action="settings" aria-label="Настройки чтения" title="Настройки чтения">${icons.settings}</button>
        </div>
      </div>`;
    document.body.prepend(header);
    document.body.prepend(progress);
  }

  function buildFooter() {
    const footer = document.createElement("footer");
    footer.className = "site-footer";
    footer.innerHTML = `
      <div class="container footer-main">
        <div class="footer-about">
          <a class="brand" href="index.html"><span class="brand-mark">${icons.stairs}</span><span class="brand-copy"><strong>Лестница</strong><small>Библиотека испанской драмы</small></span></a>
          <p>Путеводитель по пьесе «История одной лестницы»: три действия, три поколения и тридцать лет, за которые лестница остаётся почти прежней.</p>
        </div>
        <div class="footer-column"><h2>Читать</h2><a href="akt-1.html">I действие · 1919</a><a href="akt-2.html">II действие · 1929</a><a href="akt-3.html">III действие · 1949</a></div>
        <div class="footer-column"><h2>Изучать</h2><a href="personazhi.html">Герои и семьи</a><a href="hronologiya.html">Хронология</a><a href="lestnitsa.html">Пространство и символ</a><a href="temy.html">Темы и мотивы</a><a href="istochniki.html">Источники</a></div>
      </div>
      <div class="container footer-bottom"><span>Антонио Буэро Вальехо · Historia de una escalera</span><span>Пересказ и анализ · 1949 / 1919—1949</span></div>`;
    document.body.append(footer);
  }

  function buildDialogs() {
    const wrapper = document.createElement("div");
    wrapper.innerHTML = `
      <dialog class="dialog" id="search-dialog" aria-labelledby="search-title">
        <div class="dialog-header"><h2 id="search-title">Поиск по изданию</h2><button class="icon-button" data-close aria-label="Закрыть">${icons.close}</button></div>
        <div class="dialog-content"><div class="search-input-wrap">${icons.search}<input class="search-input" id="search-input" type="search" placeholder="Герой, год, тема…" autocomplete="off"></div><div class="search-results" id="search-results"></div></div>
      </dialog>
      <dialog class="dialog" id="settings-dialog" aria-labelledby="settings-title">
        <div class="dialog-header"><h2 id="settings-title">Чтение</h2><button class="icon-button" data-close aria-label="Закрыть">${icons.close}</button></div>
        <div class="dialog-content">
          <section class="setting-group"><h3>Освещение</h3><div class="theme-options">
            <button class="theme-option" data-theme-choice="paper"><span class="theme-swatch paper"></span>Бумага</button>
            <button class="theme-option" data-theme-choice="sepia"><span class="theme-swatch sepia"></span>Сепия</button>
            <button class="theme-option" data-theme-choice="night"><span class="theme-swatch night"></span>Ночь</button>
          </div></section>
          <section class="setting-group"><h3>Размер текста</h3><div class="range-row"><input id="font-range" type="range" min="17" max="25" step="1" aria-label="Размер текста"><output id="font-output">20 px</output></div></section>
          <section class="setting-group"><h3>Ширина колонки</h3><div class="segmented" id="width-options"><button data-width="640">Узкая</button><button data-width="720">Средняя</button><button data-width="800">Широкая</button></div></section>
          <section class="setting-group"><h3>Межстрочный интервал</h3><div class="segmented" id="leading-options"><button data-leading="1.65">Плотный</button><button data-leading="1.82">Обычный</button><button data-leading="2">Свободный</button></div></section>
        </div>
      </dialog>
      <dialog class="dialog" id="library-dialog" aria-labelledby="library-title">
        <div class="dialog-header"><h2 id="library-title">Моя полка</h2><button class="icon-button" data-close aria-label="Закрыть">${icons.close}</button></div>
        <div class="dialog-content"><div id="library-content"></div></div>
      </dialog>
      <div class="toast" id="toast" role="status" aria-live="polite"></div>`;
    document.body.append(wrapper);
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  function openDialog(id) {
    const dialog = document.getElementById(id);
    if (!dialog) return;
    if (dialog.open) {
      if (id === "search-dialog") document.getElementById("search-input")?.focus();
      return;
    }
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    document.body.classList.add("modal-open");
    if (id === "search-dialog") setTimeout(() => document.getElementById("search-input").focus(), 50);
    if (id === "library-dialog") renderLibrary();
    if (id === "settings-dialog") syncSettingsDialog();
  }

  function closeDialog(dialog) {
    if (!dialog) return;
    if (typeof dialog.close === "function") dialog.close();
    else dialog.removeAttribute("open");
    document.body.classList.remove("modal-open");
  }

  function updateBookmarkButton() {
    const button = document.querySelector('[data-action="bookmark"]');
    if (!button) return;
    const saved = bookmarks.includes(pageId);
    button.classList.toggle("bookmarked", saved);
    button.setAttribute("aria-label", saved ? "Удалить страницу из закладок" : "Добавить страницу в закладки");
    button.title = saved ? "Удалить закладку" : "Добавить закладку";
  }

  function toggleBookmark() {
    const exists = bookmarks.includes(pageId);
    bookmarks = exists ? bookmarks.filter(id => id !== pageId) : bookmarks.concat(pageId);
    writeStore(STORE_KEYS.bookmarks, bookmarks);
    updateBookmarkButton();
    showToast(exists ? "Закладка удалена" : "Страница сохранена на вашей полке");
  }

  function renderLibrary() {
    const container = document.getElementById("library-content");
    if (!container) return;
    const readable = PAGES.filter(page => page.id !== "home");
    const percent = Math.round(readPages.filter(id => readable.some(page => page.id === id)).length / readable.length * 100);
    const savedPages = bookmarks.map(id => PAGES.find(page => page.id === id)).filter(Boolean);
    container.innerHTML = `
      <p style="margin:0;color:var(--muted);font-size:12px">Прочитано разделов: ${readPages.filter(id => readable.some(page => page.id === id)).length} из ${readable.length}</p>
      <div class="library-progress"><span style="width:${percent}%"></span></div>
      <h3 style="margin:0 0 13px;font-size:11px;letter-spacing:.09em;text-transform:uppercase">Закладки</h3>
      ${savedPages.length ? `<div class="bookmark-list">${savedPages.map(page => `<div class="bookmark-item"><a href="${page.file}"><strong>${page.title}</strong><small>${page.section}</small></a><button class="remove-bookmark" data-remove-bookmark="${page.id}">Удалить</button></div>`).join("")}</div>` : '<div class="empty-state">Здесь появятся страницы, которые вы отметите закладкой.</div>'}`;
  }

  function normalize(text) {
    return text.toLocaleLowerCase("ru-RU").replaceAll("ё", "е").trim();
  }

  function renderSearch(query) {
    const resultBox = document.getElementById("search-results");
    const term = normalize(query || "");
    const results = PAGES.filter(page => page.id !== "home" && (!term || normalize(`${page.title} ${page.description} ${page.keywords} ${page.section}`).includes(term))).slice(0, 8);
    resultBox.innerHTML = results.length ? results.map(page => `<a class="search-result" href="${page.file}"><small>${page.section}</small><strong>${page.title}</strong><span>${page.description}</span></a>`).join("") : '<div class="empty-state">Ничего не найдено. Попробуйте имя героя, год или название темы.</div>';
  }

  function syncSettingsDialog() {
    document.querySelectorAll("[data-theme-choice]").forEach(button => button.classList.toggle("active", button.dataset.themeChoice === settings.theme));
    document.querySelectorAll("[data-width]").forEach(button => button.classList.toggle("active", Number(button.dataset.width) === settings.width));
    document.querySelectorAll("[data-leading]").forEach(button => button.classList.toggle("active", Number(button.dataset.leading) === settings.leading));
    const range = document.getElementById("font-range");
    const output = document.getElementById("font-output");
    if (range) range.value = settings.font;
    if (output) output.textContent = settings.font + " px";
  }

  function markRead() {
    if (pageId === "home") return;
    if (!readPages.includes(pageId)) {
      readPages.push(pageId);
      writeStore(STORE_KEYS.read, readPages);
    }
    updateCompleteButton();
    updateHomeProgress();
  }

  function updateCompleteButton() {
    const button = document.querySelector("[data-complete]");
    if (!button) return;
    const completed = readPages.includes(pageId);
    button.classList.toggle("completed", completed);
    button.innerHTML = completed ? `${icons.check} Прочитано` : "Отметить раздел прочитанным";
    button.setAttribute("aria-pressed", String(completed));
  }

  function updateHomeProgress() {
    document.querySelectorAll("[data-read-id]").forEach(element => {
      const id = element.dataset.readId;
      const isRead = readPages.includes(id);
      const state = element.querySelector("[data-read-state]");
      if (state) {
        state.textContent = isRead ? "Прочитано ✓" : "Не прочитано";
        state.classList.toggle("read-state", isRead);
      }
    });
      const overall = document.querySelector("[data-overall-progress]");
      const readable = PAGES.filter(page => page.id !== "home");
      const count = readPages.filter(id => readable.some(page => page.id === id)).length;
      if (overall) overall.style.width = Math.round(count / readable.length * 100) + "%";
      const progressCount = document.querySelector("[data-progress-count]");
      if (progressCount) progressCount.textContent = `${count} из ${readable.length}`;
  }

  function setupContinue() {
    const link = document.querySelector("[data-continue]");
    const last = readStore(STORE_KEYS.last, null);
    if (!link || !last || !PAGES.some(page => page.id === last.id) || last.id === "home") return;
    const page = PAGES.find(item => item.id === last.id);
    link.hidden = false;
    link.href = page.file + "?continue=1";
    const label = link.querySelector("[data-continue-label]");
    if (label) label.textContent = page.title;
  }

  function restorePosition() {
    if (!new URLSearchParams(location.search).has("continue")) return;
    const last = readStore(STORE_KEYS.last, null);
    if (!last || last.id !== pageId) return;
    setTimeout(() => window.scrollTo({ top: Math.max(0, last.y || 0), behavior: "auto" }), 120);
  }

  function setupReaderProgress() {
    const bar = document.querySelector(".reading-progress span");
    let ticking = false;
    function update() {
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      const y = window.scrollY || doc.scrollTop || 0;
      const percent = Math.min(100, Math.max(0, y / max * 100));
      if (bar) bar.style.width = percent + "%";
      if (pageId !== "home") writeStore(STORE_KEYS.last, { id: pageId, y: Math.round(y), percent: Math.round(percent), time: Date.now() });
      if (percent > 98 && document.body.dataset.autoComplete === "true") markRead();
      ticking = false;
    }
    window.addEventListener("scroll", () => {
      if (!ticking) { requestAnimationFrame(update); ticking = true; }
    }, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  function setupChapterSpy() {
    const links = Array.from(document.querySelectorAll(".chapter-nav a[href^='#']"));
    if (!links.length || !("IntersectionObserver" in window)) return;
    const map = new Map(links.map(link => [link.getAttribute("href").slice(1), link]));
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (!visible.length) return;
      links.forEach(link => link.classList.remove("active"));
      const active = map.get(visible[0].target.id);
      if (active) active.classList.add("active");
    }, { rootMargin: "-15% 0px -70% 0px", threshold: 0 });
    links.forEach(link => {
      const target = document.getElementById(link.getAttribute("href").slice(1));
      if (target) observer.observe(target);
    });
  }

  function setupCharacterFilters() {
    const buttons = document.querySelectorAll("[data-filter]");
    const cards = document.querySelectorAll("[data-generation]");
    if (!buttons.length) return;
    buttons.forEach(button => button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      buttons.forEach(item => item.classList.toggle("active", item === button));
      cards.forEach(card => { card.hidden = filter !== "all" && card.dataset.generation !== filter; });
    }));
  }

  function bindEvents() {
    document.addEventListener("click", event => {
      const actionElement = event.target.closest("[data-action]");
      if (actionElement) {
        const action = actionElement.dataset.action;
        if (action === "search") openDialog("search-dialog");
        if (action === "settings") openDialog("settings-dialog");
        if (action === "library") openDialog("library-dialog");
        if (action === "bookmark") toggleBookmark();
        if (action === "menu") {
          const nav = document.querySelector(".main-nav");
          const open = nav.classList.toggle("open");
          actionElement.setAttribute("aria-expanded", String(open));
        }
      }
      const close = event.target.closest("[data-close]");
      if (close) closeDialog(close.closest("dialog"));
      const remove = event.target.closest("[data-remove-bookmark]");
      if (remove) {
        bookmarks = bookmarks.filter(id => id !== remove.dataset.removeBookmark);
        writeStore(STORE_KEYS.bookmarks, bookmarks);
        updateBookmarkButton();
        renderLibrary();
        showToast("Закладка удалена");
      }
      const complete = event.target.closest("[data-complete]");
      if (complete) { markRead(); showToast("Раздел отмечен прочитанным"); }
    });

    document.querySelectorAll("dialog").forEach(dialog => {
      dialog.addEventListener("click", event => { if (event.target === dialog) closeDialog(dialog); });
      dialog.addEventListener("close", () => document.body.classList.remove("modal-open"));
    });

    const searchInput = document.getElementById("search-input");
    if (searchInput) searchInput.addEventListener("input", () => renderSearch(searchInput.value));
    renderSearch("");

    document.querySelectorAll("[data-theme-choice]").forEach(button => button.addEventListener("click", () => { settings.theme = button.dataset.themeChoice; applySettings(); syncSettingsDialog(); }));
    document.querySelectorAll("[data-width]").forEach(button => button.addEventListener("click", () => { settings.width = Number(button.dataset.width); applySettings(); syncSettingsDialog(); }));
    document.querySelectorAll("[data-leading]").forEach(button => button.addEventListener("click", () => { settings.leading = Number(button.dataset.leading); applySettings(); syncSettingsDialog(); }));
    const range = document.getElementById("font-range");
    if (range) range.addEventListener("input", () => { settings.font = Number(range.value); applySettings(); syncSettingsDialog(); });

    document.addEventListener("keydown", event => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") { event.preventDefault(); openDialog("search-dialog"); }
      if (event.key === "Escape") document.querySelector(".main-nav")?.classList.remove("open");
    });

    document.querySelectorAll(".main-nav a").forEach(link => link.addEventListener("click", () => document.querySelector(".main-nav").classList.remove("open")));
  }

  function init() {
    buildHeader();
    buildFooter();
    buildDialogs();
    bindEvents();
    updateBookmarkButton();
    updateCompleteButton();
    updateHomeProgress();
    setupContinue();
    restorePosition();
    setupReaderProgress();
    setupChapterSpy();
    setupCharacterFilters();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();