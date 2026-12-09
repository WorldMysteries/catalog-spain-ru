import { writeFileSync, mkdirSync } from "fs";
import { episodesA } from "./ep1.mjs";
import { episodesB } from "./ep2.mjs";
import { episodesC } from "./ep3.mjs";
import { people, places, chronicle, extras } from "./meta.mjs";
import { essays } from "./essays.mjs";

const all = [...episodesA, ...episodesB, ...episodesC];
const byId = Object.fromEntries(all.map((e) => [e.id, e]));

const parts = [
  {
    id: "i",
    num: "I",
    title: "Царство голосов",
    orig: "El reino de las voces",
    note: "Сон памяти. Комната над снегом, четыре поколения, война и детство — кругами, как это слышит ребёнок и пересказывает взрослый.",
    ids: ["komnata","golosa","magina","mercurio","agueda","stena","pedro","leonor","iyul","post","vzryv","vosk","zenner","portretist","florencio","ogorod"]
  },
  {
    id: "ii",
    num: "II",
    title: "Всадник в буре",
    orig: "Jinete en la tormenta",
    note: "Юность линейнее сна. Песня The Doors, Марина, приезд Нади, ночь без свидетелей и поезд, которого он добивался.",
    ids: ["doors","marina","priezd","praxis","noch","sunduk","poezd"]
  },
  {
    id: "iii",
    num: "III",
    title: "Польский всадник",
    orig: "El jinete polaco",
    note: "Взрослая жизнь. Чужак, блондинка, которая знает больше, бабушкина смерть, воск в витрине и автобус.",
    ids: ["chuzhoi","allison","poslednyaya","imya","vosem","babushka","vitrina","huliano","avtobus"]
  }
];

for (const p of parts) {
  for (const id of p.ids) if (!byId[id]) throw new Error("missing " + id);
}
const flat = parts.flatMap((p) => p.ids.map((id) => byId[id]));
if (flat.length !== all.length) {
  const extra = all.filter((e) => !flat.includes(e)).map((e) => e.id);
  throw new Error("unassigned " + extra.join(","));
}

