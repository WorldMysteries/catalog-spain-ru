(function () {
  "use strict";

  const keys = {
    theme: "becquer-theme",
    scale: "becquer-reader-scale",
    bookmarks: "becquer-bookmarks",
  };
  const themes = ["paper", "sepia", "night"];
  const themeLabels = {
    paper: "светлая",
    sepia: "теплая",
    night: "темная",
  };
  let listenersBound = false;

  function readStorage(key, fallback) {
    try {
      const value = window.localStorage.getItem(key);
      return value === null ? fallback : value;
    } catch (error) {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (error) {
      // Reading controls still work when storage is unavailable.
    }
  }

  function readBookmarks() {
    try {
      const value = JSON.parse(readStorage(keys.bookmarks, "[]"));
      return Array.isArray(value) ? value.filter((item) => typeof item === "string") : [];
    } catch (error) {
      return [];
    }
  }

  function applyTheme(theme) {
    const safeTheme = themes.includes(theme) ? theme : "paper";
    document.documentElement.dataset.theme = safeTheme;
    document.querySelectorAll('[data-action="theme"]').forEach((button) => {
      button.setAttribute("aria-label", "Оформление: " + themeLabels[safeTheme] + ". Сменить тему");
      button.setAttribute("title", "Оформление: " + themeLabels[safeTheme]);
    });
  }

  function applyScale(scale) {
    const parsedScale = Number.parseFloat(scale);
    const safeScale = Number.isFinite(parsedScale) ? Math.min(1.3, Math.max(0.85, parsedScale)) : 1;
    document.documentElement.style.setProperty("--reader-scale", safeScale.toFixed(2));
    writeStorage(keys.scale, safeScale.toFixed(2));
  }

  function updateBookmarkButtons() {
    const pageId = document.body.dataset.page;
    const saved = readBookmarks();

    document.querySelectorAll("[data-action='bookmark']").forEach((button) => {
      const id = button.dataset.bookmarkId || pageId;
      const isSaved = saved.includes(id);
      const label = button.querySelector("[data-bookmark-label]");
      button.setAttribute("aria-pressed", String(isSaved));
      if (label) label.textContent = isSaved ? "В закладках" : "Сохранить страницу";
      button.setAttribute("title", isSaved ? "Удалить из закладок" : "Добавить в закладки");
    });
  }

  function updateSavedList() {
    const list = document.getElementById("bookmark-list");
    if (!list) return;

    const saved = readBookmarks();
    const rows = new Map();

    document.querySelectorAll("[data-rima-row][data-rima-id]").forEach((row) => {
      const link = row.querySelector("a[href]");
      if (!link) return;
      rows.set(row.dataset.rimaId, {
        href: link.getAttribute("href"),
        title: link.querySelector(".poem-row-copy strong")?.textContent || link.textContent.trim(),
        roman: row.querySelector(".poem-roman")?.textContent || "",
      });
    });

    list.replaceChildren();
    const entries = saved.map((id) => ({ id, poem: rows.get(id) })).filter((item) => item.poem);

    if (!entries.length) {
      const empty = document.createElement("li");
      empty.className = "saved-empty";
      empty.textContent = "Пока нет сохраненных стихотворений.";
      list.append(empty);
      return;
    }

    entries.forEach(({ poem }) => {
      const item = document.createElement("li");
      const link = document.createElement("a");
      const title = document.createElement("span");
      const number = document.createElement("span");
      link.href = poem.href;
      title.textContent = poem.title;
      number.textContent = poem.roman;
      link.append(title, number);
      item.append(link);
      list.append(item);
    });
  }

  function updateProgress() {
    const bar = document.querySelector(".reading-progress span");
    if (!bar) return;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const percent = scrollable > 0 ? Math.min(100, (window.scrollY / scrollable) * 100) : 0;
    bar.style.width = percent + "%";
  }

  function onClick(event) {
    if (!(event.target instanceof Element)) return;
    const button = event.target.closest("[data-action]");
    if (!button) return;

    const action = button.dataset.action;

    if (action === "theme") {
      const current = document.documentElement.dataset.theme || "paper";
      const index = themes.indexOf(current);
      const next = themes[(index + 1) % themes.length];
      writeStorage(keys.theme, next);
      applyTheme(next);
      return;
    }

    if (action === "font-larger" || action === "font-smaller") {
      const current = Number.parseFloat(readStorage(keys.scale, "1")) || 1;
      const direction = action === "font-larger" ? 0.1 : -0.1;
      applyScale((current + direction).toFixed(2));
      return;
    }

    if (action === "bookmark") {
      const id = button.dataset.bookmarkId || document.body.dataset.page;
      if (!id || id === "home") return;
      const saved = readBookmarks();
      const next = saved.includes(id) ? saved.filter((item) => item !== id) : saved.concat(id);
      writeStorage(keys.bookmarks, JSON.stringify(next));
      updateBookmarkButtons();
      updateSavedList();
    }
  }

  function onInput(event) {
    if (!(event.target instanceof HTMLInputElement) || !event.target.matches("[data-search-poems]")) return;

    const query = event.target.value.trim().toLocaleLowerCase("ru");
    const rows = Array.from(document.querySelectorAll("[data-rima-row]"));
    let visibleCount = 0;

    rows.forEach((row) => {
      const matches = row.textContent.toLocaleLowerCase("ru").includes(query);
      row.hidden = !matches;
      if (matches) visibleCount += 1;
    });

    document.querySelectorAll(".contents-group").forEach((group) => {
      const hasVisibleRows = group.querySelector("[data-rima-row]:not([hidden])") !== null;
      group.hidden = !hasVisibleRows;
    });

    const status = document.querySelector("[data-search-status]");
    const empty = document.querySelector("[data-no-results]");
    if (status) status.textContent = query ? "Найдено: " + visibleCount : "";
    if (empty) empty.hidden = visibleCount !== 0;
  }

  function initEdition() {
    if (!listenersBound) {
      document.addEventListener("click", onClick);
      document.addEventListener("input", onInput);
      window.addEventListener("scroll", updateProgress, { passive: true });
      window.addEventListener("resize", updateProgress);
      listenersBound = true;
    }

    applyTheme(readStorage(keys.theme, document.documentElement.dataset.theme || "paper"));
    applyScale(readStorage(keys.scale, "1"));
    updateBookmarkButtons();
    updateSavedList();
    updateProgress();
    document.documentElement.classList.add("is-ready");
  }

  window.initEdition = initEdition;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initEdition, { once: true });
  } else {
    initEdition();
  }
})();