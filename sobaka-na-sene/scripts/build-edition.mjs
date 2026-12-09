import fs from "node:fs";
import path from "node:path";
import { PAGES_PART_1 } from "./pages-data-1.mjs";
import { PAGES_PART_2 } from "./pages-data-2.mjs";

const ALL_PAGES = [...PAGES_PART_1, ...PAGES_PART_2];

// Also create aliases matching reference site naming conventions just in case
const ALIAS_PAGES = [
  {
    ...ALL_PAGES.find((p) => p.slug === "characters"),
    slug: "personazhi",
    file: "personazhi.html"
  },
  {
    ...ALL_PAGES.find((p) => p.slug === "commentary"),
    slug: "o-piese",
    file: "o-piese.html"
  }
];

const PAGES_TO_WRITE = [...ALL_PAGES, ...ALIAS_PAGES];

function renderHeader(navCurrent) {
  const isCurrent = (file) => (navCurrent === file ? ' aria-current="page"' : "");
  return `<div class="progress" aria-hidden="true"><span id="bar"></span></div>
<header class="top">
  <a class="brand" href="index.html"><span class="brand-ornament" aria-hidden="true">❦</span> Собака на сене</a>
  <nav class="links" aria-label="Разделы издания">
    <a href="index.html"${isCurrent("index.html")}>Оглавление</a>
    <a href="act-1.html"${isCurrent("act-1.html")}>Читать с начала</a>
    <a href="anthology.html"${isCurrent("anthology.html")}>Сонеты и стихи</a>
    <a href="characters.html"${isCurrent("characters.html")}>Герои и Неаполь</a>
    <a href="commentary.html"${isCurrent("commentary.html")}>О комедии</a>
  </nav>
  <div class="tools">
    <div class="seg" role="group" aria-label="Тема оформления">
      <button type="button" data-set-theme="paper" aria-pressed="true">Бумага</button>
      <button type="button" data-set-theme="sepia" aria-pressed="false">Сепия</button>
      <button type="button" data-set-theme="night" aria-pressed="false">Ночь</button>
    </div>
    <div class="seg" role="group" aria-label="Размер шрифта">
      <button type="button" id="fs-down" aria-label="Уменьшить шрифт" title="Уменьшить шрифт">А−</button>
      <button type="button" id="fs-up" aria-label="Увеличить шрифт" title="Увеличить шрифт">А+</button>
    </div>
    <button type="button" class="tool-btn" id="width-toggle" title="Изменить ширину колонки чтения">Поля</button>
    <button type="button" class="tool-btn" id="ln-toggle" aria-pressed="true" title="Показать или скрыть номера стихов">Строки №</button>
    <button type="button" class="tool-btn" id="search-open" title="Поиск по тексту комедии (клавиша /)">Поиск</button>
  </div>
</header>`;
}

function renderSearchModal() {
  return `<div class="search-backdrop" id="search-modal" hidden role="dialog" aria-modal="true" aria-label="Поиск по изданию">
  <div class="search-dialog">
    <div class="search-head">
      <input type="search" id="search-input" class="search-input" placeholder="Поиск по сценам, героям, сонетам (например: Икар, платок, Лудовико)…" autocomplete="off" />
      <button type="button" class="tool-btn" id="search-close">Закрыть</button>
    </div>
    <ul class="search-results" id="search-results"></ul>
  </div>
</div>`;
}

function renderFooter() {
  return `<footer class="foot">
  <p>«Собака на сене» (El perro del hortelano) — Феликс Лопе де Вега и Карпьо, 1618. Издание комедии в трёх действиях: шесть глав чтения со стихотворными сценами в переводе М. Л. Лозинского, антология сонетов, словарь героев и историко-литературный комментарий.</p>
  <p>Темы оформления, размер шрифта, ширина строки, закладки и место чтения сохраняются в вашем браузере автоматически. Навигация: <a href="index.html">оглавление</a>, <a href="act-1.html">начало чтения</a>, <a href="anthology.html">сонеты и стихи</a>, <a href="characters.html">герои и Неаполь</a>, <a href="commentary.html">о комедии</a>.</p>
</footer>`;
}

