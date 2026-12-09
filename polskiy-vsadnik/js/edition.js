(function () {
  var KEY = "vsadnik-reader-v1";
  var root = document.documentElement;
  var body = document.body;
  var pageId = body.getAttribute("data-page") || "";

  function load() {
    try {
      return JSON.parse(localStorage.getItem(KEY)) || {};
    } catch (e) {
      return {};
    }
  }
  function save(state) {
    localStorage.setItem(KEY, JSON.stringify(state));
  }

  var state = load();
  if (!state.theme) state.theme = "paper";
  if (state.size === undefined || state.size === null) state.size = 1;
  if (!state.read) state.read = {};
  if (!state.marks) state.marks = [];

  function apply() {
    root.setAttribute("data-theme", state.theme);
    root.setAttribute("data-size", String(state.size));
  }
  apply();

  var themes = [
    { id: "paper", label: "Бумага" },
    { id: "sepia", label: "Сепия" },
    { id: "night", label: "Ночь" }
  ];
  function themeLabel(id) {
    for (var i = 0; i < themes.length; i++) if (themes[i].id === id) return themes[i].label;
    return "Бумага";
  }
  function cycleTheme() {
    var idx = 0;
    for (var i = 0; i < themes.length; i++) if (themes[i].id === state.theme) idx = i;
    state.theme = themes[(idx + 1) % themes.length].id;
    apply();
    save(state);
    paintThemeBtn();
  }
  function paintThemeBtn() {
    var btn = document.getElementById("themeBtn");
    if (!btn) return;
    btn.textContent = themeLabel(state.theme);
    btn.setAttribute("aria-label", "Тема оформления: " + themeLabel(state.theme));
  }

  function episodes() {
    var cat = window.CATALOG;
    if (!cat) return [];
    var out = [];
    cat.parts.forEach(function (part) {
      part.episodes.forEach(function (ep, i) {
        out.push({
          id: ep.id,
          file: ep.file,
          title: ep.title,
          deck: ep.deck,
          minutes: ep.minutes,
          year: ep.year,
          people: ep.people || [],
          text: ep.text || "",
          partId: part.id,
          partTitle: part.title,
          partNum: part.num,
          index: i + 1,
          global: out.length + 1
        });
      });
    });
    return out;
  }

  function currentEpisode() {
    var all = episodes();
    for (var i = 0; i < all.length; i++) if (all[i].id === pageId) return { ep: all[i], i: i, all: all };
    return null;
  }

  var themeBtn = document.getElementById("themeBtn");
  if (themeBtn) {
    paintThemeBtn();
    themeBtn.addEventListener("click", cycleTheme);
  }
  var smaller = document.getElementById("fontSmaller");
  var larger = document.getElementById("fontLarger");
  function syncFont() {
    if (smaller) smaller.disabled = state.size <= 0;
    if (larger) larger.disabled = state.size >= 3;
  }
  syncFont();
  if (smaller) smaller.addEventListener("click", function () {
    state.size = Math.max(0, state.size - 1);
    apply(); save(state); syncFont();
  });
  if (larger) larger.addEventListener("click", function () {
    state.size = Math.min(3, state.size + 1);
    apply(); save(state); syncFont();
  });

  function isMarked() {
    return state.marks.some(function (m) { return m.id === pageId; });
  }
  function paintMark() {
    var btn = document.getElementById("markBtn");
    if (!btn) return;
    var on = isMarked();
    btn.setAttribute("aria-pressed", on ? "true" : "false");
    btn.setAttribute("aria-label", on ? "Убрать закладку" : "Поставить закладку");
    btn.innerHTML = on ? "★" : "☆";
  }
  function toggleMark() {
    if (!pageId) return;
    var titleEl = document.querySelector("h1");
    var title = titleEl ? titleEl.textContent.trim() : pageId;
    if (isMarked()) {
      state.marks = state.marks.filter(function (m) { return m.id !== pageId; });
    } else {
      state.marks.unshift({ id: pageId, title: title, file: location.pathname.split("/").pop() || "index.html", ts: Date.now() });
    }
    save(state);
    paintMark();
    renderMarks();
  }
  var markBtn = document.getElementById("markBtn");
  if (markBtn) {
    paintMark();
    markBtn.addEventListener("click", toggleMark);
  }

  function renderMarks() {
    var box = document.getElementById("markList");
    if (!box) return;
    if (!state.marks.length) {
      box.innerHTML = "<p class=\"note-small\">Закладок пока нет. На любой странице кнопка со звездой запомнит место.</p>";
      return;
    }
    box.innerHTML = state.marks.map(function (m) {
      return "<a class=\"search-hit\" href=\"" + m.file + "\"><b>" + escapeHtml(m.title) + "</b><p>Закладка · " + new Date(m.ts).toLocaleDateString("ru-RU") + "</p></a>";
    }).join("");
  }
  renderMarks();

  var bar = document.getElementById("scrollProgress");
  var article = document.querySelector(".sheet, .page-head");
  function onScroll() {
    var doc = document.documentElement;
    var max = doc.scrollHeight - doc.clientHeight;
    var p = max > 0 ? doc.scrollTop / max : 0;
    if (bar) bar.style.width = (p * 100) + "%";
    if (pageId && body.getAttribute("data-kind") === "episode" && p > 0.72 && !state.read[pageId]) {
      state.read[pageId] = Date.now();
      save(state);
      paintCounts();
    }
    if (pageId && p > 0.04) {
      state.last = { id: pageId, file: location.pathname.split("/").pop() || "index.html", scroll: doc.scrollTop, ts: Date.now() };
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("beforeunload", function () {
    if (state.last) save(state);
  });
  window.addEventListener("pagehide", function () {
    if (state.last) save(state);
  });
  onScroll();

  if (sessionStorage.getItem("vsadnik-resume") === pageId) {
    sessionStorage.removeItem("vsadnik-resume");
    var last = state.last;
    if (last && last.id === pageId && last.scroll) {
      requestAnimationFrame(function () { window.scrollTo(0, last.scroll); });
    }
  }

  function paintCounts() {
    var all = episodes();
    var readN = all.filter(function (e) { return state.read[e.id]; }).length;
    document.querySelectorAll("[data-read-count]").forEach(function (el) {
      el.textContent = readN + " из " + all.length;
    });
    document.querySelectorAll("[data-read-bar]").forEach(function (el) {
      el.style.width = (all.length ? (readN / all.length) * 100 : 0) + "%";
    });
    document.querySelectorAll(".ep[data-id]").forEach(function (el) {
      if (state.read[el.getAttribute("data-id")]) el.classList.add("is-read");
    });
    var cont = document.getElementById("continueLink");
    if (cont && state.last && state.last.file) {
      cont.hidden = false;
      var a = cont.querySelector("a");
      if (a) {
        a.href = state.last.file;
        a.onclick = function () { sessionStorage.setItem("vsadnik-resume", state.last.id); };
      }
      var t = cont.querySelector("[data-continue-title]");
      var found = all.filter(function (e) { return e.id === state.last.id; })[0];
      if (t) t.textContent = found ? found.title : "последняя страница";
    }
    var bc = document.getElementById("bookCount");
    var cur = currentEpisode();
    if (bc && cur) bc.textContent = cur.i + 1 + " / " + cur.all.length;
    else if (bc && all.length) bc.textContent = readN + " / " + all.length;
  }
  paintCounts();

  function buildToc() {
    var box = document.getElementById("tocBody");
    if (!box || !window.CATALOG) return;
    var html = "";
    window.CATALOG.parts.forEach(function (part) {
      html += "<div class=\"toc-part\"><span>Часть " + part.num + "</span><strong>" + escapeHtml(part.title) + "</strong></div>";
      part.episodes.forEach(function (ep, i) {
        var cur = ep.id === pageId ? " current" : "";
        html += "<a class=\"toc-link" + cur + "\" href=\"" + ep.file + "\"><em>" + (i + 1) + "</em><span>" + escapeHtml(ep.title) + "<small>" + escapeHtml(ep.year || "") + "</small></span></a>";
      });
    });
    html += "<div class=\"toc-part\"><span>Издание</span><strong>Вокруг книги</strong></div>";
    (window.CATALOG.extras || []).forEach(function (ex) {
      html += "<a class=\"toc-link\" href=\"" + ex.file + "\"><em>·</em><span>" + escapeHtml(ex.title) + "</span></a>";
    });
    box.innerHTML = html;
  }
  buildToc();

  var overlay = document.getElementById("tocOverlay");
  var tocBtn = document.getElementById("tocBtn");
  function openToc() { if (overlay) { overlay.hidden = false; document.body.style.overflow = "hidden"; } }
  function closeToc() { if (overlay) { overlay.hidden = true; document.body.style.overflow = ""; } }
  if (tocBtn) tocBtn.addEventListener("click", openToc);
  if (overlay) {
    overlay.addEventListener("click", function (e) { if (e.target === overlay) closeToc(); });
    var closeBtn = document.getElementById("tocClose");
    if (closeBtn) closeBtn.addEventListener("click", closeToc);
  }

  document.addEventListener("keydown", function (e) {
    var tag = (e.target && e.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA" || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === "Escape") closeToc();
    if (e.key === "t" || e.key === "T" || e.key === "е" || e.key === "Е") cycleTheme();
    if (e.key === "b" || e.key === "B" || e.key === "и" || e.key === "И") toggleMark();
    if (e.key === "o" || e.key === "O" || e.key === "щ" || e.key === "Щ") openToc();
    if (e.key === "/" ) {
      var s = document.getElementById("q");
      if (s) { e.preventDefault(); s.focus(); }
      else location.href = "poisk.html";
    }
    if (body.getAttribute("data-kind") === "episode" && (e.key === "ArrowRight" || e.key === "ArrowLeft")) {
      var link = document.querySelector(e.key === "ArrowRight" ? ".pager .next" : ".pager .prev");
      if (link && link.getAttribute("href")) location.href = link.getAttribute("href");
    }
  });

  function typograf(scope) {
    if (!scope) return;
    var shorts = "в|и|к|с|о|у|а|я|но|не|на|по|из|от|до|за|об|со|ко|во|ни|же|бы|ли|то";
    var re = new RegExp("(^|[\\s«(])(" + shorts + ")\\s+", "gi");
    var walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT, null);
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (node) {
      if (!node.nodeValue || !node.nodeValue.trim()) return;
      node.nodeValue = node.nodeValue.replace(re, function (_, a, w) { return a + w + "\u00A0"; });
    });
  }
  typograf(document.querySelector(".prose"));
  typograf(document.querySelector(".deck"));

  var q = document.getElementById("q");
  var results = document.getElementById("results");
  var count = document.getElementById("searchCount");
  function highlight(text, query) {
    var safe = escapeHtml(text);
    if (!query) return safe;
    var re = new RegExp("(" + query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "ig");
    return safe.replace(re, "<mark>$1</mark>");
  }
  function runSearch() {
    if (!q || !results || !window.CATALOG) return;
    var query = q.value.trim();
    var needle = query.toLowerCase();
    var pool = episodes().concat((window.CATALOG.people || []).map(function (p) {
      return { file: "personazhi.html#" + p.id, title: p.name, deck: p.role, text: p.bio || "", year: p.years || "", partTitle: "Герои", minutes: "" };
    }));
    (window.CATALOG.places || []).forEach(function (p) {
      pool.push({ file: "mesta.html#" + p.id, title: p.name, deck: p.kind, text: p.text || "", year: "", partTitle: "Места", minutes: "" });
    });
    (window.CATALOG.extras || []).forEach(function (ex) {
      pool.push({ file: ex.file, title: ex.title, deck: ex.deck || "", text: ex.text || "", year: "", partTitle: "Издание", minutes: "" });
    });
    var found = !needle ? pool.slice(0, 8) : pool.filter(function (item) {
      var blob = (item.title + " " + (item.deck || "") + " " + (item.text || "") + " " + (item.year || "") + " " + (item.people || []).join(" ")).toLowerCase();
      return blob.indexOf(needle) !== -1;
    });
    if (count) count.textContent = needle ? ("Найдено: " + found.length) : "Начните вводить имя, год или место";
    results.innerHTML = found.slice(0, 40).map(function (item) {
      var snippet = item.deck || (item.text || "").slice(0, 180);
      return "<a class=\"search-hit\" href=\"" + item.file + "\"><small class=\"years\">" + escapeHtml(item.partTitle || "") + (item.year ? " · " + escapeHtml(item.year) : "") + "</small><b>" + highlight(item.title, query) + "</b><p>" + highlight(snippet, query) + "</p></a>";
    }).join("") || "<p class=\"note-small\">Ничего не нашлось. Попробуйте «Галас», «мумия», «1973» или «Брюссель».</p>";
    var url = new URL(location.href);
    if (needle) url.searchParams.set("q", query); else url.searchParams.delete("q");
    history.replaceState(null, "", url.pathname + url.search);
  }
  if (q && results) {
    var initial = new URLSearchParams(location.search).get("q");
    if (initial) q.value = initial;
    q.addEventListener("input", runSearch);
    runSearch();
    q.focus();
  }

  document.querySelectorAll("[data-filter]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var key = btn.getAttribute("data-filter");
      document.querySelectorAll("[data-filter]").forEach(function (b) { b.setAttribute("aria-pressed", b === btn ? "true" : "false"); });
      document.querySelectorAll("[data-gen]").forEach(function (card) {
        card.hidden = key !== "all" && card.getAttribute("data-gen") !== key;
      });
    });
  });

  var clearBtn = document.getElementById("clearRead");
  if (clearBtn) clearBtn.addEventListener("click", function () {
    state.read = {};
    state.last = null;
    save(state);
    paintCounts();
    var cont = document.getElementById("continueLink");
    if (cont) cont.hidden = true;
  });

  function escapeHtml(s) {
    return String(s || "").replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" })[c];
    });
  }
})();