function strip(html) {
  return String(html || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}
function words(html) {
  return strip(html).split(/\s+/).filter(Boolean).length;
}
function esc(s) {
  return String(s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

const FONT = "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,620;1,9..144,480;1,9..144,560&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,520;1,6..72,400;1,6..72,520&family=Outfit:wght@400;500;600&display=swap";

function head(title, desc, extra = "") {
  return `<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="icon" href="images/favicon.svg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="${FONT}" rel="stylesheet">
<link rel="stylesheet" href="css/edition.css">
<script src="js/boot.js"></script>
${extra}
</head>
<body`;
}

function chrome() {
  return `<a class="skip" href="#content">К тексту</a>
<div class="scroll-progress" id="scrollProgress" aria-hidden="true"></div>
<header class="bar">
  <a class="brand" href="index.html">
    <svg class="seal" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#1c1712"/><circle cx="32" cy="32" r="20" fill="none" stroke="#c4a574" stroke-width="1.4"/><path d="M14 40c6-2 10-8 14-8 2 0 3 2 5 2 4 0 6-7 11-8" fill="none" stroke="#f3ecdf" stroke-width="1.6" stroke-linecap="round"/><circle cx="44" cy="24" r="2.2" fill="#8d3b2e"/></svg>
    <span class="brand-text"><span class="brand-kicker">Издание для чтения</span><span class="brand-title">Польский всадник</span></span>
  </a>
  <span class="bar-spacer"></span>
  <span class="book-count hide-sm" id="bookCount"></span>
  <div class="bar-actions">
    <button class="text-btn" id="tocBtn" type="button" aria-label="Оглавление"><span class="toc-label">Оглавление</span><span class="toc-icon" aria-hidden="true">☰</span></button>
    <a class="icon-btn" href="poisk.html" aria-label="Поиск">⌕</a>
    <div class="font-group" role="group" aria-label="Размер шрифта">
      <button class="icon-btn" id="fontSmaller" type="button" aria-label="Меньше шрифт">A−</button>
      <button class="icon-btn" id="fontLarger" type="button" aria-label="Больше шрифт">A+</button>
    </div>
    <button class="text-btn" id="themeBtn" type="button">Бумага</button>
    <button class="icon-btn" id="markBtn" type="button" aria-pressed="false" aria-label="Закладка">☆</button>
  </div>
</header>
<div class="overlay" id="tocOverlay" hidden>
  <div class="drawer" role="dialog" aria-modal="true" aria-label="Оглавление">
    <header><h2>Оглавление</h2><button class="text-btn" id="tocClose" type="button">Закрыть</button></header>
    <div id="tocBody"></div>
  </div>
</div>`;
}

function footer() {
  return `<footer class="site-footer"><div class="wrap">
    <p>Путеводитель по роману Антонио Муньоса Молины. Пересказ и разбор — не текст книги.</p>
    <nav>
      <a href="index.html">Оглавление</a>
      <a href="o-romane.html">О романе</a>
      <a href="avtor.html">Автор</a>
      <a href="personazhi.html">Герои</a>
      <a href="mesta.html">Места</a>
      <a href="hronika.html">Хроника</a>
      <a href="derevo.html">Род</a>
      <a href="kartina.html">Картина</a>
      <a href="posleslovie.html">Послесловие</a>
      <a href="chtenie.html">Как читать</a>
    </nav>
  </div></footer>
<script src="js/catalog.js"></script>
<script src="js/edition.js"></script>
</body></html>`;
}

function pageShell(opts) {
  const { title, desc, page, kind, body, prefetch } = opts;
  return `${head(title, desc, prefetch || "")} data-page="${esc(page)}" data-kind="${esc(kind)}">
${chrome()}
${body}
${footer()}`;
}

const enriched = flat.map((ep, i) => {
  const wc = words(ep.prose) + words(ep.scene);
  const minutes = Math.max(4, Math.round(wc / 150));
  const part = parts.find((p) => p.ids.includes(ep.id));
  const indexInPart = part.ids.indexOf(ep.id) + 1;
  return { ...ep, minutes, wc, part, indexInPart, global: i + 1 };
});

let totalMin = enriched.reduce((s, e) => s + e.minutes, 0);

function episodePage(ep) {
  const i = enriched.indexOf(ep);
  const prev = enriched[i - 1];
  const next = enriched[i + 1];
  const people = (ep.people || []).map(([name, id]) => `<a class="pill" href="personazhi.html#${id}">${esc(name)}</a>`).join("");
  const see = (ep.see || []).map(([href, label]) => `<a href="${href}">${esc(label)}</a>`).join(" · ");
  const fig = ep.figure ? `<figure class="figure"><img src="${ep.figure[0]}" alt="${esc(ep.figure[1])}"><figcaption>${esc(ep.figure[1])}</figcaption></figure>` : "";
  const prefetch = next ? `<link rel="prefetch" href="${next.file}">` : "";
  const body = `<main id="content">
  <div class="read-grid">
    <aside class="rail">
      <div class="rail-card">
        <span>Часть ${ep.part.num} · эпизод ${ep.indexInPart}</span>
        <strong>${esc(ep.part.title)}</strong>
        <dl>
          <dt>Год истории</dt><dd>${esc(ep.year)}</dd>
          <dt>Когда сказано</dt><dd>${esc(ep.told)}</dd>
          <dt>Место</dt><dd>${esc(ep.place)}</dd>
          <dt>Чтение</dt><dd>${ep.minutes} мин</dd>
        </dl>
      </div>
    </aside>
    <article class="sheet">
      <p class="eyebrow">Часть ${ep.part.num} · ${esc(ep.part.orig)}</p>
      <h1>${esc(ep.title)}</h1>
      <hr class="double-rule">
      <p class="deck">${esc(ep.deck)}</p>
      <div class="sheet-meta">
        <span class="chip">${esc(ep.year)}</span>
        <span class="chip">${ep.minutes} мин</span>
        <span class="chip">${ep.global} / ${enriched.length}</span>
      </div>
      ${fig}
      <div class="prose">${ep.prose}</div>
      <section class="scene"><h2>Сцена, как она держится в этом издании</h2><p>${ep.scene}</p></section>
      <section class="cast-block"><h2>В этом эпизоде</h2><div class="people">${people}</div></section>
      <p class="note-small">Порядок эпизодов — редакционный. В романе три части, и первая из них не идёт по линейке.</p>
    </article>
    <aside class="margin-note">
      <strong>Рядом</strong>
      <p>${see || "—"}</p>
      <p><a href="index.html">Все эпизоды</a></p>
      <p><a href="poisk.html">Поиск по изданию</a></p>
    </aside>
  </div>
  <nav class="pager" aria-label="Соседние эпизоды">
    ${prev ? `<a class="prev" href="${prev.file}"><small>Назад</small><strong>${esc(prev.title)}</strong></a>` : `<a class="prev" href="index.html"><small>К началу</small><strong>Оглавление</strong></a>`}
    ${next ? `<a class="next" href="${next.file}"><small>Дальше</small><strong>${esc(next.title)}</strong></a>` : `<a class="next" href="posleslovie.html"><small>После финала</small><strong>Послесловие</strong></a>`}
  </nav>
</main>`;
  return pageShell({
    title: `${ep.title} — Польский всадник`,
    desc: ep.deck,
    page: ep.id,
    kind: "episode",
    body,
    prefetch
  });
}

function indexPage() {
  const groups = parts.map((part) => {
    const eps = enriched.filter((e) => e.part.id === part.id);
    const cards = eps.map((ep) => `<a class="ep" data-id="${ep.id}" href="${ep.file}">
      <span class="ep-num">${String(ep.indexInPart).padStart(2, "0")}</span>
      <span><h3>${esc(ep.title)}</h3><p>${esc(ep.deck)}</p></span>
      <span class="ep-meta">${esc(ep.year)}<br>${ep.minutes} мин</span>
    </a>`).join("");
    return `<header class="part-head">
      <div>
        <p class="eyebrow">Часть ${part.num} · ${esc(part.orig)}</p>
        <h2>${esc(part.title)}</h2>
        <p class="lede">${esc(part.note)}</p>
      </div>
    </header>
    <div class="ep-list">${cards}</div>`;
  }).join("");

  const body = `<main id="content">
  <section class="hero" style="background-image:linear-gradient(180deg,rgba(12,8,6,.15),rgba(12,8,6,.15)),url('images/rider.jpg')">
    <p class="side-latin">El jinete polaco · 1991</p>
    <div class="hero-inner">
      <p class="eyebrow">Антонио Муньос Молина</p>
      <h1>Польский<br><em>всадник</em></h1>
      <p class="hero-author">Роман о городе, который помнит дольше, чем люди согласны рассказывать.</p>
      <p class="hero-lede">Мануэль, переводчик без корней, и Надя, дочь команданте, открывают сундук фотографий. Из него поднимается Магина: с 1870-го по 1991-й, от замурованной женщины до автобуса, который ещё можно дождаться.</p>
      <div class="hero-actions">
        <a class="btn btn-primary" href="komnata.html">Начать чтение</a>
        <a class="btn btn-ghost" href="personazhi.html">Герои и места</a>
        <a class="btn btn-ghost" href="hronika.html">Хроника</a>
      </div>
    </div>
  </section>
  <section class="stats">
    <div class="stat"><b>1870–1991</b><span>от Прима до автобуса</span></div>
    <div class="stat"><b>3 части</b><span>голоса, буря, всадник</span></div>
    <div class="stat"><b>${enriched.length} эпизода</b><span>редакционный путь</span></div>
    <div class="stat"><b>${totalMin} мин</b><span>если идти подряд</span></div>
  </section>
  <div class="wrap">
    <section class="section split">
      <div>
        <p class="eyebrow">Издание для чтения</p>
        <h2>Не вместо книги — чтобы в книге не потеряться.</h2>
        <p class="lede">«Польский всадник» не идёт по линейке. Одни и те же имена принадлежат деду и внуку, война входит в детскую как сказка, а правда о стене договаривается только в богадельне, в 1991-м. Этот путь разводит голоса по эпизодам, оставляет словарь и хронику и не подменяет ни испанский оригинал, ни русский перевод Надежды Огиенко.</p>
        <div class="tools">
          <a class="pill" href="o-romane.html">О романе</a>
          <a class="pill" href="avtor.html">Об авторе</a>
          <a class="pill" href="kartina.html">Почему всадник</a>
          <a class="pill" href="derevo.html">Две линии рода</a>
          <a class="pill" href="chtenie.html">Темы и закладки</a>
        </div>
        <div class="continue-bar" id="continueLink" hidden>
          <span>Продолжить: <strong data-continue-title>последняя страница</strong></span>
          <a href="komnata.html">Вернуться к месту</a>
        </div>
        <p class="note-small" style="margin-top:1rem">Прочитано <span data-read-count>0</span>. <button class="chip" id="clearRead" type="button">Сбросить отметки</button></p>
      </div>
      <figure class="quote-card">
        <img src="images/trunk.jpg" alt="Открытый сундук со старыми фотографиями">
        <blockquote>Город не объясняет себя. Он оставляет лица. Двое, у которых разные дыры в памяти, впервые складывают из них целое.</blockquote>
        <figcaption>Заметка издания, не строка романа. Сундук Рамиро Портретиста — вещь, вокруг которой держится книга.</figcaption>
      </figure>
    </section>
    ${groups}
    <section class="section">
      <p class="eyebrow">После пути</p>
      <h2>Когда автобус уже вошёл в город</h2>
      <div class="ep-list">
        <a class="ep" href="posleslovie.html"><span class="ep-num">→</span><span><h3>Послесловие</h3><p>Память, которая не лечится до гладкости, и почему финал не обещает дома.</p></span><span class="ep-meta">эссе</span></a>
        <a class="ep" href="kartina.html"><span class="ep-num">→</span><span><h3>Картина Рембрандта</h3><p>Холст, который отказывается объясниться, и лист, который Галас возит вместо родины.</p></span><span class="ep-meta">заметки</span></a>
      </div>
    </section>
  </div>
</main>`;
  return pageShell({
    title: "Польский всадник — Антонио Муньос Молина",
    desc: "Издание для чтения: путь по роману Антонио Муньоса Молины от 1870 года до автобуса 1991-го. Эпизоды, герои, хроника, три темы оформления.",
    page: "index",
    kind: "home",
    body
  });
}

function essayPage(id, file) {
  const e = essays[id];
  const fig = e.figure ? `<figure class="figure"><img src="${e.figure[0]}" alt=""><figcaption>${esc(e.figure[1])}</figcaption></figure>` : "";
  const body = `<main id="content"><div class="wrap page-head">
    <p class="eyebrow">${esc(e.kicker)}</p>
    <h1>${esc(e.title)}</h1>
    <hr class="double-rule">
    <p class="lede">${esc(e.deck)}</p>
    ${fig}
    ${e.html}
  </div></main>`;
  return pageShell({
    title: `${e.title} — Польский всадник`,
    desc: e.deck,
    page: id,
    kind: "essay",
    body
  });
}

function peoplePage() {
  const filters = [
    ["all", "Все"],
    ["rod", "Род"],
    ["voina", "Война"],
    ["gorod", "Город"],
    ["molodost", "Юность"],
    ["potom", "Потом"]
  ].map(([id, label], i) => `<button class="chip" type="button" data-filter="${id}" aria-pressed="${i === 0 ? "true" : "false"}">${label}</button>`).join("");
  const cards = people.map((p) => `<article class="person" id="${p.id}" data-gen="${p.gen}">
    <span class="years">${esc(p.years)}</span>
    <h3>${esc(p.name)}</h3>
    <p class="note-small">${esc(p.role)}</p>
    <p>${esc(p.bio)}</p>
  </article>`).join("");
  const body = `<main id="content"><div class="wrap page-head">
    <p class="eyebrow">Словарь</p>
    <h1>Герои</h1>
    <hr class="double-rule">
    <p class="lede">Имена в романе повторяются, прозвища прилипают навсегда, а мать рассказчика так и остаётся без имени. Здесь каждый заведён один раз — чтобы в круге первой части было за кого держаться.</p>
    <div class="filter-row">${filters}</div>
    <div class="grid-2">${cards}</div>
  </div></main>`;
  return pageShell({
    title: "Герои — Польский всадник",
    desc: "Словарь персонажей романа Антонио Муньоса Молины «Польский всадник».",
    page: "personazhi",
    kind: "guide",
    body
  });
}

function placesPage() {
  const cards = places.map((p) => `<article class="place" id="${p.id}">
    <span class="years">${esc(p.kind)}</span>
    <h3>${esc(p.name)}</h3>
    <p>${esc(p.text)}</p>
  </article>`).join("");
  const body = `<main id="content"><div class="wrap page-head">
    <p class="eyebrow">Словарь</p>
    <h1>Места</h1>
    <hr class="double-rule">
    <p class="lede">Магина ведёт себя как персонаж. Остальные адреса — её тени: дворец, огород, кабина, палата, автостанция.</p>
    <figure class="figure" style="margin:1.2rem 0"><img src="images/palace.jpg" alt="Двор с глухой стеной"><figcaption>Двор с глухой стеной — образ Каса-де-лас-Торрес, не обмер конкретного дворца.</figcaption></figure>
    <div class="grid-2">${cards}</div>
  </div></main>`;
  return pageShell({
    title: "Места — Польский всадник",
    desc: "Места романа: Магина, Каса-де-лас-Торрес, Брюссель, Нью-Йорк, Куба.",
    page: "mesta",
    kind: "guide",
    body
  });
}

function chronoPage() {
  const items = chronicle.map((c) => `<article class="chrono-item"><b>${esc(c.y)}</b><h3>${esc(c.t)}</h3><p>${esc(c.d)}</p></article>`).join("");
  const body = `<main id="content"><div class="wrap page-head">
    <p class="eyebrow">По годам</p>
    <h1>Хроника</h1>
    <hr class="double-rule">
    <p class="lede">Роман так не рассказывает. Ему нужно, чтобы 1941-й вошёл в комнату 1991-го без предупреждения. Хроника — перила, не замена течению. Сверив год, возвращайтесь в эпизод.</p>
    <div class="chrono">${items}</div>
  </div></main>`;
  return pageShell({
    title: "Хроника — Польский всадник",
    desc: "Хронология «Польского всадника»: от 1870 года до 1991-го.",
    page: "hronika",
    kind: "guide",
    body
  });
}

function treePage() {
  const node = (href, name, sub, cls = "") => `<a class="node ${cls}" href="${href}"><b>${esc(name)}</b><span>${esc(sub)}</span></a>`;
  const body = `<main id="content"><div class="wrap page-head">
    <p class="eyebrow">Две крови</p>
    <h1>Они не родня.<br>До автобуса.</h1>
    <hr class="double-rule">
    <p class="lede">Линия огорода идёт от стены Каса-де-лас-Торрес. Линия казармы идёт от выстрела на плацу. Общей крови нет. Общая есть только Магина — и зима, в которую переводчик наконец узнаёт имя.</p>
    <div class="tree">
      <div class="gen-row"><div class="gen-label">1870</div><div class="nodes">
        ${node("personazhi.html#mercurio", "Дон Меркурио", "врач, беглец")}
        ${node("personazhi.html#agueda", "Агеда", "жена Давалоса", "key")}
        ${node("personazhi.html#davalos", "Давалос", "хозяин башен", "ghost")}
      </div></div>
      <div class="gen-row"><div class="gen-label">1871</div><div class="nodes">
        ${node("personazhi.html#pedro", "Педро Экспосито", "отказ от отца", "key")}
      </div></div>
      <div class="gen-row"><div class="gen-label">1900-е</div><div class="nodes">
        ${node("personazhi.html#leonor", "Леонор", "самая красивая")}
        ${node("personazhi.html#ded", "Дед Мануэль", "пост и лагерь")}
      </div></div>
      <div class="gen-row"><div class="gen-label">1930</div><div class="nodes">
        ${node("personazhi.html#mat", "Мать", "без имени в романе")}
        ${node("personazhi.html#francisco", "Франсиско", "четыре утра")}
        ${node("personazhi.html#galaz", "Галас", "другая кровь", "key")}
      </div></div>
      <div class="gen-row"><div class="gen-label">1956</div><div class="nodes">
        ${node("personazhi.html#manuel", "Мануэль", "переводчик", "key")}
        ${node("personazhi.html#nadia", "Надя", "дочь команданте", "key")}
      </div></div>
    </div>
    <div class="prose">
      <p>Стрелки здесь были бы ложью аккуратности. Агеда не передаёт сыну имя, Педро не принимает отца, Галас не становится роднёй огорода. Встреча 1991-го — не воссоединение семьи, а узнавание двух изгнаний. Одно пахнет землёй и наушниками. Другое — библиотекой и чужим паспортом. Магина держит оба, потому что оба из неё вышли, даже если одно вышло ещё в девятнадцатом веке, через стену.</p>
      <p>Фамилия Экспосито прилипает шире, чем следует: город помнит учреждение дольше, чем люди помнят причины. Имя Мануэль достаётся и деду, и внуку — отсюда половина путаницы первой части. Если в эпизоде неясно, кто говорит, вернитесь сюда. Древо не красивое. Оно рабочее.</p>
    </div>
  </div></main>`;
  return pageShell({
    title: "Две линии рода — Польский всадник",
    desc: "Генеалогия Мануэля и линия команданте Галаса.",
    page: "derevo",
    kind: "guide",
    body
  });
}

function searchPage() {
  const body = `<main id="content"><div class="wrap page-head">
    <p class="eyebrow">По изданию</p>
    <h1>Поиск</h1>
    <hr class="double-rule">
    <p class="lede">Имена, годы, места, слова путеводителя. Не текст романа — только этот путь.</p>
    <form class="search-box" action="poisk.html" method="get" role="search">
      <input id="q" name="q" type="search" placeholder="Галас, воск, 1973, Брюссель…" autocomplete="off" enterkeyhint="search">
    </form>
    <p class="note-small" id="searchCount"></p>
    <div id="results"></div>
  </div></main>`;
  return pageShell({
    title: "Поиск — Польский всадник",
    desc: "Поиск по путеводителю к роману «Польский всадник».",
    page: "poisk",
    kind: "search",
    body
  });
}

const catalog = {
  parts: parts.map((p) => ({
    id: p.id,
    num: p.num,
    title: p.title,
    orig: p.orig,
    episodes: enriched.filter((e) => e.part.id === p.id).map((e) => ({
      id: e.id,
      file: e.file,
      title: e.title,
      deck: e.deck,
      year: e.year,
      minutes: e.minutes,
      people: (e.people || []).map((x) => x[0]),
      text: strip(e.prose + " " + e.scene).slice(0, 700)
    }))
  })),
  extras: extras.map((x) => ({ file: x.file, title: x.title, deck: x.deck, text: x.text })),
  people: people.map((p) => ({ id: p.id, name: p.name, years: p.years, role: p.role, bio: p.bio })),
  places: places.map((p) => ({ id: p.id, name: p.name, kind: p.kind, text: p.text }))
};

mkdirSync("public/js", { recursive: true });
writeFileSync("public/js/catalog.js", "window.CATALOG = " + JSON.stringify(catalog) + ";\n");

const files = {
  "index.html": indexPage(),
  "o-romane.html": essayPage("o-romane"),
  "avtor.html": essayPage("avtor"),
  "kartina.html": essayPage("kartina"),
  "posleslovie.html": essayPage("posleslovie"),
  "chtenie.html": essayPage("chtenie"),
  "personazhi.html": peoplePage(),
  "mesta.html": placesPage(),
  "hronika.html": chronoPage(),
  "derevo.html": treePage(),
  "poisk.html": searchPage()
};
for (const ep of enriched) files[ep.file] = episodePage(ep);

for (const [name, html] of Object.entries(files)) {
  if (name === "index.html") writeFileSync("index.html", html);
  else writeFileSync("public/" + name, html);
}
writeFileSync("public/index.html", files["index.html"]);

console.log("pages", Object.keys(files).length, "episodes", enriched.length, "minutes", totalMin);
