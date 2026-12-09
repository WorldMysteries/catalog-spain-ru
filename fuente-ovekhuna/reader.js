(function () {
  var PAGES = [
    { id: "almagro", href: "almagro.html", act: "1", n: "I·1", title: "Альмагро: крест и война за корону", tag: "завязка" },
    { id: "devushki", href: "devushki.html", act: "1", n: "I·2", title: "Площадь: гордость Лауренсии", tag: "деревня" },
    { id: "vstrecha", href: "vstrecha.html", act: "1", n: "I·3", title: "Встреча, которую ждали не так", tag: "приём" },
    { id: "medina", href: "medina.html", act: "1", n: "I·4", title: "Медина-дель-Кампо: короли слушают", tag: "короли" },
    { id: "ruchei", href: "ruchei.html", act: "1", n: "I·5", title: "У ручья: чужой арбалет", tag: "поворот" },
    { id: "chest", href: "chest.html", act: "2", n: "II·1", title: "Честь, которой «не бывает»", tag: "честь" },
    { id: "hasinta", href: "hasinta.html", act: "2", n: "II·2", title: "Хасинта и плети", tag: "обида" },
    { id: "slovo", href: "slovo.html", act: "2", n: "II·3", title: "Слово, которое ещё можно дать", tag: "согласие" },
    { id: "svadba", href: "svadba.html", act: "2", n: "II·4", title: "Свадьба и сломанная вара", tag: "узел" },
    { id: "rech", href: "rech.html", act: "3", n: "III·1", title: "Вы овцы, а не люди", tag: "речь" },
    { id: "shturm", href: "shturm.html", act: "3", n: "III·2", title: "Дом, где готовили виселицу", tag: "восстание" },
    { id: "donos", href: "donos.html", act: "3", n: "III·3", title: "Донос единственного уцелевшего", tag: "суд" },
    { id: "formula", href: "formula.html", act: "3", n: "III·4", title: "Одна фраза на всех", tag: "уговор" },
    { id: "pytki", href: "pytki.html", act: "3", n: "III·5", title: "То, что слышно из-за двери", tag: "пытка" },
    { id: "milost", href: "milost.html", act: "3", n: "III·6", title: "Тордесильяс: прощение поневоле", tag: "милость" },
    { id: "posleslovie", href: "posleslovie.html", act: "0", n: "·", title: "Послесловие: хроника, сцена, толкования", tag: "послесловие" }
  ];

  var THEMES = [
    { id: "pergament", name: "Пергамен" },
    { id: "noche", name: "Ночь" },
    { id: "campo", name: "Поле" }
  ];
  var SIZES = ["s", "m", "l", "xl"];
  var MEASURES = ["narrow", "std", "wide"];
  var KEY = {
    theme: "fo-theme",
    size: "fo-size",
    measure: "fo-measure",
    marks: "fo-marks",
    read: "fo-read",
    last: "fo-last",
    notes: "fo-notes",
    scroll: "fo-scroll"
  };

  function load(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      if (raw == null) return fallback;
      return JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  }
  function save(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
  }

  var pageId = document.body.getAttribute("data-page") || "";
  var pageIndex = -1;
  for (var i = 0; i < PAGES.length; i++) if (PAGES[i].id === pageId) pageIndex = i;
  var page = pageIndex >= 0 ? PAGES[pageIndex] : null;

  var theme = load(KEY.theme, null);
  if (!theme && window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches) theme = "noche";
  if (!theme) theme = "pergament";
  var size = load(KEY.size, "m");
  var measure = load(KEY.measure, "std");
  document.documentElement.setAttribute("data-theme", theme);
  document.documentElement.setAttribute("data-size", size);
  document.documentElement.setAttribute("data-measure", measure);

  if (page) save(KEY.last, page.id);

  var bar = document.querySelector(".progress");
  var readMarked = false;
  function onScroll() {
    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;
    var ratio = max > 0 ? window.scrollY / max : 0;
    if (bar) bar.style.width = Math.min(100, ratio * 100) + "%";
    var top = document.querySelector("[data-action='top']");
    if (top) top.hidden = window.scrollY < 700;
    if (page && !readMarked && ratio > 0.86) {
      readMarked = true;
      var read = load(KEY.read, {});
      read[page.id] = true;
      save(KEY.read, read);
      paintRead();
    }
    rememberScroll();
  }
  var scrollTimer = 0;
  function rememberScroll() {
    if (!pageId || location.hash) return;
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(function () {
      var map = load(KEY.scroll, {});
      map[pageId] = window.scrollY;
      save(KEY.scroll, map);
    }, 280);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (pageId && !location.hash) {
    var saved = load(KEY.scroll, {});
    var y = saved[pageId] || 0;
    if (y > 480) {
      requestAnimationFrame(function () { window.scrollTo(0, y); });
      var toast = document.createElement("div");
      toast.className = "toast";
      toast.innerHTML = "<span>Вы остановились здесь</span>";
      var btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = "В начало главы";
      btn.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
        var map = load(KEY.scroll, {});
        map[pageId] = 0;
        save(KEY.scroll, map);
        toast.remove();
      });
      toast.appendChild(btn);
      document.body.appendChild(toast);
      setTimeout(function () { if (toast.parentNode) toast.remove(); }, 7000);
    }
  }

  function cycle(list, current, dir) {
    var i = list.indexOf(current);
    if (i < 0) i = 0;
    return list[(i + dir + list.length) % list.length];
  }
  function applyTheme(id) {
    theme = id;
    document.documentElement.setAttribute("data-theme", id);
    save(KEY.theme, id);
    paintControls();
  }
  function applySize(id) {
    size = id;
    document.documentElement.setAttribute("data-size", id);
    save(KEY.size, id);
  }
  function applyMeasure(id) {
    measure = id;
    document.documentElement.setAttribute("data-measure", id);
    save(KEY.measure, id);
  }

  function marks() { return load(KEY.marks, []); }
  function isMarked() { return marks().indexOf(pageId) !== -1; }
  function toggleMark() {
    if (!page) return;
    var list = marks();
    var at = list.indexOf(page.id);
    if (at === -1) list.push(page.id);
    else list.splice(at, 1);
    save(KEY.marks, list);
    paintControls();
    var live = document.getElementById("live");
    if (live) live.textContent = at === -1 ? "Закладка поставлена" : "Закладка снята";
  }

  function paintControls() {
    document.querySelectorAll("[data-action='bookmark']").forEach(function (btn) {
      var on = isMarked();
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      btn.textContent = on ? "В закладках" : "Закладка";
    });
    document.querySelectorAll("[data-theme-id]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-theme-id") === theme ? "true" : "false");
    });
    var themeBtn = document.querySelector("[data-action='theme']");
    if (themeBtn) {
      var name = "Тема";
      THEMES.forEach(function (t) { if (t.id === theme) name = t.name; });
      themeBtn.textContent = name;
    }
  }

  function paintRead() {
    var read = load(KEY.read, {});
    document.querySelectorAll(".entry[data-id]").forEach(function (a) {
      a.classList.toggle("is-read", !!read[a.getAttribute("data-id")]);
    });
    var stat = document.getElementById("readstat");
    if (stat) {
      var n = 0;
      PAGES.forEach(function (p) { if (read[p.id]) n++; });
      stat.textContent = n ? "Прочитано " + n + " из " + PAGES.length : "Ни одна глава ещё не дочитана до конца";
    }
    document.querySelectorAll(".spine a").forEach(function (a) {
      var id = a.getAttribute("data-id");
      a.classList.toggle("is-read", !!read[id]);
      a.classList.toggle("is-current", id === pageId);
    });
  }

  function buildSpine() {
    var host = document.getElementById("spine");
    if (!host) return;
    host.innerHTML = "";
    PAGES.forEach(function (p) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = p.href;
      a.setAttribute("data-id", p.id);
      a.title = p.title;
      a.setAttribute("aria-label", p.title);
      if (p.id === pageId) a.setAttribute("aria-current", "page");
      li.appendChild(a);
      host.appendChild(li);
    });
    paintRead();
  }

  function go(dir) {
    if (pageIndex < 0) return;
    var next = PAGES[pageIndex + dir];
    if (next) location.href = next.href;
  }

  var speaking = false;
  function stopSpeak() {
    if (window.speechSynthesis) speechSynthesis.cancel();
    speaking = false;
    document.querySelectorAll("[data-action='listen']").forEach(function (b) { b.textContent = "Слушать"; });
  }
  function listen() {
    if (!window.speechSynthesis) return;
    if (speaking || speechSynthesis.speaking || speechSynthesis.pending) {
      stopSpeak();
      return;
    }
    var nodes = document.querySelectorAll("#text h1, #text .lede, .prose h2, .prose p");
    var chunks = [];
    nodes.forEach(function (n) {
      var t = (n.textContent || "").replace(/\s+/g, " ").trim();
      if (t) chunks.push(t);
    });
    if (!chunks.length) return;
    speaking = true;
    document.querySelectorAll("[data-action='listen']").forEach(function (b) { b.textContent = "Стоп"; });
    var i = 0;
    var next = function () {
      if (!speaking || i >= chunks.length) { stopSpeak(); return; }
      var u = new SpeechSynthesisUtterance(chunks[i++]);
      u.lang = "ru-RU";
      u.rate = 0.94;
      u.onend = next;
      u.onerror = function () { stopSpeak(); };
      speechSynthesis.speak(u);
    };
    next();
  }
  window.addEventListener("pagehide", stopSpeak);

  function openDrawer() {
    var d = document.getElementById("drawer");
    if (!d) return;
    d.hidden = false;
    paintDrawer();
    var s = d.querySelector("input");
    if (s) s.focus();
  }
  function closeDrawer() {
    var d = document.getElementById("drawer");
    if (d) d.hidden = true;
  }
  function openHelp() {
    var h = document.getElementById("help");
    if (h) h.hidden = false;
  }
  function closeHelp() {
    var h = document.getElementById("help");
    if (h) h.hidden = true;
  }

  function paintDrawer() {
    var list = document.getElementById("drawer-list");
    if (!list) return;
    var q = (document.getElementById("drawer-q") || {}).value || "";
    q = q.trim().toLowerCase();
    list.innerHTML = "";
    PAGES.forEach(function (p, idx) {
      var blob = (p.title + " " + p.tag + " " + p.n).toLowerCase();
      if (q && blob.indexOf(q) === -1) return;
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = p.href;
      if (p.id === pageId) a.className = "is-current";
      a.innerHTML = "<span class='n'>" + (idx + 1) + "</span><span><strong>" + p.title + "</strong><small>" + p.n + " · " + p.tag + "</small></span>";
      li.appendChild(a);
      list.appendChild(li);
    });
    var marksHost = document.getElementById("mark-list");
    if (marksHost) {
      var ids = marks();
      marksHost.innerHTML = "";
      if (!ids.length) {
        marksHost.innerHTML = "<li class='empty-quiet'>Пока пусто. Клавиша B запомнит главу.</li>";
      } else {
        ids.forEach(function (id) {
          var p = null;
          PAGES.forEach(function (item) { if (item.id === id) p = item; });
          if (!p) return;
          var li = document.createElement("li");
          li.innerHTML = "<a href='" + p.href + "'><span class='n'>★</span><span><strong>" + p.title + "</strong></span></a>";
          marksHost.appendChild(li);
        });
      }
    }
    var notesHost = document.getElementById("note-list");
    if (notesHost) {
      var notes = load(KEY.notes, {});
      notesHost.innerHTML = "";
      var any = false;
      PAGES.forEach(function (p) {
        if (!notes[p.id]) return;
        any = true;
        var li = document.createElement("li");
        var preview = String(notes[p.id]).replace(/\s+/g, " ").slice(0, 80);
        li.innerHTML = "<a href='" + p.href + "#scribble'><span class='n'>✎</span><span><strong>" + p.title + "</strong><small>" + preview + "</small></span></a>";
        notesHost.appendChild(li);
      });
      if (!any) notesHost.innerHTML = "<li class='empty-quiet'>Заметок пока нет.</li>";
    }
    paintControls();
  }

  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-action]");
    if (!t) return;
    var action = t.getAttribute("data-action");
    if (action === "contents") {
      e.preventDefault();
      openDrawer();
    } else if (action === "close-drawer") closeDrawer();
    else if (action === "help") openHelp();
    else if (action === "close-help") closeHelp();
    else if (action === "theme") applyTheme(cycle(THEMES.map(function (x) { return x.id; }), theme, 1));
    else if (action === "theme-set") applyTheme(t.getAttribute("data-theme-id"));
    else if (action === "size-down") applySize(SIZES[Math.max(0, SIZES.indexOf(size) - 1)]);
    else if (action === "size-up") applySize(SIZES[Math.min(SIZES.length - 1, SIZES.indexOf(size) + 1)]);
    else if (action === "measure") applyMeasure(cycle(MEASURES, measure, 1));
    else if (action === "bookmark") toggleMark();
    else if (action === "listen") listen();
    else if (action === "top") window.scrollTo({ top: 0, behavior: "smooth" });
    else if (action === "filter") {
      document.querySelectorAll("[data-action='filter']").forEach(function (b) { b.classList.remove("is-on"); });
      t.classList.add("is-on");
      var f = t.getAttribute("data-filter");
      document.querySelectorAll("[data-act-block]").forEach(function (sec) {
        sec.hidden = f !== "all" && sec.getAttribute("data-act-block") !== f;
      });
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { closeDrawer(); closeHelp(); return; }
    var typing = e.target && e.target.closest && e.target.closest("input, textarea");
    if (e.key === "/" && !typing) {
      var q = document.getElementById("q") || document.getElementById("drawer-q");
      if (document.getElementById("q")) {
        e.preventDefault();
        document.getElementById("q").focus();
      } else if (page) {
        e.preventDefault();
        openDrawer();
      }
      return;
    }
    if (typing || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === "b" || e.key === "B" || e.key === "и" || e.key === "И") toggleMark();
    else if (e.key === "t" || e.key === "T" || e.key === "е" || e.key === "Е") applyTheme(cycle(THEMES.map(function (x) { return x.id; }), theme, 1));
    else if (e.key === "n" || e.key === "N" || e.key === "т" || e.key === "Т" || e.key === "]") go(1);
    else if (e.key === "p" || e.key === "P" || e.key === "з" || e.key === "З" || e.key === "[") go(-1);
    else if (e.key === "+" || e.key === "=") applySize(SIZES[Math.min(SIZES.length - 1, SIZES.indexOf(size) + 1)]);
    else if (e.key === "-" || e.key === "_") applySize(SIZES[Math.max(0, SIZES.indexOf(size) - 1)]);
    else if (e.key === "m" || e.key === "M" || e.key === "ь" || e.key === "Ь") applyMeasure(cycle(MEASURES, measure, 1));
    else if (e.key === "c" || e.key === "C" || e.key === "с" || e.key === "С") openDrawer();
    else if (e.key === "?" || e.key === "h") openHelp();
    else if (e.key === "l" || e.key === "L" || e.key === "д" || e.key === "Д") listen();
  });

  var drawerQ = document.getElementById("drawer-q");
  if (drawerQ) drawerQ.addEventListener("input", paintDrawer);

  var indexQ = document.getElementById("q");
  if (indexQ) {
    indexQ.addEventListener("input", function () {
      var q = indexQ.value.trim().toLowerCase();
      if (q) {
        document.querySelectorAll("[data-act-block]").forEach(function (sec) { sec.hidden = false; });
        document.querySelectorAll("[data-action='filter']").forEach(function (b) {
          b.classList.toggle("is-on", b.getAttribute("data-filter") === "all");
        });
      }
      var n = 0;
      document.querySelectorAll(".entry").forEach(function (a) {
        var blob = (a.getAttribute("data-keys") || "") + " " + a.textContent;
        var ok = !q || blob.toLowerCase().indexOf(q) !== -1;
        a.hidden = !ok;
        if (ok) n++;
        if (q && ok) {
          a.querySelectorAll("h3, p").forEach(function (node) {
            var text = node.textContent;
            node.innerHTML = "";
            var low = text.toLowerCase();
            var i = low.indexOf(q);
            if (i === -1) { node.textContent = text; return; }
            node.appendChild(document.createTextNode(text.slice(0, i)));
            var mark = document.createElement("mark");
            mark.textContent = text.slice(i, i + q.length);
            node.appendChild(mark);
            node.appendChild(document.createTextNode(text.slice(i + q.length)));
          });
        } else {
          a.querySelectorAll("h3, p").forEach(function (node) {
            node.textContent = node.textContent;
          });
        }
      });
      var empty = document.getElementById("empty");
      if (empty) empty.hidden = n !== 0;
    });
  }

  var last = load(KEY.last, null);
  var cont = document.getElementById("continue");
  if (cont && last && last !== "index") {
    var item = null;
    PAGES.forEach(function (p) { if (p.id === last) item = p; });
    if (item) {
      cont.hidden = false;
      cont.href = item.href;
      cont.innerHTML = "<span>Продолжить</span><strong>" + item.title + "</strong>";
    }
  }

  var scribble = document.getElementById("scribble");
  if (scribble && pageId) {
    var notes = load(KEY.notes, {});
    if (notes[pageId]) scribble.value = notes[pageId];
    var saved = document.getElementById("saved");
    var timer = 0;
    scribble.addEventListener("input", function () {
      clearTimeout(timer);
      timer = setTimeout(function () {
        var all = load(KEY.notes, {});
        if (scribble.value.trim()) all[pageId] = scribble.value;
        else delete all[pageId];
        save(KEY.notes, all);
        if (saved) {
          saved.hidden = false;
          setTimeout(function () { saved.hidden = true; }, 1600);
        }
      }, 280);
    });
  }

  if (!window.speechSynthesis) {
    document.querySelectorAll("[data-action='listen']").forEach(function (b) { b.hidden = true; });
  }

  buildSpine();
  paintControls();
  paintRead();

  var drawer = document.getElementById("drawer");
  if (drawer) {
    drawer.addEventListener("click", function (e) {
      if (e.target === drawer) closeDrawer();
    });
  }
  var help = document.getElementById("help");
  if (help) help.addEventListener("click", function (e) { if (e.target === help) closeHelp(); });
})();
