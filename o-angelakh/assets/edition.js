(function () {
  "use strict";

  var keys = {
    bookmarks: "angels-bookmarks-v1",
    theme: "angels-theme-v1",
    size: "angels-font-size-v1",
    last: "angels-last-read-v1"
  };

  function getValue(key, fallback) {
    try {
      var value = localStorage.getItem(key);
      return value === null ? fallback : JSON.parse(value);
    } catch (error) {
      return fallback;
    }
  }

  function setValue(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (error) { /* Reading still works without storage. */ }
  }

  function safePage(href) {
    return typeof href === "string" && /^[a-z0-9-]+\.html$/.test(href);
  }

  var root = document.documentElement;
  var validThemes = ["paper", "sepia", "night"];
  var theme = getValue(keys.theme, "paper");
  var size = Number(getValue(keys.size, 20));
  if (validThemes.indexOf(theme) === -1) theme = "paper";
  if (!Number.isFinite(size)) size = 20;
  size = Math.max(16, Math.min(26, size));

  function renderSettings() {
    root.setAttribute("data-theme", theme);
    root.style.setProperty("--reading-size", size + "px");
    document.querySelectorAll("[data-theme-value]").forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.dataset.themeValue === theme));
    });
    document.querySelectorAll("[data-size-output]").forEach(function (output) {
      output.textContent = size + " px";
    });
    document.querySelectorAll("[data-font-down]").forEach(function (button) { button.disabled = size <= 16; });
    document.querySelectorAll("[data-font-up]").forEach(function (button) { button.disabled = size >= 26; });
  }

  renderSettings();
  document.querySelectorAll("[data-theme-value]").forEach(function (button) {
    button.addEventListener("click", function () {
      theme = button.dataset.themeValue;
      setValue(keys.theme, theme);
      renderSettings();
    });
  });
  document.querySelectorAll("[data-font-down], [data-font-up]").forEach(function (button) {
    button.addEventListener("click", function () {
      size = Math.max(16, Math.min(26, size + (button.hasAttribute("data-font-up") ? 1 : -1)));
      setValue(keys.size, size);
      renderSettings();
    });
  });

  var menuButton = document.querySelector("[data-menu-toggle]");
  var mobileMenu = document.getElementById("mobile-menu");
  function closeMenu() {
    if (!menuButton || !mobileMenu) return;
    mobileMenu.hidden = true;
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Открыть меню");
  }
  if (menuButton && mobileMenu) {
    menuButton.addEventListener("click", function () {
      var opening = mobileMenu.hidden;
      mobileMenu.hidden = !opening;
      menuButton.setAttribute("aria-expanded", String(opening));
      menuButton.setAttribute("aria-label", opening ? "Закрыть меню" : "Открыть меню");
    });
    mobileMenu.querySelectorAll("a").forEach(function (link) { link.addEventListener("click", closeMenu); });
  }

  document.querySelectorAll("[data-filter]").forEach(function (button) {
    button.addEventListener("click", function () {
      var filter = button.dataset.filter;
      document.querySelectorAll("[data-filter]").forEach(function (item) {
        var active = item === button;
        item.classList.toggle("active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      document.querySelectorAll("[data-group]").forEach(function (group) {
        group.hidden = filter !== "all" && group.dataset.group !== filter;
      });
    });
  });

  var bookmarks = getValue(keys.bookmarks, []);
  if (!Array.isArray(bookmarks)) bookmarks = [];
  bookmarks = bookmarks.filter(function (item) { return item && safePage(item.href) && typeof item.title === "string"; });
  var dialog = document.getElementById("bookmarks-dialog");
  var bookmarkList = document.querySelector("[data-bookmark-list]");
  var bookmarkButton = document.querySelector("[data-bookmark-page]");
  var pageId = document.body.dataset.readingId;

  function updateBookmarks() {
    document.querySelectorAll("[data-bookmark-count]").forEach(function (count) { count.textContent = String(bookmarks.length); });
    if (bookmarkButton) {
      var marked = bookmarks.some(function (item) { return item.id === pageId; });
      bookmarkButton.setAttribute("aria-pressed", String(marked));
      bookmarkButton.setAttribute("aria-label", marked ? "Убрать закладку" : "Добавить закладку");
      var label = bookmarkButton.querySelector("span");
      if (label) label.textContent = marked ? "В ЗАКЛАДКАХ" : "В ЗАКЛАДКИ";
    }
    if (!bookmarkList) return;
    bookmarkList.replaceChildren();
    if (!bookmarks.length) {
      var empty = document.createElement("p");
      empty.className = "bookmark-empty";
      empty.textContent = "Здесь пока пусто. Откройте страницу и сохраните её, чтобы вернуться к ней позже.";
      bookmarkList.appendChild(empty);
      return;
    }
    bookmarks.forEach(function (item) {
      var row = document.createElement("div");
      row.className = "bookmark-item";
      var link = document.createElement("a");
      link.href = item.href;
      link.textContent = item.title;
      var subtitle = document.createElement("small");
      subtitle.textContent = item.section || "ОБ АНГЕЛАХ";
      link.appendChild(subtitle);
      var remove = document.createElement("button");
      remove.type = "button";
      remove.className = "bookmark-remove";
      remove.setAttribute("aria-label", "Удалить закладку: " + item.title);
      remove.textContent = "×";
      remove.addEventListener("click", function () {
        bookmarks = bookmarks.filter(function (entry) { return entry.id !== item.id; });
        setValue(keys.bookmarks, bookmarks);
        updateBookmarks();
      });
      row.append(link, remove);
      bookmarkList.appendChild(row);
    });
  }

  if (bookmarkButton && pageId && safePage(document.body.dataset.pageHref)) {
    bookmarkButton.addEventListener("click", function () {
      var exists = bookmarks.some(function (item) { return item.id === pageId; });
      if (exists) {
        bookmarks = bookmarks.filter(function (item) { return item.id !== pageId; });
      } else {
        bookmarks.push({ id: pageId, title: document.body.dataset.pageTitle, section: document.body.dataset.pageSection, href: document.body.dataset.pageHref });
      }
      setValue(keys.bookmarks, bookmarks);
      updateBookmarks();
    });
  }
  updateBookmarks();

  document.querySelectorAll("[data-open-bookmarks]").forEach(function (button) {
    button.addEventListener("click", function () {
      if (!dialog) return;
      closeMenu();
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");
    });
  });
  document.querySelectorAll("[data-close-bookmarks]").forEach(function (button) {
    button.addEventListener("click", function () {
      if (!dialog) return;
      if (typeof dialog.close === "function") dialog.close();
      else dialog.removeAttribute("open");
    });
  });
  if (dialog) {
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) {
        if (typeof dialog.close === "function") dialog.close();
        else dialog.removeAttribute("open");
      }
    });
  }

  var settings = document.querySelector(".settings");
  document.addEventListener("click", function (event) {
    if (settings && settings.open && !settings.contains(event.target)) settings.open = false;
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeMenu();
      if (settings) settings.open = false;
    }
    if (event.altKey || event.ctrlKey || event.metaKey || event.target.matches("input, textarea, select, button, summary") || (dialog && dialog.open)) return;
    var destination = event.key === "ArrowLeft" ? document.querySelector("[data-previous]") : event.key === "ArrowRight" ? document.querySelector("[data-next]") : null;
    if (destination) window.location.href = destination.href;
  });

  var last = getValue(keys.last, null);
  var continueLink = document.querySelector("[data-continue]");
  if (continueLink && last && safePage(last.href)) {
    continueLink.href = last.href + "?continue=1";
    var continueLabel = continueLink.querySelector("[data-continue-label]");
    if (continueLabel) continueLabel.textContent = "ПРОДОЛЖИТЬ ЧТЕНИЕ";
  }

  if (pageId && safePage(document.body.dataset.pageHref)) {
    var progress = document.querySelector("[data-progress]");
    var saveTimer;
    function updateProgress() {
      var distance = document.documentElement.scrollHeight - window.innerHeight;
      var percent = distance > 0 ? Math.min(100, Math.max(0, window.scrollY / distance * 100)) : 100;
      if (progress) progress.style.width = percent + "%";
    }
    function saveProgress() {
      setValue(keys.last, { id: pageId, href: document.body.dataset.pageHref, title: document.body.dataset.pageTitle, scrollY: window.scrollY });
    }
    var shouldContinue = new URLSearchParams(window.location.search).get("continue") === "1";
    if (shouldContinue && last && last.id === pageId && Number.isFinite(Number(last.scrollY))) {
      window.requestAnimationFrame(function () { window.scrollTo(0, Number(last.scrollY)); updateProgress(); });
    } else {
      saveProgress();
    }
    updateProgress();
    window.addEventListener("scroll", function () {
      updateProgress();
      window.clearTimeout(saveTimer);
      saveTimer = window.setTimeout(saveProgress, 120);
    }, { passive: true });
    window.addEventListener("pagehide", saveProgress);
    window.addEventListener("resize", updateProgress);
  }
})();