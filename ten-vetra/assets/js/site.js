/* ============================================================
   Тень ветра — читальный зал. Общая логика сайта.
   Чистый JavaScript, без зависимостей.
   ============================================================ */
(function () {
  "use strict";

  var LS = {
    theme: "tv.theme",
    font: "tv.font",
    size: "tv.size",
    lh: "tv.lh",
    width: "tv.width",
    read: "tv.read",
    last: "tv.last",
  };

  /* ---------- Оглавление романа (структура оригинала) ---------- */
  var CHAPTERS = [
    {
      n: "I",
      slug: "/ctenie/01-kladbische-zabytyh-knig.html",
      t: "Кладбище забытых книг",
      y: "1945",
      d: "Туманное утро, лабиринт под старым городом и одна-единственная книга, которую Даниэль выбирает себе в спутницы.",
      k: "пролог даниэль семпере отец кладбище забытых книг книга хулиан каракс тень ветра",
    },
    {
      n: "II",
      slug: "/ctenie/02-dni-pepla.html",
      t: "Дни пепла",
      y: "1945–1949",
      d: "Кто уничтожает романы Каракса? Первый человек без лица, лавка Барсело, слепая Клара и нищий на улице.",
      k: "дни пепла барсело клара лаин кубер нищий фермин ромеро де торрес книжная лавка",
    },
    {
      n: "III",
      slug: "/ctenie/03-nishcheta-i-kompaniya.html",
      t: "Нищета и компания",
      y: "1950–1952",
      d: "Фермин получает имя, работу и врага: инспектор Фумеро входит в жизнь лавки на улице Санта-Анна.",
      k: "нищета и компания фермин фумеро монтжуик пытки беа агилар томас",
    },
    {
      n: "IV",
      slug: "/ctenie/04-genio-y-figura.html",
      t: "Гений и облик",
      y: "1953",
      d: "Шляпная лавка Фортуни, комната с рисунками и фотография девушки, которая всё объяснит — но не сразу.",
      k: "гений и облик фортуни шляпник фотография пенелопа альдая беа кладбище",
    },
    {
      n: "V",
      slug: "/ctenie/05-gorod-teney.html",
      t: "Город теней",
      y: "1954",
      d: "Особняк на проспекте Тибидабо, приют Хасинты Коронадо и Барселона, которая прячет прошлое за решётками.",
      k: "город теней тибидабо особняк альдая приют хасинта коронадо беа свидания",
    },
    {
      n: "VI",
      slug: "/ctenie/06-pamyat-o-yavivshihsya.html",
      t: "Нурия Монфорт. Память о явившихся",
      y: "1933–1955",
      d: "Рукопись, написанная в ночь перед смертью: Париж, издательство Кабестаньи и правда о Хулиане и Пенелопе.",
      k: "нурия монфорт рукопись память о явившихся париж кабестаньи микель молинер пенелопа правда",
    },
    {
      n: "VII",
      slug: "/ctenie/07-ten-vetra.html",
      t: "Тень ветра",
      y: "1955",
      d: "Ночь в заброшенном особняке, выстрел и рука ангела: чем закончилась история Фумеро, Лаина Кубера и Даниэля.",
      k: "тень ветра финал фумеро выстрел особняк фонтан ангел лаин кубер каракс",
    },
    {
      n: "VIII",
      slug: "/ctenie/08-martovskie-vody.html",
      t: "Мартовские воды · Действующие лица",
      y: "1954–1966",
      d: "Больничная палата, свадьба и сын по имени Хулиан. Десять лет спустя круг замыкается у входа на Кладбище.",
      k: "мартовские воды эпилог 1966 драматис персонэ беа свадьба сын хулиан борис лоран",
    },
  ];

  var PAGES = [
    { t: "Главная", s: "Обзор", u: "/", k: "главная обзор читальный зал" },
    {
      t: "Каталог чтения",
      s: "Навигация",
      u: "/katalog.html",
      k: "каталог оглавление список глав порядок чтения содержание",
    },
    {
      t: "Персонажи",
      s: "Галерея",
      u: "/geroi.html",
      k: "персонажи герои даниэль фермин нурия фумеро пенелопа клара беа хулиан",
    },
    {
      t: "Барселона романа",
      s: "География",
      u: "/mesta.html",
      k: "места барселона карта маршрут тибидабо монжуик четыре кота улица санта анна",
    },
    {
      t: "Кладбище забытых книг",
      s: "Мифология",
      u: "/kladbische.html",
      k: "кладбище забытых книг ритуал правила цикл игра ангела узник неба лабиринт духов",
    },
    {
      t: "Карлос Руис Сафон",
      s: "Автор",
      u: "/avtor.html",
      k: "карлос руис сафон биография автор барселона лос анджелес 1964 2020 книги",
    },
    {
      t: "Строки и мотивы",
      s: "Цитаты",
      u: "/citaty.html",
      k: "цитаты строки мотивы фразы книги память ветер",
    },
    {
      t: "Кружок читателя",
      s: "Обсуждение",
      u: "/krug.html",
      k: "вопросы обсуждение книжный клуб темы разбор как читать вслух",
    },
  ];

  CHAPTERS.forEach(function (c) {
    PAGES.push({ t: c.t, s: "Чтение · " + c.y, u: c.slug, k: c.k, d: c.d });
  });

  /* ---------- Утилиты ---------- */
  function $(s, r) {
    return (r || document).querySelector(s);
  }
  function $$(s, r) {
    return Array.prototype.slice.call((r || document).querySelectorAll(s));
  }
  function get(k, d) {
    try {
      var v = localStorage.getItem(k);
      return v === null ? d : v;
    } catch (e) {
      return d;
    }
  }
  function set(k, v) {
    try {
      localStorage.setItem(k, v);
    } catch (e) {}
  }
  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html !== undefined) e.innerHTML = html;
    return e;
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function norm(s) {
    return String(s)
      .toLowerCase()
      .replace(/ё/g, "е")
      .replace(/[^a-zа-я0-9 ]+/gi, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  /* База сайта: определяется по адресу этого файла, чтобы все ссылки
     работали и из корня, и из подкаталога */
  var BASE = "/";
  try {
    var thisScript =
      document.currentScript && document.currentScript.src
        ? document.currentScript.src
        : "";
    var m = thisScript.replace(/[?#].*$/, "").match(/^(.*\/)assets\/js\/site\.js$/);
    if (m) BASE = m[1];
  } catch (e) {}

  function withBase(html) {
    return String(html).replace(
      /(href|src|data-href)="\/([^"]*)"/g,
      function (all, attr, path) {
        return attr + '="' + BASE + path + '"';
      }
    );
  }
  function link(u) {
    return u && u.charAt(0) === "/" ? BASE + u.slice(1) : u;
  }
  function toast(msg) {
    var t = el("div", "toast", esc(msg));
    document.body.appendChild(t);
    requestAnimationFrame(function () {
      t.classList.add("show");
    });
    setTimeout(function () {
      t.classList.remove("show");
      setTimeout(function () {
        t.remove();
      }, 400);
    }, 2600);
  }

  var isReader = document.body.getAttribute("data-page") === "reader";
  var here = location.pathname.replace(/[?#].*$/, "").replace(/index\.html$/, "");
  if (BASE !== "/" && here.indexOf(BASE) === 0) here = here.slice(BASE.length - 1);
  if (here.charAt(here.length - 1) !== "/" && here.indexOf(".html") < 0)
    here += "/";

  /* ---------- Тема и чтение: настройки ---------- */
  function applyPrefs() {
    var r = document.documentElement;
    r.setAttribute("data-theme", get(LS.theme, "day"));
    r.setAttribute("data-font", get(LS.font, "serif"));
    r.style.setProperty("--fs", get(LS.size, "19") + "px");
    r.style.setProperty("--lh", get(LS.lh, "1.78"));
    r.style.setProperty("--measure", get(LS.width, "66") + "ch");
  }
  applyPrefs();

  /* ---------- Шапка ---------- */
  function navLinks() {
    var items = [
      { t: "Начало", u: "/" },
      { t: "Читать", u: "/katalog.html", drop: CHAPTERS },
      { t: "Персонажи", u: "/geroi.html" },
      { t: "Места", u: "/mesta.html" },
      { t: "Автор", u: "/avtor.html" },
      { t: "Цитаты", u: "/citaty.html" },
      { t: "Кружок", u: "/krug.html" },
    ];
    return items
      .map(function (it, i) {
        var cur =
          it.u === "/"
            ? here === "/" || here === "/index.html"
            : here.indexOf(it.u) === 0;
        if (it.drop) {
          return (
            '<div class="drop" data-i="' +
            i +
            '"><button type="button" class="drop-btn" aria-expanded="false"' +
            (cur ? ' data-cur="1"' : "") +
            ">" +
            it.t +
            ' <svg width="9" height="9" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button><div class="drop-panel" role="menu">' +
            CHAPTERS.map(function (c) {
              return (
                '<a href="' +
                c.slug +
                '"><span class="dp-n">' +
                c.n +
                '</span><span class="dp-t">' +
                esc(c.t) +
                "</span></a>"
              );
            }).join("") +
            '<a class="dp-all" href="/katalog.html">Весь каталог чтения →</a></div></div>'
          );
        }
        return (
          '<a href="' +
          it.u +
          '"' +
          (cur ? ' aria-current="page"' : "") +
          ">" +
          it.t +
          "</a>"
        );
      })
      .join("");
  }

  function buildHeader() {
    var h = el("header", "site-header");
    h.innerHTML = withBase(
      '<div class="shell">' +
      '<a class="brand" href="/"><b>Тень ветра</b><span>читальный зал</span></a>' +
      '<nav class="nav" aria-label="Основная навигация">' +
      navLinks() +
      '<span class="sep"></span>' +
      '<button type="button" class="icon-btn" data-role="search" title="Поиск по сайту (Ctrl + K)" aria-label="Поиск">' +
      '<svg width="15" height="15" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5"/><path d="M13 13l4.5 4.5" stroke-linecap="round"/></svg>' +
      "</button>" +
      "</nav>" +
      '<button type="button" class="icon-btn" data-role="settings" title="Настройки чтения" aria-label="Настройки чтения">' +
      '<svg width="15" height="15" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M2 5h16M2 10h11M2 15h7" stroke-linecap="round"/></svg>' +
      "</button>" +
      '<button type="button" class="icon-btn burger" data-role="menu" aria-label="Меню">' +
      '<svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M3 5h14M3 10h14M3 15h14" stroke-linecap="round"/></svg>' +
      "</button>" +
      "</div>"
    );
    document.body.insertBefore(h, document.body.firstChild);
  }

  function buildMobileMenu() {
    var m = el("div", "mobile-menu");
    m.innerHTML = withBase(
      '<div class="group"><h5>Чтение</h5><ul>' +
      '<li><a href="/katalog.html">Каталог чтения</a></li>' +
      CHAPTERS.map(function (c) {
        return '<li><a href="' + c.slug + '">' + esc(c.t) + "</a></li>";
      }).join("") +
      "</ul></div>" +
      '<div class="group"><h5>Об романе</h5><ul>' +
      '<li><a href="/geroi.html">Персонажи</a></li>' +
      '<li><a href="/mesta.html">Барселона романа</a></li>' +
      '<li><a href="/kladbische.html">Кладбище забытых книг</a></li>' +
      '<li><a href="/avtor.html">Карлос Руис Сафон</a></li>' +
      '<li><a href="/citaty.html">Строки и мотивы</a></li>' +
      '<li><a href="/krug.html">Кружок читателя</a></li>' +
      "</ul></div>"
    );
    document.body.appendChild(m);
    $$("a", m).forEach(function (a) {
      if (
        (a.getAttribute("href") === "/" && (here === "/" || here === "/index.html")) ||
        (a.getAttribute("href") !== "/" && here.indexOf(a.getAttribute("href")) === 0)
      )
        a.setAttribute("aria-current", "page");
    });
  }

  function buildFooter() {
    var f = el("footer", "site-footer");
    f.innerHTML = withBase(
      '<div class="shell"><div class="footer-grid">' +
      "<div><h5>Читальный зал</h5>" +
      '<p style="margin:0 0 10px;max-width:34ch;line-height:1.65">Личный архив читателя: маршрут по роману Карлоса Руиса Сафона «Тень ветра» — пересказы, разборы, лица и адреса одной книжной Барселоны.</p>' +
      '<p style="margin:0" class="fineprint" >Проект некоммерческий. Текст романа здесь не публикуется: только пересказы, короткие цитаты и разборы. Печатное или электронное издание книги всегда предпочтительнее.</p></div>' +
      '<div><h5>Чтение</h5><ul>' +
      '<li><a href="/katalog.html">Каталог чтения</a></li>' +
      CHAPTERS.slice(0, 4)
        .map(function (c) {
          return '<li><a href="' + c.slug + '">' + esc(c.t) + "</a></li>";
        })
        .join("") +
      "</ul></div>" +
      '<div><h5>Об источнике</h5><ul>' +
      '<li><a href="/geroi.html">Персонажи</a></li>' +
      '<li><a href="/mesta.html">Места романа</a></li>' +
      '<li><a href="/kladbische.html">Кладбище забытых книг</a></li>' +
      '<li><a href="/avtor.html">Об авторе</a></li>' +
      '<li><a href="/krug.html">Кружок читателя</a></li>' +
      "</ul></div></div>" +
      '<div class="fineprint">«Тень ветра» (исп. La sombra del viento) — Карлос Руис Сафон, 2001. Первая книга цикла «Кладбище забытых книг». Все права на оригинальное произведение принадлежат автору и правообладателям.</div></div>'
    );
    document.body.appendChild(f);
  }

  /* ---------- Панель настроек чтения ---------- */
  function buildPanel() {
    var p = el("div", "reader-panel");
    p.setAttribute("data-panel", "1");
    p.innerHTML =
      "<h4>Оформление</h4>" +
      '<div class="row"><div class="chips" data-set="theme">' +
      '<button class="chip" data-v="day">День</button>' +
      '<button class="chip" data-v="sepia">Сепия</button>' +
      '<button class="chip" data-v="night">Ночь</button>' +
      "</div></div>" +
      "<h4>Кегль и гарнитура</h4>" +
      '<div class="row"><div class="stepper"><button data-step="-1" data-for="size">−</button><span class="val" data-val="size"></span><button data-step="1" data-for="size">+</button>' +
      '<button class="chip" data-set="font" data-v="serif" style="margin-left:auto">Serif</button><button class="chip" data-set="font" data-v="sans">Sans</button></div></div>' +
      "<h4>Между строк</h4>" +
      '<div class="row"><div class="chips" data-set="lh">' +
      '<button class="chip" data-v="1.6">Плотно</button>' +
      '<button class="chip" data-v="1.78">Обычно</button>' +
      '<button class="chip" data-v="1.98">Широко</button>' +
      "</div></div>" +
      "<h4>Ширина строки</h4>" +
      '<div class="row"><div class="chips" data-set="width">' +
      '<button class="chip" data-v="56">Узкая</button>' +
      '<button class="chip" data-v="66">Средняя</button>' +
      '<button class="chip" data-v="78">Широкая</button>' +
      "</div></div>" +
      '<div class="row"><button class="reset-link" data-role="reset">Вернуть настройки по умолчанию</button></div>';
    document.body.appendChild(p);
  }

  function syncPanel() {
    var r = document.documentElement;
    $$("[data-panel] .chip").forEach(function (b) {
      var key = b.getAttribute("data-set");
      var v = b.getAttribute("data-v");
      var cur =
        key === "size"
          ? get(LS.font, "serif")
          : key === "theme"
          ? get(LS.theme, "day")
          : key === "font"
          ? get(LS.font, "serif")
          : key === "lh"
          ? get(LS.lh, "1.78")
          : get(LS.width, "66");
      b.setAttribute("aria-pressed", String(v === cur));
    });
    var sv = $("[data-val=size]");
    if (sv) sv.textContent = get(LS.size, "19") + " px";
  }

  function buildProgress() {
    if (!isReader) return;
    var t = el("div", "progress-track");
    t.innerHTML = '<div class="progress-bar"></div>';
    document.body.appendChild(t);
    var bar = $(".progress-bar", t);
    var marked = false;
    function upd() {
      var h = document.body.scrollHeight - window.innerHeight;
      var p = h > 40 ? Math.min(100, (window.pageYOffset / h) * 100) : 100;
      bar.style.width = p.toFixed(2) + "%";
      if (p > 78 && !marked) {
        marked = true;
        var slug = here || "/";
        var read = JSON.parse(get(LS.read, "{}") || "{}");
        if (!read[slug]) {
          read[slug] = Date.now();
          set(LS.read, JSON.stringify(read));
          toast("Часть отмечена как пройденная");
        }
      }
    }
    window.addEventListener(
      "scroll",
      function () {
        window.requestAnimationFrame(upd);
      },
      { passive: true }
    );
    upd();
  }

  /* ---------- Содержание главы (справа) ---------- */
  function buildToc() {
    var article = $(".prose");
    if (!article || !isReader) return;
    var hs = $$("h2[id]", article);
    if (hs.length < 2) return;
    var holder = $(".toc-slot");
    if (!holder) return;
    var t = el("aside", "toc");
    t.innerHTML =
      "<h5>В этой части</h5><ol>" +
      hs
        .map(function (h) {
          return '<li><a href="#' + h.id + '">' + esc(h.textContent) + "</a></li>";
        })
        .join("") +
      "</ol>";
    holder.appendChild(t);
    var links = $$("a", t);
    function spy() {
      var idx = 0;
      for (var i = 0; i < hs.length; i++) {
        if (hs[i].getBoundingClientRect().top <= 140) idx = i;
      }
      links.forEach(function (a, i) {
        a.classList.toggle("active", i === idx);
      });
    }
    window.addEventListener("scroll", spy, { passive: true });
    spy();
  }

  /* ---------- Оценка времени чтения ---------- */
  function readingTime() {
    var article = $(".prose");
    if (!article) return;
    var words = norm(article.textContent).split(" ").filter(Boolean).length;
    var min = Math.max(2, Math.round(words / 170));
    var slot = $("[data-time]");
    if (slot) slot.textContent = "≈ " + min + " мин чтения";
  }

  /* ---------- Навигация по частям ---------- */
  function chapterNav() {
    if (!isReader) return;
    var idx = -1;
    CHAPTERS.forEach(function (c, i) {
      if (here.indexOf(c.slug) === 0) idx = i;
    });
    if (idx < 0) return;
    var prev = CHAPTERS[idx - 1],
      next = CHAPTERS[idx + 1];
    var n = el("nav", "chapter-nav");
    n.innerHTML =
      '<a class="prev' +
      (prev ? "" : " blank") +
      '" href="' +
      (prev ? prev.slug : "#") +
      '"><span>← Предыдущая</span><b>' +
      (prev ? esc(prev.t) : "Начало") +
      "</b></a>" +
      '<a class="next' +
      (next ? "" : " blank") +
      '" href="' +
      (next ? next.slug : "#") +
      '"><span>Следующая →</span><b>' +
      (next ? esc(next.t) : "Каталог чтения") +
      "</b></a>";
    n.innerHTML = withBase(n.innerHTML);
    var art = $(".prose");
    var box = $(".with-toc") || art.parentNode;
    var holder = el("div", "wrap");
    holder.appendChild(n);
    box.parentNode.insertBefore(holder, box.nextSibling);
  }

  /* ---------- Поиск ---------- */
  function buildSearch() {
    var o = el("div", "search-overlay");
    o.innerHTML =
      '<div class="search-box"><input type="search" placeholder="Найти: персонаж, глава, место…" aria-label="Поиск по сайту" /><div class="search-results" data-out></div>' +
      '<div class="search-hint">↑↓ — выбор · Enter — открыть · Esc — закрыть</div></div>';
    document.body.appendChild(o);
    var input = $("input", o),
      out = $("[data-out]", o),
      sel = -1,
      items = [];

    function render(q) {
      var nq = norm(q);
      if (!nq) {
        out.innerHTML =
          '<div class="search-empty">Введите слово: имя, адрес, название части. Например «Нурия», «Тибидабо», «пепел».</div>';
        items = [];
        return;
      }
      var scored = PAGES.map(function (p) {
        var hay = norm(p.t + " " + p.s + " " + p.k + " " + (p.d || ""));
        var score = 0;
        if (norm(p.t).indexOf(nq) === 0) score += 60;
        if (norm(p.t).indexOf(nq) > -1) score += 40;
        if (hay.indexOf(nq) > -1) score += 25;
        var words = nq.split(" ");
        words.forEach(function (w) {
          if (w && hay.indexOf(w) > -1) score += 6;
        });
        return { p: p, score: score };
      })
        .filter(function (r) {
          return r.score > 0;
        })
        .sort(function (a, b) {
          return b.score - a.score;
        })
        .slice(0, 9);
      items = scored;
      if (!scored.length) {
        out.innerHTML =
          '<div class="search-empty">Ничего не нашлось. Попробуйте другое слово.</div>';
        return;
      }
      out.innerHTML = withBase(
        "<ul>" +
        scored
          .map(function (r) {
            return (
              '<li><a href="' +
              r.p.u +
              '"><div class="r-title">' +
              esc(r.p.t) +
              '</div><div class="r-sub">' +
              esc(r.p.s) +
              (r.p.d ? " · " + esc(r.p.d) : "") +
              "</div></a></li>"
            );
          })
          .join("") +
        "</ul>"
      );
      sel = -1;
    }
    input.addEventListener("input", function () {
      render(input.value);
    });
    input.addEventListener("keydown", function (e) {
      var links = $$("a", out);
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        if (!links.length) return;
        sel = Math.max(0, Math.min(links.length - 1, sel + (e.key === "ArrowDown" ? 1 : -1)));
        links.forEach(function (a, i) {
          a.classList.toggle("sel", i === sel);
        });
        links[sel].scrollIntoView({ block: "nearest" });
      } else if (e.key === "Enter") {
        var a = sel >= 0 ? links[sel] : links[0];
        if (a) {
          a.click();
          close();
        }
      }
    });
    function open() {
      o.classList.add("open");
      input.value = "";
      render("");
      setTimeout(function () {
        input.focus();
      }, 30);
    }
    function close() {
      o.classList.remove("open");
    }
    o.addEventListener("click", function (e) {
      if (e.target === o || e.target.classList.contains("search-box")) close();
    });
    window.tvSearch = { open: open, close: close };
  }

  /* ---------- Обработчики ---------- */
  function wire() {
    document.addEventListener("click", function (e) {
      var t = e.target.closest ? e.target.closest("[data-role],.drop-btn,.chip") : null;
      if (!t) return;

      if (t.hasAttribute("data-role")) {
        var role = t.getAttribute("data-role");
        if (role === "search") {
          e.preventDefault();
          window.tvSearch.open();
        } else if (role === "settings") {
          var p = $("[data-panel]");
          var openNow = p.classList.toggle("open");
          t.setAttribute("data-active", String(openNow));
        } else if (role === "menu") {
          $(".mobile-menu").classList.toggle("open");
        } else if (role === "reset") {
          [LS.theme, LS.font, LS.size, LS.lh, LS.width].forEach(function (k) {
            try {
              localStorage.removeItem(k);
            } catch (err) {}
          });
          applyPrefs();
          syncPanel();
          toast("Настройки чтения сброшены");
        }
        return;
      }

      if (t.classList.contains("chip") && t.hasAttribute("data-set")) {
        var key = t.getAttribute("data-set"),
          v = t.getAttribute("data-v");
        if (key === "font") set(LS.font, v);
        else if (key === "lh") set(LS.lh, v);
        else if (key === "width") set(LS.width, v);
        else if (key === "size") set(LS.font, v);
        applyPrefs();
        syncPanel();
        return;
      }

      if (t.classList.contains("drop-btn")) {
        var d = t.parentNode;
        var isOpen = d.classList.toggle("open");
        t.setAttribute("aria-expanded", String(isOpen));
        $$(".drop.open").forEach(function (o) {
          if (o !== d) {
            o.classList.remove("open");
            $(".drop-btn", o).setAttribute("aria-expanded", "false");
          }
        });
      }
    });

    document.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        window.tvSearch.open();
      } else if (e.key === "Escape") {
        window.tvSearch.close();
        var p = $("[data-panel]");
        if (p) p.classList.remove("open");
        $$(".drop.open").forEach(function (o) {
          o.classList.remove("open");
        });
        var mm = $(".mobile-menu");
        if (mm) mm.classList.remove("open");
      } else if (isReader && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
        var tag = (e.target.tagName || "").toLowerCase();
        if (tag === "input" || tag === "textarea") return;
        var links = $$(".chapter-nav a:not(.blank)");
        var a = e.key === "ArrowLeft" ? links[0] : links[1];
        if (a && a.getAttribute("href") !== "#") a.click();
      }
    });

    document.addEventListener("click", function (e) {
      if (!e.target.closest(".drop")) {
        $$(".drop.open").forEach(function (o) {
          o.classList.remove("open");
          $(".drop-btn", o).setAttribute("aria-expanded", "false");
        });
      }
    });
    window.addEventListener("scroll", function () {
      var mm = $(".mobile-menu");
      if (mm && mm.classList.contains("open")) mm.classList.remove("open");
    }, { passive: true });
  }

  /* ---------- Каталог: состояние чтения ---------- */
  function markReadState() {
    var read;
    try {
      read = JSON.parse(get(LS.read, "{}") || "{}");
    } catch (e) {
      read = {};
    }
    $$("[data-chapter]").forEach(function (a) {
      var key = a.getAttribute("data-chapter");
      var was = read[key];
      a.setAttribute("data-read", was ? "true" : "false");
      var s = $(".state", a);
      if (s) s.textContent = was ? "пройдено" : s.getAttribute("data-label") || "";
    });
    $$(".card[data-chapter]").forEach(function (c) {
      if (read[c.getAttribute("data-chapter")]) c.classList.add("read-mark");
    });
  }

  /* ---------- «Продолжить чтение» ---------- */
  function resume() {
    var slot = $("[data-resume]");
    if (!slot) return;
    var last;
    try {
      last = JSON.parse(get(LS.last, "null"));
    } catch (e) {
      last = null;
    }
    if (!last || !last.u) {
      slot.setAttribute("hidden", "");
      return;
    }
    var c = null;
    CHAPTERS.forEach(function (x) {
      if (x.slug === last.u) c = x;
    });
    $("[data-resume-title]", slot).textContent = c ? c.t : last.t || "Чтение";
    $("[data-resume-sub]", slot).textContent = c
      ? "Часть " + c.n + " · " + c.y + " · продолжить с того же места"
      : last.t || "";
    var a = $("a", slot);
    if (a) a.href = link(last.u);
  }

  /* ---------- Запуск ---------- */
  function init() {
    buildHeader();
    buildMobileMenu();
    buildFooter();
    buildPanel();
    buildSearch();
    buildProgress();
    buildToc();
    chapterNav();
    readingTime();
    markReadState();
    resume();
    syncPanel();
    wire();

    if (isReader) {
      var last = { u: here, t: document.title.split("—")[0].trim(), ts: Date.now() };
      set(LS.last, JSON.stringify(last));
    }

    /* Плавное появление контента */
    document.documentElement.classList.add("ready");
  }

  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", init);
  else init();
})();