function renderFullDocument(page, isViteRootIndex = false) {
  const bodyClass = page.isHome
    ? "page-home"
    : page.slug === "characters" || page.slug === "personazhi"
    ? "page-reader geroi"
    : "page-reader";
  const dataAttrs = page.isHome
    ? `data-page="index"`
    : `data-page="${page.file}" data-slug="${page.slug}" data-title="${page.dataTitle || page.title}"`;

  const cssHref = isViteRootIndex ? "/src/style.css" : "assets/style.css";
  const jsTag = isViteRootIndex
    ? `<script type="module" src="/src/app.js"></script>`
    : `<script src="assets/app.js"></script>`;

  return `<!DOCTYPE html>
<html lang="ru" data-theme="paper" data-fs="1" data-width="normal" data-ln="on">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${page.title}</title>
<script>(function(){try{var t=localStorage.getItem('perro:theme');if(!t){t=window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches?'night':'paper'}document.documentElement.setAttribute('data-theme',t);var f=localStorage.getItem('perro:fs');if(f)document.documentElement.setAttribute('data-fs',f);var w=localStorage.getItem('perro:width');if(w)document.documentElement.setAttribute('data-width',w);var l=localStorage.getItem('perro:ln');if(l)document.documentElement.setAttribute('data-ln',l);}catch(e){document.documentElement.setAttribute('data-theme','paper')}})();</script>
<link rel="stylesheet" href="${cssHref}">
</head>
<body class="${bodyClass}" ${dataAttrs}>
${renderHeader(page.navCurrent)}
<div id="page-container">
${page.bodyHtml.trim()}
</div>
${renderSearchModal()}
${renderFooter()}
${jsTag}
</body>
</html>
`;
}

// Build search index & client-side page map for instant progressive navigation
const clientPagesMap = {};
const searchIndex = [];

for (const p of PAGES_TO_WRITE) {
  clientPagesMap[p.file] = {
    slug: p.slug,
    file: p.file,
    isHome: !!p.isHome,
    title: p.title,
    dataTitle: p.dataTitle || p.title,
    navCurrent: p.navCurrent,
    bodyClass: p.isHome
      ? "page-home"
      : p.slug === "characters" || p.slug === "personazhi"
      ? "page-reader geroi"
      : "page-reader",
    bodyHtml: p.bodyHtml.trim()
  };
}

// Populate search index from main pages
for (const p of ALL_PAGES) {
  const plain = p.bodyHtml
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  searchIndex.push({
    file: p.file,
    title: p.dataTitle || p.title.split(" — ")[0],
    text: plain
  });
}

