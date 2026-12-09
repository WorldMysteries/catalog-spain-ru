/**
 * Сборка многостраничного издания «Жизнь есть сон».
 * Каждая страница — самостоятельный HTML-документ; общий макет, боковое
 * оглавление и навигация собираются из одного списка страниц.
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const contentDir = join(root, "content");
const outDir = join(root, "public");

const SITE = {
  title: "Жизнь есть сон",
  author: "Педро Кальдерон де ла Барка",
  original: "La vida es sueño",
  years: "1635 · 1636 · 1673",
};

/** kind: каталог | пролог | эпизод | справка | послесловие */
const PAGES = [
  { id: "index", file: "index", part: "Издание", kind: "каталог",
    title: "Жизнь есть сон",
    sub: "Педро Кальдерон де ла Барка — многостраничное чтение: пролог, три вёрсты пьесы, справочный раздел.",
    keywords: "оглавление каталог начать чтение кальдерон vida es sueño" },
  { id: "prolog", file: "prolog", part: "Издание", kind: "пролог",
    title: "Пролог. Краткий рассказ о вымысле",
    sub: "Как устроена выдумка Кальдерона: принц, спрятанный от неба, и испытание, задуманное как сон.",
    keywords: "пролог relato breve замысел вымысел пророчество испытание" },

  { id: "promysel", file: "promysel", part: "Первая вёрста", kind: "эпизод",
    title: "1. Привал у подножия",
    sub: "Сцены 1–2: Розаура и Кларин подходят к башне, за стеной слышен голос заточенного принца.",
    keywords: "розаура кларин башня сегисмундо монолог привал" },
  { id: "kletka", file: "kletka", part: "Первая вёрста", kind: "эпизод",
    title: "2. Клетка и человек",
    sub: "Сцена 3: Клотальдо приходит со стражей — и впервые смотрит Сегисмундо в лицо.",
    keywords: "клотальдо стража цепи проклятие башня заточение" },
  { id: "mech", file: "mech", part: "Первая вёрста", kind: "эпизод",
    title: "3. Меч, который узнают",
    sub: "Сцена 4: клинок с чужим именем выдаёт Розауру — и Клотальдо узнаёт в ней дочь.",
    keywords: "меч розаура клотальдо отец вьоланте честь месть" },
  { id: "duel", file: "duel", part: "Первая вёрста", kind: "эпизод",
    title: "4. Дуэль и пророчество",
    sub: "Сцены 5–6: Эстрелья и Астольфо, затем речь короля о звездах, башне и будущем короле.",
    keywords: "астольфо эстрелья дуэль король басилио пророчество гороскоп" },
  { id: "doch", file: "doch", part: "Первая вёрста", kind: "эпизод",
    title: "5. Дочь Клотальдо",
    sub: "Сцены 7–8: народ требует короля, а в полутьме заканчивается клятва мести.",
    keywords: "народ басилио клотальдо розаура клятва месть" },

  { id: "voznesenie", file: "voznesenie", part: "Вторая вёрста", kind: "эпизод",
    title: "6. Пробуждение во дворце",
    sub: "Сцены 1–3: Сегисмундо в palace, музыка, которую он не хочет слышать, и первый приказ.",
    keywords: "дворец музыка кларин клотальдо приказ ярость" },
  { id: "zvezda", file: "zvezda", part: "Вторая вёрста", kind: "эпизод",
    title: "7. Звезда и пламя",
    sub: "Сцены 4–5: приветствие Астольфо, вопрос об Эстрелье и человек, сброшенный с балкона.",
    keywords: "астольфо эстрелья балкон слуга кларин придворные" },
  { id: "tiran", file: "tiran", part: "Вторая вёрста", kind: "эпизод",
    title: "8. Тирания и сомнение",
    sub: "Сцена 6: Басилио требует ответа за жизнь, Сегисмундо отвечает — и оспаривает сам сон.",
    keywords: "басилио ссора тиран сомнение сон корона власть" },
  { id: "astrea", file: "astrea", part: "Вторая вёрста", kind: "эпизод",
    title: "9. Астрея",
    sub: "Сцены 7–8: служанка Эстрельи, её взгляд, и первое столкновение принца с собой.",
    keywords: "астрея розаура любовь страсть клотальдо принц" },
  { id: "krov", file: "krov", part: "Вторая вёрста", kind: "эпизод",
    title: "10. Кровь и корона",
    sub: "Сцены 9–12: поединок, в котором платит Астольфо, и корона, которую принимает Сегисмундо.",
    keywords: "поединок астольфо кровь корона Cortes Cortes Cortes советники долг" },
  { id: "son", file: "son", part: "Вторая вёрста", kind: "эпизод",
    title: "11. Всё было сном",
    sub: "Сцены 13–19: народ против короля, ночные гости в башне и вопрос «что есть жизнь?».",
    keywords: "сон бунт народ басилио ночь монолог жизнь френзи" },

  { id: "myatezh", file: "myatezh", part: "Третья вёрста", kind: "эпизод",
    title: "12. Мятеж",
    sub: "Сцены 1–4: народ освобождает принца, и Сегисмундо решает — действовать хорошо, даже во сне.",
    keywords: "мятеж народ освобождение башня клотальдо прощение решение" },
  { id: "bitva", file: "bitva", part: "Третья вёрста", kind: "эпизод",
    title: "13. Битва за трон",
    sub: "Сцены 5–11: Розаура готова умереть, отец склоняется коленом, сын прощает.",
    keywords: "битва поле розаура астольфо басилио колено прощение" },
  { id: "venok", file: "venok", part: "Третья вёрста", kind: "эпизод",
    title: "14. Венок победителю",
    sub: "Сцены 12–14: венки, свадьбы, возвращение в башню и последние слова Сегисмундо.",
    keywords: "венок корона свадьба эстрелья астольфо розаура финал" },

  { id: "o-piese", file: "o-piese", part: "Справочный раздел", kind: "справка",
    title: "О пьесе",
    sub: "История создания, публикация, три вёрсты, источники сюжета и место пьесы в наследии.",
    keywords: "история создание публикация 1635 1673 источники арабская сказка лопе структура" },
  { id: "personazhi", file: "personazhi", part: "Справочный раздел", kind: "справка",
    title: "Герои и места",
    sub: "Словарь персонажей, предметов и географии действия — с указанием, где появляется каждый.",
    keywords: "словарь персонажи герои места башня дворец варшава московия польша" },
  { id: "motivy", file: "motivy", part: "Справочный раздел", kind: "справка",
    title: "Мотивы и символы",
    sub: "Сон, клетка, цепь, свет, зеркало, театр мира — как работает система образов пьесы.",
    keywords: "символы мотивы сон клетка цепь свет зеркало театр мира свобода воли" },
  { id: "citaty", file: "citaty", part: "Справочный раздел", kind: "справка",
    title: "Избранные строки",
    sub: "Ключевые строфы пьесы по-испански и в переводе: от первого монолога до последнего слова.",
    keywords: "цитаты строфы монологи стихотворение перевод знаменитые строки" },
  { id: "slovar", file: "slovar", part: "Справочный раздел", kind: "справка",
    title: "Словарь",
    sub: "Пояснения к терминам барокко, к театру corral и к поэтике Кальдерона.",
    keywords: "словарь термины барокко корраль авто сакраментал силва романсе монолого" },
  { id: "epilog", file: "epilog", part: "Справочный раздел", kind: "послесловие",
    title: "Послесловие. Судьба текста",
    sub: "Три издания, спор об авторстве, авто сакраментал, переводы и сцена — от XVIII века до наших дней.",
    keywords: "послесловие судьба текста авторство издания переводы постановки авто" },
];

const KIND_LABEL = {
  каталог: "Каталог издания",
  пролог: "Пролог",
  эпизод: "Эпизод",
  справка: "Справочно",
  послесловие: "Послесловие",
};

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function navHtml(currentId) {
  const parts = [];
  let lastPart = null;
  for (const p of PAGES) {
    if (p.part !== lastPart) {
      parts.push(`<p class="side-part">${esc(p.part)}</p>`);
      lastPart = p.part;
    }
    const num = p.kind === "эпизод" ? p.title.split(".")[0].trim() : "—";
    const cls = ["side-link"];
    if (p.id === currentId) cls.push("current");
    parts.push(
      `<li><a class="${cls.join(" ")}" href="${p.id}.html" data-slug="${p.id}">` +
        `<span class="num">${esc(num)}</span><span>${esc(p.title.replace(/^\d+\.\s*/, ""))}</span></a></li>`
    );
  }
  return `<ul class="side-list">${parts.join("")}</ul>`;
}

function layout(page, bodyHtml) {
  const idx = PAGES.findIndex((p) => p.id === page.id);
  const prev = idx > 0 ? PAGES[idx - 1] : null;
  const next = idx < PAGES.length - 1 ? PAGES[idx + 1] : null;
  const pager = [];
  if (prev) {
    pager.push(
      `<a class="prev" href="${prev.id}.html"><span class="dir">← Назад</span><span class="ttl">${esc(prev.title)}</span></a>`
    );
  }
  if (next) {
    pager.push(
      `<a class="next" href="${next.id}.html"><span class="dir">Вперёд →</span><span class="ttl">${esc(next.title)}</span></a>`
    );
  }

  const docTitle =
    page.id === "index"
      ? `${SITE.title} — ${SITE.author}`
      : `${page.title} — ${SITE.title}, ${SITE.author}`;

  return `<!doctype html>
<html lang="ru" data-theme="paper">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(docTitle)}</title>
<meta name="description" content="${esc(page.sub)}">
<meta name="author" content="${esc(SITE.author)}">
<meta property="og:title" content="${esc(page.title)} — ${esc(SITE.title)}">
<meta property="og:description" content="${esc(page.sub)}">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='12' fill='%238b2f39'/%3E%3Ctext x='32' y='45' font-size='38' text-anchor='middle' fill='%23f6f2e9' font-family='Georgia,serif'%3E%D4%AE%3C/text%3E%3C/svg%3E">
<link rel="stylesheet" href="assets/site.css">
<script>
(function(){try{var t=localStorage.getItem("jes-theme");if(t){document.documentElement.setAttribute("data-theme",t);}}catch(e){}})();
</script>
</head>
<body data-page="${page.id}">
<a class="skip" href="#main">Перейти к тексту</a>

<header class="topbar">
  <div class="bar">
    <div class="bar-left">
      <button class="icon-btn" id="tocToggle" aria-label="Оглавление" title="Оглавление">☰</button>
      <a class="brand" href="index.html">
        <span class="brand-mark">Ж</span>
        <span class="brand-text"><b>Жизнь есть сон</b><small>Педро Кальдерон</small></span>
      </a>
    </div>
    <div class="bar-right">
      <div class="search-wrap">
        <input id="search" type="search" placeholder="Поиск по страницам" aria-label="Поиск по страницам" autocomplete="off">
        <ul id="searchResults" class="search-results" hidden></ul>
      </div>
      <div class="group fs-group" role="group" aria-label="Размер шрифта">
        <button type="button" data-fs="-1" title="Уменьшить кегль">A−</button>
        <button type="button" data-fs="1" title="Увеличить кегль">A+</button>
      </div>
      <div class="group theme-group" role="group" aria-label="Оформление">
        <button type="button" data-theme-value="paper" aria-pressed="true" title="Светлая тема"><span class="theme-dot"></span></button>
        <button type="button" data-theme-value="sepia" aria-pressed="false" title="Тёплая тема"><span class="theme-dot"></span></button>
        <button type="button" data-theme-value="night" aria-pressed="false" title="Ночная тема"><span class="theme-dot"></span></button>
      </div>
      <button class="icon-btn" id="bookmarkBtn" aria-pressed="false" title="Добавить в закладки">★</button>
    </div>
  </div>
  <div class="progress"><i id="progressBar"></i></div>
</header>

<div class="shell">
  <aside class="sidebar" id="sidebar">
    <div class="side-block">
      <h3>Оглавление</h3>
      ${navHtml(page.id)}
    </div>
    <div class="side-block">
      <h3>Закладки</h3>
      <ul class="side-list bookmark-list" id="bookmarkList"></ul>
    </div>
    <div class="side-block">
      <h3>О пьесе</h3>
      <ul class="side-list">
        <li><a href="o-piese.html"><span class="num">◆</span><span>История текста</span></a></li>
        <li><a href="personazhi.html"><span class="num">◆</span><span>Герои и места</span></a></li>
        <li><a href="motivy.html"><span class="num">◆</span><span>Мотивы и символы</span></a></li>
        <li><a href="citaty.html"><span class="num">◆</span><span>Избранные строки</span></a></li>
        <li><a href="slovar.html"><span class="num">◆</span><span>Словарь</span></a></li>
        <li><a href="epilog.html"><span class="num">◆</span><span>Послесловие</span></a></li>
      </ul>
    </div>
  </aside>

  <main id="main">
    <article class="page">
      <div class="reader-tools">
        <button type="button" id="markReadBtn">Отметить прочитанным</button>
        <button type="button" id="printBtn">Печать</button>
        <button type="button" id="copyBtn">Ссылка на страницу</button>
        <span class="chip">${esc(KIND_LABEL[page.kind] || "Страница")}</span>
        <span class="chip">${esc(page.part || "")}</span>
      </div>
${bodyHtml}
    </article>

    <nav class="pager">
      ${pager.join("\n      ")}
    </nav>

    <footer class="colophon">
      <span>«${esc(SITE.title)}» · ${esc(SITE.original)} · ${esc(SITE.author)} · ${esc(SITE.years)}</span>
      <span>Клавиши ← и → перелистывают страницы · <a href="index.html">оглавление</a></span>
    </footer>
  </main>
</div>

<div class="backdrop" id="backdrop"></div>
<button type="button" id="topBtn" class="to-top" aria-label="Наверх" title="Наверх">↑</button>
<script src="assets/pages.js"></script>
<script src="assets/site.js"></script>
</body>
</html>
`;
}

mkdirSync(contentDir, { recursive: true });
mkdirSync(join(outDir, "assets"), { recursive: true });

const written = [];
for (const page of PAGES) {
  const src = join(contentDir, page.file + ".html");
  if (!existsSync(src)) {
    console.warn("нет файла содержания:", src);
    continue;
  }
  const body = readFileSync(src, "utf8").trimEnd();
  const html = layout(page, body);
  if (page.id === "index") {
    writeFileSync(join(root, "index.html"), html);
    written.push("index.html (корень)");
  } else {
    writeFileSync(join(outDir, page.id + ".html"), html);
    written.push(page.id + ".html");
  }
}

const jsData = PAGES.map((p) => ({
  id: p.id,
  title: p.title,
  sub: p.sub,
  kind: p.kind,
  part: p.part,
  keywords: p.keywords || "",
  text: (readFileSync(join(contentDir, p.file + ".html"), "utf8") || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .slice(0, 1200),
}));

writeFileSync(
  join(outDir, "assets", "pages.js"),
  "window.SITE_PAGES = " + JSON.stringify(jsData, null, 1) + ";\n"
);

console.log("Собрано страниц:", written.length);
console.log(written.join(", "));