const appJsContent = `(function(){
"use strict";
var KEY = "perro:";
var PAGES = ${JSON.stringify(clientPagesMap)};
var SEARCH_INDEX = ${JSON.stringify(searchIndex)};

function get(k, d) {
  try {
    var v = localStorage.getItem(KEY + k);
    return v === null ? d : v;
  } catch (e) {
    return d;
  }
}

function set(k, v) {
  try {
    localStorage.setItem(KEY + k, v);
  } catch (e) {}
}

function readJSON(k, d) {
  try {
    return JSON.parse(get(k, "")) || d;
  } catch (e) {
    return d;
  }
}

function esc(s) {
  return String(s).replace(/[&<>"]/g, function(c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
  });
}

var root = document.documentElement;

/* 1. Theme controls */
function setTheme(t) {
  root.setAttribute("data-theme", t);
  set("theme", t);
  var bs = document.querySelectorAll("[data-set-theme]");
  for (var i = 0; i < bs.length; i++) {
    bs[i].setAttribute("aria-pressed", bs[i].getAttribute("data-set-theme") === t ? "true" : "false");
  }
}
setTheme(root.getAttribute("data-theme") || "paper");

var themeBtns = document.querySelectorAll("[data-set-theme]");
for (var i = 0; i < themeBtns.length; i++) {
  themeBtns[i].addEventListener("click", function(e) {
    setTheme(e.currentTarget.getAttribute("data-set-theme"));
  });
}

/* 2. Font size controls */
function changeFs(delta) {
  var c = parseInt(root.getAttribute("data-fs") || "1", 10);
  c = Math.max(0, Math.min(3, c + delta));
  root.setAttribute("data-fs", String(c));
  set("fs", String(c));
}
var upBtn = document.getElementById("fs-up");
var dnBtn = document.getElementById("fs-down");
if (upBtn) upBtn.addEventListener("click", function() { changeFs(1); });
if (dnBtn) dnBtn.addEventListener("click", function() { changeFs(-1); });

/* 3. Column Width controls */
var widths = ["narrow", "normal", "wide"];
var widthLabels = { narrow: "Поля: узкие", normal: "Поля: книжные", wide: "Поля: широкие" };
var widthBtn = document.getElementById("width-toggle");
function updateWidthBtn() {
  var cur = root.getAttribute("data-width") || "normal";
  if (widthBtn) widthBtn.textContent = widthLabels[cur] || "Поля";
}
updateWidthBtn();
if (widthBtn) {
  widthBtn.addEventListener("click", function() {
    var cur = root.getAttribute("data-width") || "normal";
    var idx = (widths.indexOf(cur) + 1) % widths.length;
    var next = widths[idx];
    root.setAttribute("data-width", next);
    set("width", next);
    updateWidthBtn();
  });
}

/* 4. Verse Line Numbers toggle */
var lnBtn = document.getElementById("ln-toggle");
function updateLnBtn() {
  var cur = root.getAttribute("data-ln") || "on";
  if (lnBtn) lnBtn.setAttribute("aria-pressed", cur === "on" ? "true" : "false");
}
updateLnBtn();
if (lnBtn) {
  lnBtn.addEventListener("click", function() {
    var cur = root.getAttribute("data-ln") || "on";
    var next = cur === "on" ? "off" : "on";
    root.setAttribute("data-ln", next);
    set("ln", next);
    updateLnBtn();
  });
}

/* 5. Scroll position & progress bar */
function getScrollFraction() {
  var h = document.documentElement;
  var max = h.scrollHeight - h.clientHeight;
  return max > 0 ? Math.min(1, Math.max(0, (window.pageYOffset || h.scrollTop) / max)) : 0;
}

var tick = false;
function onScroll() {
  if (tick) return;
  tick = true;
  requestAnimationFrame(function() {
    tick = false;
    var bar = document.getElementById("bar");
    var p = getScrollFraction();
    if (bar) bar.style.width = (p * 100).toFixed(1) + "%";
    var slug = document.body.getAttribute("data-slug");
    var title = document.body.getAttribute("data-title");
    if (slug && title) {
      set("last", JSON.stringify({ slug: slug, title: title, pos: +p.toFixed(3) }));
    }
  });
}
window.addEventListener("scroll", onScroll, { passive: true });

/* 6. Page-specific interactive bindings */
function initPageFeatures() {
  var body = document.body;
  var slug = body.getAttribute("data-slug");
  var title = body.getAttribute("data-title");

  onScroll();

  /* Bookmark button on reader pages */
  var bm = document.getElementById("bm");
  function paintBm() {
    if (!bm || !slug) return;
    var all = readJSON("bm", {});
    var on = !!all[slug];
    bm.setAttribute("aria-pressed", on ? "true" : "false");
    bm.textContent = on ? "Закладка стоит (снять)" : "Поставить закладку";
  }
  if (bm && slug) {
    paintBm();
    bm.onclick = function() {
      var all = readJSON("bm", {});
      if (all[slug]) {
        delete all[slug];
      } else {
        all[slug] = { title: title, pos: +getScrollFraction().toFixed(3) };
      }
      set("bm", JSON.stringify(all));
      paintBm();
    };
  }

  /* Role speech filter buttons */
  var roleBtns = document.querySelectorAll(".role-filter-btn");
  var speeches = document.querySelectorAll(".speech[data-speaker]");
  for (var r = 0; r < roleBtns.length; r++) {
    roleBtns[r].onclick = function(e) {
      var role = e.currentTarget.getAttribute("data-role");
      for (var k = 0; k < roleBtns.length; k++) {
        roleBtns[k].setAttribute("aria-pressed", roleBtns[k] === e.currentTarget ? "true" : "false");
      }
      for (var s = 0; s < speeches.length; s++) {
        var sp = speeches[s].getAttribute("data-speaker");
        if (role === "all") {
          speeches[s].classList.remove("role-highlighted", "role-dimmed");
        } else if (sp === role) {
          speeches[s].classList.add("role-highlighted");
          speeches[s].classList.remove("role-dimmed");
        } else {
          speeches[s].classList.remove("role-highlighted");
          speeches[s].classList.add("role-dimmed");
        }
      }
    };
  }

  /* Inline footnotes */
  var fnRefs = document.querySelectorAll(".fn-ref[data-fn]");
  for (var f = 0; f < fnRefs.length; f++) {
    fnRefs[f].onclick = function(e) {
      var id = e.currentTarget.getAttribute("data-fn");
      var box = document.getElementById(id);
      if (!box) return;
      var open = !box.hidden;
      box.hidden = open;
      e.currentTarget.setAttribute("aria-expanded", open ? "false" : "true");
    };
  }

  /* Home page features: resume banner, bookmarks list, TOC filter chips */
  var isHome = body.classList.contains("page-home");
  if (isHome) {
    var last = readJSON("last", null);
    var rs = document.getElementById("resume");
    if (last && last.slug && rs) {
      rs.hidden = false;
      rs.innerHTML = 'Вы остановились на главе: <a href="' + esc(last.slug) + '.html#pos=' + last.pos + '"><strong>' + esc(last.title) + '</strong></a> (прочитано ' + Math.round(last.pos * 100) + '%)';
    }
    var bmBox = document.getElementById("mine");
    var bmList = document.getElementById("bm-list");
    function renderBookmarksList() {
      if (!bmBox || !bmList) return;
      var all = readJSON("bm", {});
      var ks = Object.keys(all);
      bmBox.hidden = ks.length === 0;
      bmList.innerHTML = "";
      ks.forEach(function(k) {
        var li = document.createElement("li");
        li.innerHTML = '<a href="' + esc(k) + '.html#pos=' + all[k].pos + '">' + esc(all[k].title) + ' (' + Math.round(all[k].pos * 100) + '%)</a><button type="button" data-del="' + esc(k) + '">Удалить</button>';
        bmList.appendChild(li);
      });
    }
    if (bmList) {
      bmList.onclick = function(e) {
        var k = e.target && e.target.getAttribute && e.target.getAttribute("data-del");
        if (!k) return;
        var all = readJSON("bm", {});
        delete all[k];
        set("bm", JSON.stringify(all));
        renderBookmarksList();
      };
      renderBookmarksList();
    }

    var chips = document.querySelectorAll(".chip[data-filter]");
    var groups = document.querySelectorAll(".toc-group[data-group]");
    for (var j = 0; j < chips.length; j++) {
      chips[j].onclick = function(e) {
        var flt = e.currentTarget.getAttribute("data-filter");
        for (var a = 0; a < chips.length; a++) {
          chips[a].setAttribute("aria-pressed", chips[a] === e.currentTarget ? "true" : "false");
        }
        for (var b = 0; b < groups.length; b++) {
          groups[b].hidden = !(flt === "all" || groups[b].getAttribute("data-group") === flt);
        }
      };
    }
  }
}

/* 7. Progressive Multi-Page Navigation (works both with static .html files and single-file preview) */
function applyHashScroll(hash) {
  if (!hash) {
    window.scrollTo(0, 0);
    return;
  }
  var m = hash.match(/^#pos=([0-9.]+)/);
  if (m) {
    var frac = parseFloat(m[1]);
    requestAnimationFrame(function() {
      var h = document.documentElement;
      window.scrollTo(0, (h.scrollHeight - h.clientHeight) * frac);
    });
    return;
  }
  var id = hash.slice(1);
  var el = document.getElementById(id);
  if (el) {
    el.scrollIntoView();
  } else {
    window.scrollTo(0, 0);
  }
}

function loadPageInPlace(fileName, hash, pushHistory) {
  var pageData = PAGES[fileName];
  if (!pageData) return false;

  var container = document.getElementById("page-container");
  if (container) {
    container.innerHTML = pageData.bodyHtml;
  } else {
    var mainEl = document.querySelector("main");
    if (mainEl) mainEl.outerHTML = pageData.bodyHtml;
  }

  document.title = pageData.title;
  document.body.className = pageData.bodyClass;
  document.body.setAttribute("data-page", pageData.file);
  if (pageData.isHome) {
    document.body.removeAttribute("data-slug");
    document.body.removeAttribute("data-title");
  } else {
    document.body.setAttribute("data-slug", pageData.slug);
    document.body.setAttribute("data-title", pageData.dataTitle);
  }

  var navLinks = document.querySelectorAll(".top .links a");
  for (var i = 0; i < navLinks.length; i++) {
    var href = navLinks[i].getAttribute("href");
    if (href === pageData.navCurrent) {
      navLinks[i].setAttribute("aria-current", "page");
    } else {
      navLinks[i].removeAttribute("aria-current");
    }
  }

  if (pushHistory) {
    try {
      history.pushState({ file: fileName, hash: hash || "" }, pageData.title, fileName + (hash || ""));
    } catch (e) {}
  }

  initPageFeatures();
  applyHashScroll(hash);
  return true;
}

document.addEventListener("click", function(e) {
  var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
  if (!a) return;
  if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  var rawHref = a.getAttribute("href");
  if (!rawHref || rawHref.indexOf("http") === 0 || rawHref.indexOf("mailto:") === 0) return;

  if (rawHref.charAt(0) === "#") {
    e.preventDefault();
    applyHashScroll(rawHref);
    return;
  }

  var parts = rawHref.split("#");
  var filePart = parts[0].replace(/^\\.\\//, "");
  var hashPart = parts[1] ? "#" + parts[1] : "";

  if (PAGES[filePart]) {
    e.preventDefault();
    var modal = document.getElementById("search-modal");
    if (modal) modal.hidden = true;
    loadPageInPlace(filePart, hashPart, true);
  }
});

window.addEventListener("popstate", function(e) {
  if (e.state && e.state.file && PAGES[e.state.file]) {
    loadPageInPlace(e.state.file, e.state.hash || "", false);
  } else {
    var pathName = (location.pathname.split("/").pop() || "index.html");
    if (PAGES[pathName]) {
      loadPageInPlace(pathName, location.hash || "", false);
    }
  }
});

/* 8. Keyboard Prev/Next navigation & Search shortcut */
document.addEventListener("keydown", function(e) {
  var modal = document.getElementById("search-modal");
  if (e.key === "Escape" && modal && !modal.hidden) {
    modal.hidden = true;
    return;
  }
  if (e.altKey || e.ctrlKey || e.metaKey) return;
  var tag = e.target && e.target.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA") return;

  if (e.key === "/") {
    e.preventDefault();
    openSearch();
    return;
  }

  var rel = e.key === "ArrowRight" ? "next" : e.key === "ArrowLeft" ? "prev" : null;
  if (!rel) return;
  var link = document.querySelector('a[rel="' + rel + '"]');
  if (link) link.click();
});

/* 9. Full-text Search Modal */
var searchModal = document.getElementById("search-modal");
var searchInput = document.getElementById("search-input");
var searchResults = document.getElementById("search-results");
var searchOpenBtn = document.getElementById("search-open");
var searchCloseBtn = document.getElementById("search-close");

function renderSearchResults(q) {
  if (!searchResults) return;
  searchResults.innerHTML = "";
  var query = (q || "").trim().toLowerCase();
  if (!query) {
    SEARCH_INDEX.forEach(function(item) {
      var li = document.createElement("li");
      li.innerHTML = '<a href="' + esc(item.file) + '"><span class="sr-title">' + esc(item.title) + '</span><span class="sr-snippet">' + esc(item.text.slice(0, 145)) + '…</span></a>';
      searchResults.appendChild(li);
    });
    return;
  }
  var matches = 0;
  SEARCH_INDEX.forEach(function(item) {
    var hay = (item.title + " " + item.text).toLowerCase();
    var idx = hay.indexOf(query);
    if (idx !== -1) {
      matches++;
      var start = Math.max(0, idx - 45);
      var snippet = (start > 0 ? "…" : "") + item.text.slice(start, start + 150) + "…";
      var li = document.createElement("li");
      li.innerHTML = '<a href="' + esc(item.file) + '"><span class="sr-title">' + esc(item.title) + '</span><span class="sr-snippet">' + esc(snippet) + '</span></a>';
      searchResults.appendChild(li);
    }
  });
  if (matches === 0) {
    var empty = document.createElement("li");
    empty.style.padding = "0.75rem 0.5rem";
    empty.style.color = "var(--muted)";
    empty.textContent = "По вашему запросу ничего не найдено. Попробуйте слова: Диана, Теодоро, Тристан, Икар, платок, Лудовико.";
    searchResults.appendChild(empty);
  }
}

function openSearch() {
  if (!searchModal) return;
  searchModal.hidden = false;
  renderSearchResults(searchInput ? searchInput.value : "");
  if (searchInput) searchInput.focus();
}

if (searchOpenBtn) searchOpenBtn.addEventListener("click", openSearch);
if (searchCloseBtn) searchCloseBtn.addEventListener("click", function() { searchModal.hidden = true; });
if (searchModal) {
  searchModal.addEventListener("click", function(e) {
    if (e.target === searchModal) searchModal.hidden = true;
  });
}
if (searchInput) {
  searchInput.addEventListener("input", function(e) {
    renderSearchResults(e.target.value);
  });
}

/* Initial setup on load */
initPageFeatures();
if (location.hash) {
  window.addEventListener("load", function() {
    applyHashScroll(location.hash);
  });
}
})();
`;

// Ensure directories exist
fs.mkdirSync(path.resolve("public/assets"), { recursive: true });
fs.mkdirSync(path.resolve("src"), { recursive: true });

// Write app.js to public/assets/app.js and src/app.js
fs.writeFileSync(path.resolve("public/assets/app.js"), appJsContent, "utf8");
fs.writeFileSync(path.resolve("src/app.js"), appJsContent, "utf8");

// Copy style.css to src/style.css as well
const cssContent = fs.readFileSync(path.resolve("public/assets/style.css"), "utf8");
fs.writeFileSync(path.resolve("src/style.css"), cssContent, "utf8");

// Write all standalone HTML files to public/ AND to project root
for (const page of PAGES_TO_WRITE) {
  const htmlPublic = renderFullDocument(page, false);
  fs.writeFileSync(path.resolve("public", page.file), htmlPublic, "utf8");

  if (page.file === "index.html") {
    // Root index.html uses /src/style.css and /src/app.js so vite build bundles it cleanly
    const htmlRootIndex = renderFullDocument(page, true);
    fs.writeFileSync(path.resolve("index.html"), htmlRootIndex, "utf8");
  } else {
    // Also place standalone .html files in project root
    fs.writeFileSync(path.resolve(page.file), htmlPublic, "utf8");
  }
}

console.log("Generated", PAGES_TO_WRITE.length, "HTML files and assets successfully.");
