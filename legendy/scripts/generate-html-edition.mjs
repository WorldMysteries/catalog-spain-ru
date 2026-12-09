import fs from "fs";
import path from "path";
import { LEGENDS_PART_1 } from "../src/legendsPart1.js";
import { LEGENDS_PART_2, EPILOGUE_PAGE, CHARACTERS_PAGE, ABOUT_PAGE } from "../src/legendsPart2.js";

const ALL_LEGENDS = [...LEGENDS_PART_1, ...LEGENDS_PART_2];
const ALL_READING_PAGES = [...ALL_LEGENDS, EPILOGUE_PAGE];

// Пункты быстрого перехода в шапке: читателю показываются названия страниц, а не имена файлов
const NAV_PAGES = [
  { file: "index.html", label: "Оглавление" },
  ...ALL_LEGENDS.map((l) => ({
    file: l.file,
    label: `${l.num}. ${l.title.replace(/^Легенда \d+\.\s*/, "")}`
  })),
  { file: "epilogo.html", label: "Послесловие" },
  { file: "personazhi.html", label: "Герои и места" },
  { file: "o-knige.html", label: "О книге и об авторе" }
];

const HERO_SVG = `<svg class="dehesa" viewBox="0 0 420 270" role="img" aria-label="Ночная Сория и Толедо: готическая арка тамплиеров, полная луна, кипарисы Монкайо, изумрудный источник и белая серна">
  <rect class="tw1" x="0" y="0" width="420" height="270" rx="8"/>
  <path class="tw2" d="M0 155 C90 142 180 165 280 148 C340 138 385 148 420 154 V270 H0 Z"/>
  <circle class="sun" cx="92" cy="64" r="26"/>
  <circle class="tw1" cx="102" cy="56" r="22" opacity="0.35"/>
  <g class="stone" opacity="0.85">
    <path d="M132 54 q12 -10 24 0 q-12 -4 -24 0 Z"/>
    <path d="M168 42 q10 -8 20 0 q-10 -3 -20 0 Z"/>
  </g>
  <!-- Готические руины монастыря тамплиеров -->
  <path class="stone" d="M238 192 V88 C238 52 276 34 304 34 C332 34 370 52 370 88 V192 H352 V92 C352 66 326 50 304 50 C282 50 256 66 256 92 V192 Z"/>
  <path class="stone" d="M272 192 V112 C272 90 288 76 304 76 C320 76 336 90 336 112 V192 H324 V115 C324 98 314 88 304 88 C294 88 284 98 284 115 V192 Z"/>
  <circle class="sun" cx="304" cy="63" r="6"/>
  <!-- Кипарисы Монкайо -->
  <path class="oak" d="M44 192 C40 145 48 106 54 82 C60 106 68 145 64 192 Z"/>
  <path class="oak" d="M74 192 C71 156 77 124 82 104 C87 124 93 156 90 192 Z"/>
  <!-- Изумрудный источник и река Дуэро -->
  <path class="glass" d="M0 190 C110 182 290 184 420 192 V270 H0 Z"/>
  <ellipse class="sun" cx="155" cy="222" rx="48" ry="11" opacity="0.45"/>
  <!-- Силуэт белой серны у источника -->
  <g fill="var(--surface)" opacity="0.92">
    <ellipse cx="188" cy="176" rx="14" ry="7"/>
    <path d="M198 173 L205 156 L211 158 L203 175 Z"/>
    <ellipse cx="208" cy="156" rx="5" ry="3.2"/>
    <path d="M178 181 L175 196 M183 181 L182 196 M195 181 L196 196 M200 180 L203 195" stroke="var(--surface)" stroke-width="2" stroke-linecap="round"/>
  </g>
  <!-- Лунная дорожка на воде -->
  <path d="M72 204 H114 M64 216 H122 M78 228 H110" stroke="var(--sun)" stroke-width="2.2" stroke-linecap="round" opacity="0.7"/>
</svg>`;

const STYLE_CSS = `:root {
  --fs: 19px;
  --bg: #f4eede;
  --surface: #fcf7ea;
  --ink: #2a2318;
  --muted: #786a52;
  --accent: #1f5a85;
  --accent-ink: #f4f9fc;
  --line: #dfd4ba;
  --tw1: #e6dab8;
  --tw2: #cdbd92;
  --glass: #b8a472;
  --sun: #df9f28;
  --stone: #513d29;
  --oak: #7d5730;
}
[data-theme="sepia"] {
  --bg: #eae0c4;
  --surface: #f2e9d1;
  --ink: #332b1f;
  --muted: #7c6f56;
  --accent: #1d5175;
  --accent-ink: #f0f5f8;
  --line: #d5c7a5;
  --tw1: #e0d1a6;
  --tw2: #c3b182;
  --glass: #b29966;
  --sun: #d1962a;
  --stone: #5e472f;
  --oak: #805930;
}
[data-theme="night"] {
  --bg: #10151c;
  --surface: #18202b;
  --ink: #dfe4d8;
  --muted: #989782;
  --accent: #7da9cc;
  --accent-ink: #0f141b;
  --line: #293241;
  --tw1: #1e2633;
  --tw2: #283242;
  --glass: #323f52;
  --sun: #dba638;
  --stone: #637184;
  --oak: #544c3f;
}
[data-fs="0"] { --fs: 17px; }
[data-fs="1"] { --fs: 19px; }
[data-fs="2"] { --fs: 21px; }
[data-fs="3"] { --fs: 23px; }

* { box-sizing: border-box; }
html { scroll-behavior: smooth; scroll-padding-top: 4.5rem; }
@media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }

body {
  margin: 0;
  background: var(--bg);
  color: var(--ink);
  font-family: "Iowan Old Style", "Palatino Linotype", "Book Antiqua", "PT Serif", Georgia, serif;
  font-size: var(--fs);
  line-height: 1.74;
  -webkit-text-size-adjust: 100%;
  transition: background-color 0.18s ease, color 0.18s ease;
}
a { color: var(--accent); text-underline-offset: 0.18em; }
a:focus-visible, button:focus-visible, select:focus-visible, input:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
  border-radius: 3px;
}
code {
  font-family: ui-monospace, "Cascadia Code", "Source Code Pro", Menlo, Consolas, monospace;
  font-size: 0.84em;
  background: var(--surface);
  border: 1px solid var(--line);
  padding: 0.08rem 0.35rem;
  border-radius: 4px;
}

/* Лента прогресса чтения */
.progress {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  z-index: 40;
  background: transparent;
}
.progress span {
  display: block;
  height: 100%;
  width: 0;
  background: var(--accent);
  transition: width 0.08s linear;
}

/* Верхняя панель */
.top {
  position: sticky;
  top: 0;
  z-index: 30;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.45rem 1.1rem;
  padding: 0.6rem clamp(1rem, 4vw, 2.5rem);
  background: var(--bg);
  border-bottom: 1px solid var(--line);
  font-family: "Segoe UI", system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif;
  font-size: 0.81rem;
  line-height: 1.3;
}
.brand {
  font-family: inherit;
  font-weight: 700;
  font-size: 1.02rem;
  text-decoration: none;
  color: var(--ink);
  letter-spacing: 0.01em;
}
.links {
  display: flex;
  gap: 0.95rem;
  flex: 1;
  flex-wrap: wrap;
}
.links a {
  color: var(--muted);
  text-decoration: none;
  padding: 0.22rem 0;
  border-bottom: 2px solid transparent;
}
.links a:hover, .links a[aria-current="page"] {
  color: var(--ink);
  border-bottom-color: var(--accent);
}
.tools {
  display: flex;
  gap: 0.45rem;
  flex-wrap: wrap;
  align-items: center;
}
.file-jump {
  font: inherit;
  background: var(--surface);
  color: var(--ink);
  border: 1px solid var(--line);
  border-radius: 6px;
  padding: 0.28rem 0.55rem;
  max-width: 14.5rem;
  cursor: pointer;
}
.seg {
  display: inline-flex;
  border: 1px solid var(--line);
  border-radius: 6px;
  overflow: hidden;
  background: var(--surface);
}
.seg button {
  font: inherit;
  background: transparent;
  color: var(--muted);
  border: 0;
  padding: 0.3rem 0.62rem;
  cursor: pointer;
}
.seg button + button {
  border-left: 1px solid var(--line);
}
.seg button[aria-pressed="true"] {
  background: var(--accent);
  color: var(--accent-ink);
}
.seg button:hover:not([aria-pressed="true"]) {
  color: var(--ink);
}

/* Главная страница */
.home {
  max-width: 68rem;
  margin: 0 auto;
  padding: 0 clamp(1rem, 4vw, 2.5rem) 3rem;
}
.hero {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.75fr);
  gap: 2.2rem;
  align-items: center;
  padding: clamp(1.8rem, 5vw, 4rem) 0 2rem;
}
.hero .author {
  margin: 0 0 0.3rem;
  color: var(--muted);
  font-style: italic;
}
.hero h1 {
  font-size: clamp(2.5rem, 7vw, 4.6rem);
  line-height: 1.03;
  margin: 0 0 1rem;
  font-weight: 500;
  letter-spacing: -0.02em;
}
.lead {
  max-width: 36rem;
  margin: 0 0 1.35rem;
  font-size: 1.01rem;
  color: var(--ink);
}
.epi {
  margin: 0 0 1.5rem;
  padding: 0.1rem 0 0.1rem 1.1rem;
  border-left: 2px solid var(--accent);
  max-width: 33rem;
}
.epi p {
  margin: 0;
  font-style: italic;
}
.epi footer {
  margin-top: 0.4rem;
  color: var(--muted);
  font-size: 0.84rem;
}
.cta {
  display: flex;
  gap: 0.65rem;
  flex-wrap: wrap;
}
.btn {
  display: inline-block;
  font-family: "Segoe UI", system-ui, sans-serif;
  font-size: 0.87rem;
  padding: 0.58rem 1.05rem;
  border: 1px solid var(--accent);
  border-radius: 6px;
  color: var(--accent);
  text-decoration: none;
  background: transparent;
  cursor: pointer;
}
.btn:hover { background: var(--surface); }
.btn.main {
  background: var(--accent);
  color: var(--accent-ink);
}
.btn.main:hover { filter: brightness(1.08); }
.resume {
  margin: 1rem 0 0;
  padding: 0.65rem 0.95rem;
  background: var(--surface);
  border: 1px solid var(--line);
  border-left: 3px solid var(--accent);
  border-radius: 6px;
  font-family: "Segoe UI", system-ui, sans-serif;
  font-size: 0.88rem;
  color: var(--muted);
}
.dehesa {
  width: 100%;
  height: auto;
  max-height: 22rem;
  border: 1px solid var(--line);
  border-radius: 8px;
}
.dehesa .tw1 { fill: var(--tw1); }
.dehesa .tw2 { fill: var(--tw2); }
.dehesa .glass { fill: var(--glass); }
.dehesa .sun { fill: var(--sun); opacity: 0.88; }
.dehesa .stone { fill: var(--stone); }
.dehesa .oak { fill: var(--oak); }

/* Закладки */
.mine {
  margin: 1rem 0 2rem;
  padding: 1.15rem 1.35rem;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 8px;
}
.mine h2 {
  margin: 0 0 0.6rem;
  font-size: 1.18rem;
}
.mine ul {
  list-style: none;
  margin: 0;
  padding: 0;
  font-size: 0.94rem;
}
.mine li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding: 0.4rem 0;
  border-top: 1px solid var(--line);
}
.mine li:first-child { border-top: 0; }
.mine button {
  font: 0.8rem "Segoe UI", system-ui, sans-serif;
  background: none;
  border: 0;
  color: var(--muted);
  cursor: pointer;
  text-decoration: underline;
}
.mine button:hover { color: var(--ink); }

/* Оглавление */
.toc-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.8rem;
  margin: 2rem 0 1rem;
  border-bottom: 1px solid var(--line);
  padding-bottom: 0.85rem;
}
.toc-head h2 {
  margin: 0;
  font-size: 1.48rem;
  font-weight: 600;
}
.toc-stats {
  font: 0.8rem "Segoe UI", system-ui, sans-serif;
  color: var(--muted);
  margin-left: 0.5rem;
  font-weight: 400;
}
.toc-controls {
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem;
  align-items: center;
}
.toc-search {
  font: 0.82rem "Segoe UI", system-ui, sans-serif;
  padding: 0.34rem 0.75rem;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: var(--surface);
  color: var(--ink);
  min-width: 13.5rem;
}
.chips {
  display: flex;
  gap: 0.38rem;
  flex-wrap: wrap;
}
.chip {
  font: 0.79rem "Segoe UI", system-ui, sans-serif;
  background: transparent;
  color: var(--muted);
  border: 1px solid var(--line);
  border-radius: 999px;
  padding: 0.3rem 0.82rem;
  cursor: pointer;
}
.chip[aria-pressed="true"] {
  background: var(--accent);
  border-color: var(--accent);
  color: var(--accent-ink);
}
.toc-group h3 {
  margin: 1.6rem 0 0.5rem;
  font-size: 1.04rem;
  color: var(--muted);
  font-weight: 600;
}
.toc-group[hidden], .toc li[hidden] { display: none; }
.toc ol {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(19.5rem, 1fr));
  gap: 0.65rem;
}
.toc li a {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 100%;
  padding: 0.78rem 0.95rem;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 6px;
  text-decoration: none;
  color: var(--ink);
  transition: border-color 0.15s ease;
}
.toc li a:hover {
  border-color: var(--accent);
}
.toc .t {
  display: block;
  font-weight: 600;
  font-size: 0.99rem;
}
.toc .orig {
  display: block;
  font-size: 0.82rem;
  font-style: italic;
  color: var(--muted);
  margin-top: 0.08rem;
}
.toc .s {
  display: block;
  margin-top: 0.3rem;
  font-size: 0.85rem;
  line-height: 1.45;
  color: var(--muted);
}
.toc .k {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 0.45rem;
  font: 0.71rem "Segoe UI", system-ui, sans-serif;
  color: var(--accent);
  letter-spacing: 0.04em;
  text-transform: uppercase;
}
.note-about {
  margin-top: 1.8rem;
  color: var(--muted);
  font-size: 0.9rem;
}

/* Страница чтения (.reader) */
.reader {
  max-width: 43rem;
  margin: 0 auto;
  padding: 2rem clamp(1rem, 4vw, 1.5rem) 1rem;
}
.ch {
  margin-bottom: 2rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid var(--line);
}
.where {
  margin: 0 0 0.45rem;
  font-family: "Segoe UI", system-ui, sans-serif;
  font-size: 0.82rem;
  color: var(--muted);
}
.where a { color: var(--muted); text-decoration: none; }
.where a:hover { color: var(--accent); }
.ch h1 {
  margin: 0;
  font-size: clamp(1.85rem, 4.8vw, 2.65rem);
  line-height: 1.15;
  font-weight: 600;
}
.ch .sub {
  margin: 0.45rem 0 0;
  color: var(--muted);
  font-style: italic;
  font-size: 0.95rem;
}
.ch-actions {
  margin-top: 1rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  align-items: center;
}
.act-btn {
  font: 0.8rem "Segoe UI", system-ui, sans-serif;
  background: transparent;
  color: var(--accent);
  border: 1px solid var(--accent);
  border-radius: 6px;
  padding: 0.34rem 0.78rem;
  cursor: pointer;
}
.act-btn[aria-pressed="true"] {
  background: var(--accent);
  color: var(--accent-ink);
}
.act-btn.secondary {
  color: var(--muted);
  border-color: var(--line);
  background: var(--surface);
}
.act-btn.secondary:hover {
  color: var(--ink);
  border-color: var(--accent);
}

/* Быстрое оглавление глав внутри страницы */
.ch-outline {
  margin: 1rem 0 0;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  align-items: center;
  font-family: "Segoe UI", system-ui, sans-serif;
  font-size: 0.76rem;
}
.ch-outline span {
  color: var(--muted);
}
.ch-outline a {
  text-decoration: none;
  color: var(--muted);
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 999px;
  padding: 0.18rem 0.6rem;
}
.ch-outline a:hover {
  color: var(--accent);
  border-color: var(--accent);
}

.qblock {
  margin: 1.5rem 0;
  padding: 1rem 1.25rem;
  background: var(--surface);
  border: 1px solid var(--line);
  border-left: 3px solid var(--accent);
  border-radius: 0 8px 8px 0;
}
.qblock p {
  margin: 0;
  text-indent: 0;
}
.qblock p.sense {
  font-style: italic;
}
.qblock p.orig-es {
  margin-top: 0.55rem;
  padding-top: 0.55rem;
  border-top: 1px dashed var(--line);
  font-size: 0.9rem;
  color: var(--muted);
  font-style: italic;
}
.qblock footer {
  margin-top: 0.55rem;
  color: var(--muted);
  font-size: 0.83rem;
}

.text h2.rom {
  font-size: 1.22rem;
  font-weight: 600;
  margin: 2rem 0 0.65rem;
  color: var(--ink);
  letter-spacing: 0.01em;
}
.text h2.rom:first-child {
  margin-top: 0.5rem;
}
.text p {
  margin: 0 0 0.45rem;
  text-align: justify;
  hyphens: auto;
  -webkit-hyphens: auto;
  text-indent: 1.5em;
  orphans: 2;
  widows: 2;
}
.text h2.rom + p {
  text-indent: 0;
}
.text h2.rom + p::first-letter {
  font-size: 1.35em;
  font-weight: 600;
  color: var(--accent);
}

.commentary {
  margin-top: 1.9rem;
  padding: 1rem 1.2rem;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 8px;
}
.commentary h3 {
  margin: 0 0 0.4rem;
  font-family: "Segoe UI", system-ui, sans-serif;
  font-size: 0.86rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--accent);
}
.commentary p {
  margin: 0;
  text-indent: 0;
  font-size: 0.93rem;
  line-height: 1.6;
  color: var(--muted);
  text-align: left;
}

.persons {
  margin: 1.8rem 0 0;
  padding-top: 1rem;
  border-top: 1px solid var(--line);
}
.persons h2 {
  font-family: "Segoe UI", system-ui, sans-serif;
  font-size: 0.86rem;
  margin: 0 0 0.65rem;
  font-weight: 600;
  color: var(--muted);
  text-transform: uppercase;
  letter-spacing: 0.06em;
}
.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}
.tags a, .tags span {
  font: 0.81rem/1.1 "Segoe UI", system-ui, sans-serif;
  padding: 0.42rem 0.72rem;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 999px;
  color: var(--ink);
  text-decoration: none;
}
.tags a:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.pager {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.8rem;
  margin: 2.5rem 0 1rem;
}
.pager a {
  display: block;
  padding: 0.85rem 1.05rem;
  border: 1px solid var(--line);
  border-radius: 8px;
  text-decoration: none;
  color: var(--ink);
  background: var(--surface);
  font-family: "Segoe UI", system-ui, sans-serif;
}
.pager a:hover { border-color: var(--accent); }
.pager small {
  display: block;
  color: var(--muted);
  font-size: 0.75rem;
}
.pager span {
  display: block;
  font-size: 0.93rem;
  font-weight: 600;
  line-height: 1.32;
  margin-top: 0.15rem;
}
.pager .next { text-align: right; grid-column: 2; }
.pager .prev { grid-column: 1; }

/* Герои и места */
.geroi .text h2, .page-about .text h2 {
  font-size: 1.3rem;
  margin: 2rem 0 0.75rem;
}
.geroi .text h2:first-child, .page-about .text h2:first-child {
  margin-top: 0.4rem;
}
.cards {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 0.7rem;
}
.cards li {
  padding: 0.85rem 1.05rem;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 6px;
}
.cards h3 {
  margin: 0 0 0.25rem;
  font-size: 1.04rem;
}
.cards p {
  margin: 0;
  text-indent: 0;
  text-align: left;
  font-size: 0.94rem;
  color: var(--muted);
  line-height: 1.56;
}
.geroi .hint {
  margin-top: 2rem;
  text-indent: 0;
  color: var(--muted);
  font-size: 0.9rem;
}

/* Подвал */
.foot {
  max-width: 43rem;
  margin: 2rem auto 0;
  padding: 1.5rem clamp(1rem, 4vw, 1.5rem) 3rem;
  border-top: 1px solid var(--line);
  color: var(--muted);
  font: 0.8rem/1.6 "Segoe UI", system-ui, sans-serif;
}
.foot p { margin: 0.25rem 0; }
.page-home .foot { max-width: 68rem; }

@media (max-width: 760px) {
  .hero { grid-template-columns: 1fr; }
  .dehesa { max-height: 13.5rem; order: -1; }
  .text p { text-align: left; }
  .pager { grid-template-columns: 1fr; }
  .pager .next, .pager .prev { grid-column: 1; text-align: left; }
  .tools { width: 100%; justify-content: space-between; }
}
@media print {
  .top, .progress, .pager, .ch-actions, .ch-outline { display: none; }
  body { background: #fff; color: #000; }
}
`;

function renderHeader(activeFile) {
  const optionsHtml = NAV_PAGES.map(
    (m) => `<option value="${m.file}"${m.file === activeFile ? " selected" : ""}>${m.label}</option>`
  ).join("");

  const isCurr = (file) => (activeFile === file ? ' aria-current="page"' : "");

  return `<header class="top">
  <a class="brand" href="index.html">Легенды · Бекер</a>
  <nav class="links" aria-label="Разделы издания">
    <a href="index.html"${isCurr("index.html")}>Оглавление</a>
    <a href="monte.html"${isCurr("monte.html")}>Читать с начала</a>
    <a href="personazhi.html"${isCurr("personazhi.html")}>Герои и места</a>
    <a href="o-knige.html"${isCurr("o-knige.html")}>О книге</a>
  </nav>
  <div class="tools">
    <select id="page-select" class="file-jump" aria-label="Быстрый переход по страницам">${optionsHtml}</select>
    <div class="seg" role="group" aria-label="Тема оформления">
      <button type="button" data-set-theme="paper" aria-pressed="false">Бумага</button>
      <button type="button" data-set-theme="sepia" aria-pressed="false">Сепия</button>
      <button type="button" data-set-theme="night" aria-pressed="false">Ночь</button>
    </div>
    <div class="seg" role="group" aria-label="Размер шрифта">
      <button type="button" id="fs-down" aria-label="Уменьшить шрифт">А−</button>
      <button type="button" id="fs-up" aria-label="Увеличить шрифт">А+</button>
    </div>
  </div>
</header>`;
}

function renderFooter() {
  return `<footer class="foot">
  <p>«Легенды» (Leyendas) — Густаво Адольфо Бекер, 1858–1864 (посмертное собрание — Мадрид, 1871). Многостраничное издание: двенадцать избранных легенд Сории, Монкайо, Толедо и Севильи, послесловие о судьбе книги и справочник героев и мест.</p>
  <p>Испанский оригинал находится в общественном достоянии; страницы издания содержат подробное литературное изложение по главам, ключевые сцены с параллельными испанскими цитатами и историко-литературный комментарий. Темы оформления, размер шрифта и закладки сохраняются локально в браузере и работают автономно. Навигация: <a href="index.html">оглавление</a>, <a href="monte.html">начало чтения</a>, <a href="personazhi.html">герои и места</a>, <a href="o-knige.html">о книге</a>.</p>
</footer>`;
}

function renderHomeMain() {
  const soriaItems = ALL_LEGENDS.filter((l) => l.group === "soria");
  const toledoItems = ALL_LEGENDS.filter((l) => l.group === "toledo");
  const sacraItems = ALL_LEGENDS.filter((l) => l.group === "sacra");

  const renderTocItem = (item) => `<li>
    <a href="${item.file}" data-toc-slug="${item.slug}">
      <div>
        <span class="t">${item.title}</span>
        <span class="orig">${item.origTitle}</span>
        <span class="s">${item.shortDesc}</span>
      </div>
      <span class="k"><span>${item.tagLabel}</span><span class="bm-indicator" data-bm-check="${item.slug}"></span></span>
    </a>
  </li>`;

  return `<main class="home" id="app-main">
  <section class="hero">
    <div class="hero-text">
      <p class="author">Густаво Адольфо Бекер (Gustavo Adolfo Bécquer, 1836–1870)</p>
      <h1>Легенды</h1>
      <p class="lead">Многостраничное издание вершины испанского романтизма (1858–1864): двенадцать избранных легенд — от призраков тамплиеров на «Горе душ» и колдовских «Зелёных глаз» Монкайо до оживающих соборов Толедо и рождественского органа Севильи — и послесловие о поэтике тайны. 13 страниц чтения, словарь героев и мест, лента прогресса, закладки и три книжные темы оформления.</p>
      <blockquote class="epi">
        <p>В ту ночь я не сомкнул глаз; когда пробило час ночи и колокола зазвонили к заутрене за усопших, мне почудилось, будто под окнами скользят лёгкие шаги и шелестят сухие листья…</p>
        <footer>из пролога легенды «Гора душ» (El Monte de las Ánimas, Сория, 1861)</footer>
      </blockquote>
      <div class="cta">
        <a class="btn main" href="monte.html">Читать с начала</a>
        <a class="btn" href="#toc">К оглавлению</a>
        <a class="btn" href="personazhi.html">Герои и места</a>
        <a class="btn" href="o-knige.html">О книге</a>
      </div>
      <p id="resume" class="resume" hidden></p>
    </div>
    ${HERO_SVG}
  </section>

  <section class="mine" id="mine" hidden>
    <h2>Ваши закладки</h2>
    <ul id="bm-list"></ul>
  </section>

  <section id="toc" class="toc">
    <div class="toc-head">
      <h2>Оглавление (13 страниц чтения) <span class="toc-stats" id="read-stats"></span></h2>
      <div class="toc-controls">
        <input type="search" id="toc-search" class="toc-search" placeholder="Поиск по легендам, городам, героям…" aria-label="Поиск по оглавлению">
        <div class="chips" role="group" aria-label="Фильтр оглавления по циклам">
          <button type="button" class="chip" data-filter="all" aria-pressed="true">Всё (13)</button>
          <button type="button" class="chip" data-filter="soria" aria-pressed="false">Сория и Монкайо (5)</button>
          <button type="button" class="chip" data-filter="toledo" aria-pressed="false">Толедо (3)</button>
          <button type="button" class="chip" data-filter="sacra" aria-pressed="false">Святыни и музыка (4)</button>
          <button type="button" class="chip" data-filter="fin" aria-pressed="false">Послесловие (1)</button>
        </div>
      </div>
    </div>

    <section class="toc-group" data-group="soria">
      <h3>Цикл Сории и гор Монкайо — призраки тамплиеров, духи источников и лунный свет</h3>
      <ol>${soriaItems.map(renderTocItem).join("")}</ol>
    </section>

    <section class="toc-group" data-group="toledo">
      <h3>Цикл Толедо — готические соборы, оживший мрамор и ночные поединки</h3>
      <ol>${toledoItems.map(renderTocItem).join("")}</ol>
    </section>

    <section class="toc-group" data-group="sacra">
      <h3>Святыни, музыка и обеты — Севилья, Наварра, Пиренеи и Кастилия</h3>
      <ol>${sacraItems.map(renderTocItem).join("")}</ol>
    </section>

    <section class="toc-group" data-group="fin">
      <h3>Послесловие издания</h3>
      <ol>${renderTocItem(EPILOGUE_PAGE)}</ol>
    </section>

    <p class="note-about">Каждая легенда расположена на отдельной странице, разбита на авторские римские главы (I–IV), снабжена двуязычным эпиграфом, списком действующих лиц и литературным комментарием. Для переключения между страницами во время чтения можно использовать стрелки <code>←</code> и <code>→</code> на клавиатуре.</p>
  </section>
</main>`;
}

function addSectionAnchorsAndOutline(bodyHtml, hasPersons) {
  let idx = 0;
  const links = [];
  const processedHtml = bodyHtml
    .replace(/<h2 class="rom">(.*?)<\/h2>/g, (_, headingText) => {
      idx++;
      const id = `sec-${idx}`;
      const shortLabel = headingText.split(".")[0] || `Глава ${idx}`;
      links.push(`<a href="#${id}">${shortLabel}</a>`);
      return `<h2 class="rom" id="${id}">${headingText}</h2>`;
    })
    .replace('<div class="commentary">', () => {
      links.push('<a href="#sec-commentary">Комментарий</a>');
      return '<div class="commentary" id="sec-commentary">';
    });

  if (hasPersons) {
    links.push('<a href="#sec-persons">Действующие лица</a>');
  }

  const outlineHtml =
    links.length > 0
      ? `<nav class="ch-outline" aria-label="Разделы страницы"><span>Главы:</span>${links.join("")}</nav>`
      : "";

  return { processedHtml, outlineHtml };
}

function renderReadingMain(page) {
  const tagsHtml = page.persons
    .map((p) => `<a href="personazhi.html" title="Перейти в справочник героев и мест">${p}</a>`)
    .join("");

  const { processedHtml, outlineHtml } = addSectionAnchorsAndOutline(page.bodyHtml, true);

  return `<main class="reader" id="app-main">
  <article class="ch">
    <p class="where"><a href="index.html">Легенды · Бекер</a> · ${page.where}</p>
    <h1>${page.title}</h1>
    <p class="sub">${page.origTitle} · ${page.sub}</p>
    <div class="ch-actions">
      <button type="button" id="bm" class="act-btn" aria-pressed="false">Поставить закладку</button>
      <button type="button" id="toggle-es" class="act-btn secondary" aria-pressed="true">Испанский эпиграф</button>
    </div>
    ${outlineHtml}
    <blockquote class="qblock">
      <p class="sense">«${page.quoteRu}»</p>
      <p class="orig-es" id="orig-es-line">«${page.quoteEs}»</p>
      <footer>${page.quoteFooter}</footer>
    </blockquote>
    <div class="text">
      ${processedHtml}
    </div>
    <section class="persons" id="sec-persons">
      <h2>Действующие лица, образы и места</h2>
      <div class="tags">${tagsHtml}</div>
    </section>
  </article>
  <nav class="pager" aria-label="Следующая и предыдущая страницы">
    <a class="prev" href="${page.prev.href}" rel="prev"><small>${page.prev.small}</small><span>${page.prev.label}</span></a>
    <a class="next" href="${page.next.href}" rel="next"><small>${page.next.small}</small><span>${page.next.label}</span></a>
  </nav>
</main>`;
}

function renderCharactersMain() {
  // Описания героев уже содержат ссылки на легенды, подписанные названиями легенд
  const sectionsHtml = CHARACTERS_PAGE.sections
    .map(
      (sec) => `<h2>${sec.heading}</h2>
      <ul class="cards">
        ${sec.items.map((item) => `<li><h3>${item.name}</h3><p>${item.desc}</p></li>`).join("")}
      </ul>`
    )
    .join("");

  return `<main class="reader" id="app-main">
  <article class="ch">
    <p class="where"><a href="index.html">Легенды · Бекер</a> · ${CHARACTERS_PAGE.where}</p>
    <h1>${CHARACTERS_PAGE.title}</h1>
    <p class="sub">${CHARACTERS_PAGE.sub}</p>
    <div class="text">
      ${sectionsHtml}
      <p class="hint">Имена, топонимы и сюжетные мотивы сверены по классическому мадридскому собранию сочинений Г. А. Бекера («Obras de Gustavo Adolfo Bécquer», 1871) и критическим комментариям.</p>
    </div>
  </article>
  <nav class="pager" aria-label="Следующая и предыдущая страницы">
    <a class="prev" href="epilogo.html" rel="prev"><small>← Послесловие</small><span>Поэтика тайны: судьба «Легенд»</span></a>
    <a class="next" href="o-knige.html" rel="next"><small>О книге →</small><span>О книге и об авторе</span></a>
  </nav>
</main>`;
}

function renderAboutMain() {
  return `<main class="reader" id="app-main">
  <article class="ch">
    <p class="where"><a href="index.html">Легенды · Бекер</a> · ${ABOUT_PAGE.where}</p>
    <h1>${ABOUT_PAGE.title}</h1>
    <p class="sub">${ABOUT_PAGE.sub}</p>
    <div class="text">
      ${ABOUT_PAGE.bodyHtml}
    </div>
  </article>
  <nav class="pager" aria-label="Следующая и предыдущая страницы">
    <a class="prev" href="personazhi.html" rel="prev"><small>← Справочник</small><span>Герои, призраки и места</span></a>
    <a class="next" href="monte.html" rel="next"><small>Начать чтение →</small><span>Легенда 1. Гора душ</span></a>
  </nav>
</main>`;
}

function buildFullHtmlDocument({ file, page, docTitle, bodyClass, slugAttr, titleAttr, mainHtml, forViteIndex = false }) {
  const headBootScript = `<script>(function(){try{var t=localStorage.getItem('becquer:theme');if(!t){t=window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches?'night':'paper'}document.documentElement.setAttribute('data-theme',t);var f=localStorage.getItem('becquer:fs');if(f)document.documentElement.setAttribute('data-fs',f);}catch(e){document.documentElement.setAttribute('data-theme','paper')}})();</script>`;
  const bodyAttrs = slugAttr
    ? ` class="${bodyClass}" data-page="${page}" data-slug="${slugAttr}" data-title="${titleAttr.replace(/"/g, "&quot;")}"`
    : ` class="${bodyClass}" data-page="${page}"`;

  const styleAndScriptLinks = forViteIndex
    ? `<link rel="stylesheet" href="/src/index.css">\n`
    : `<link rel="stylesheet" href="assets/style.css">\n`;

  const bottomScript = forViteIndex
    ? `<script type="module" src="/src/main.tsx"></script>`
    : `<script src="assets/app.js"></script>`;

  return `<!DOCTYPE html>
<html lang="ru" data-theme="paper">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${docTitle}</title>
${headBootScript}
${styleAndScriptLinks}</head>
<body${bodyAttrs}>
<div class="progress" aria-hidden="true"><span id="bar"></span></div>
${renderHeader(file)}
${mainHtml}
${renderFooter()}
${bottomScript}
</body>
</html>`;
}

// Собираем словарь всех 16 страниц (ключ — имя файла, page — короткое имя страницы для адреса)
const PAGES_DICT = {};

// 1. Главная
PAGES_DICT["index.html"] = {
  file: "index.html",
  page: "index",
  docTitle: "Легенды — Густаво Адольфо Бекер",
  bodyClass: "page-home",
  slugAttr: "",
  titleAttr: "",
  mainHtml: renderHomeMain()
};

// 2. 12 легенд + послесловие
for (const page of ALL_READING_PAGES) {
  PAGES_DICT[page.file] = {
    file: page.file,
    page: page.slug,
    docTitle: `${page.title} — Легенды — Густаво Адольфо Бекер`,
    bodyClass: "page-reader",
    slugAttr: page.slug,
    titleAttr: page.title,
    mainHtml: renderReadingMain(page)
  };
}

// 3. Герои и места
PAGES_DICT["personazhi.html"] = {
  file: "personazhi.html",
  page: "personazhi",
  docTitle: "Герои, призраки и места — Легенды — Густаво Адольфо Бекер",
  bodyClass: "page-reader page-geroi geroi",
  slugAttr: "",
  titleAttr: "",
  mainHtml: renderCharactersMain()
};

// 4. О книге
PAGES_DICT["o-knige.html"] = {
  file: "o-knige.html",
  page: "o-knige",
  docTitle: "О книге и об авторе — Легенды — Густаво Адольфо Бекер",
  bodyClass: "page-reader page-about",
  slugAttr: "",
  titleAttr: "",
  mainHtml: renderAboutMain()
};

// Генерируем полные тексты автономных страниц
const STANDALONE_HTML_FILES = {};
for (const [fileName, cfg] of Object.entries(PAGES_DICT)) {
  STANDALONE_HTML_FILES[fileName] = buildFullHtmlDocument({ ...cfg, forViteIndex: false });
}

// Клиентский скрипт на чистом JavaScript (assets/app.js).
// String.raw: обратные косые черты в регулярных выражениях пишутся как есть.
const APP_JS = String.raw`(function(){
"use strict";
var KEY = "becquer:";
var PAGES = ${JSON.stringify(PAGES_DICT)};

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

function setTheme(t) {
  root.setAttribute("data-theme", t);
  set("theme", t);
  var bs = document.querySelectorAll("[data-set-theme]");
  for (var i = 0; i < bs.length; i++) {
    bs[i].setAttribute("aria-pressed", bs[i].getAttribute("data-set-theme") === t ? "true" : "false");
  }
}

function fs(d) {
  var c = parseInt(root.getAttribute("data-fs") || "1", 10);
  c = Math.max(0, Math.min(3, c + d));
  root.setAttribute("data-fs", String(c));
  set("fs", String(c));
}

// Доля прочитанного: 0 — начало страницы, 1 — конец
function pos() {
  var max = root.scrollHeight - root.clientHeight;
  return max > 0 ? Math.min(1, Math.max(0, (window.pageYOffset || root.scrollTop) / max)) : 0;
}

// Мгновенный переход к нужной доле страницы: новая страница открывается сразу на месте, без анимации прокрутки
function jumpToFraction(f) {
  var y = Math.round((root.scrollHeight - root.clientHeight) * (f || 0));
  if (Math.abs((window.pageYOffset || root.scrollTop) - y) < 1) return;
  var prev = root.style.scrollBehavior;
  root.style.scrollBehavior = "auto";
  root.getClientRects(); // принудительный пересчёт: иначе Chrome не учтёт смену scroll-behavior
  window.scrollTo(0, y);
  root.style.scrollBehavior = prev;
}

function fileFromPage(page) {
  var f = page ? page + ".html" : "";
  return PAGES[f] ? f : "";
}

// Страница, указанная в адресе (#page=rayo); прежний вид #page=rayo.html тоже понимается
function fileFromHash() {
  var m = location.hash.match(/^#page=([a-z-]+?)(?:\.html)?$/);
  return m ? fileFromPage(m[1]) : "";
}

// Страница, с которой загружен сам документ (не меняется при переходах внутри издания)
var staticFile = fileFromPage(document.body.getAttribute("data-page")) || "index.html";
var currentFile = staticFile;
var tick = false;

function urlFor(file) {
  return file === staticFile ? location.pathname + location.search : "#page=" + PAGES[file].page;
}

function markVisited(slug, progressVal) {
  if (!slug) return;
  var readMap = readJSON("read", {});
  var prev = readMap[slug] || 0;
  if (progressVal >= prev) {
    readMap[slug] = +Math.max(prev, progressVal, 0.05).toFixed(2);
    set("read", JSON.stringify(readMap));
  }
}

function updateScrollProgress() {
  if (tick) return;
  tick = true;
  requestAnimationFrame(function() {
    tick = false;
    var bar = document.getElementById("bar");
    var slug = document.body.getAttribute("data-slug");
    var title = document.body.getAttribute("data-title");
    if (!slug) {
      if (bar) bar.style.width = "0%";
      return;
    }
    var p = pos();
    if (bar) bar.style.width = (p * 100).toFixed(1) + "%";
    set("last", JSON.stringify({ slug: slug, title: title, pos: +p.toFixed(3) }));
    markVisited(slug, p);
  });
}

function bindHeaderControls() {
  setTheme(root.getAttribute("data-theme") || "paper");
  var bs = document.querySelectorAll("[data-set-theme]");
  for (var i = 0; i < bs.length; i++) {
    bs[i].onclick = function(e) {
      setTheme(e.currentTarget.getAttribute("data-set-theme"));
    };
  }
  var up = document.getElementById("fs-up");
  var dn = document.getElementById("fs-down");
  if (up) up.onclick = function() { fs(1); };
  if (dn) dn.onclick = function() { fs(-1); };

  var select = document.getElementById("page-select");
  if (select) {
    select.value = currentFile;
    select.onchange = function(e) {
      var target = e.target.value;
      if (target && PAGES[target]) {
        navigateToPage(target, 0);
      }
    };
  }

  var navLinks = document.querySelectorAll(".top .links a");
  for (var j = 0; j < navLinks.length; j++) {
    var href = navLinks[j].getAttribute("href");
    if (href === currentFile) {
      navLinks[j].setAttribute("aria-current", "page");
    } else {
      navLinks[j].removeAttribute("aria-current");
    }
  }
}

function bindPageSpecificFeatures() {
  var body = document.body;
  var slug = body.getAttribute("data-slug");
  var title = body.getAttribute("data-title");

  var esBtn = document.getElementById("toggle-es");
  var esLine = document.getElementById("orig-es-line");
  if (esBtn && esLine) {
    var showEs = get("show_es", "1") !== "0";
    esLine.hidden = !showEs;
    esBtn.setAttribute("aria-pressed", showEs ? "true" : "false");
    esBtn.onclick = function() {
      showEs = !showEs;
      esLine.hidden = !showEs;
      esBtn.setAttribute("aria-pressed", showEs ? "true" : "false");
      set("show_es", showEs ? "1" : "0");
    };
  }

  if (slug) {
    markVisited(slug, pos());
    updateScrollProgress();
    var bm = document.getElementById("bm");
    var paintBm = function() {
      var all = readJSON("bm", {});
      var on = !!all[slug];
      bm.setAttribute("aria-pressed", on ? "true" : "false");
      bm.textContent = on ? "Закладка стоит (снять)" : "Поставить закладку";
    };
    if (bm) {
      paintBm();
      bm.onclick = function() {
        var all = readJSON("bm", {});
        if (all[slug]) delete all[slug];
        else all[slug] = { title: title, pos: +pos().toFixed(3) };
        set("bm", JSON.stringify(all));
        paintBm();
      };
    }
  } else {
    var bar = document.getElementById("bar");
    if (bar) bar.style.width = "0%";
  }

  var home = document.querySelector(".page-home");
  if (home) {
    var last = readJSON("last", null);
    var rs = document.getElementById("resume");
    if (last && last.slug && rs) {
      rs.hidden = false;
      rs.innerHTML =
        'Вы остановились на странице: <a href="' +
        esc(last.slug) +
        ".html#pos=" +
        last.pos +
        '">' +
        esc(last.title) +
        "</a> — прочитано " +
        Math.round(last.pos * 100) +
        "%";
    } else if (rs) {
      rs.hidden = true;
    }

    var renderBookmarksAndStatus = function() {
      var all = readJSON("bm", {});
      var readMap = readJSON("read", {});
      var ks = Object.keys(all);
      var box = document.getElementById("mine");
      var ul = document.getElementById("bm-list");
      if (box && ul) {
        box.hidden = ks.length === 0;
        ul.innerHTML = "";
        ks.forEach(function(k) {
          var li = document.createElement("li");
          li.innerHTML =
            '<a href="' +
            esc(k) +
            ".html#pos=" +
            all[k].pos +
            '">' +
            esc(all[k].title) +
            " (" +
            Math.round(all[k].pos * 100) +
            '%)</a><button type="button" data-del="' +
            esc(k) +
            '">Удалить</button>';
          ul.appendChild(li);
        });
      }

      var indicators = document.querySelectorAll("[data-bm-check]");
      var readCount = 0;
      for (var m = 0; m < indicators.length; m++) {
        var sKey = indicators[m].getAttribute("data-bm-check");
        var prog = readMap[sKey] || 0;
        if (prog > 0) readCount++;
        var parts = [];
        if (all[sKey]) parts.push("★ закладка");
        if (prog >= 0.75) parts.push("✓ прочитано");
        else if (prog > 0) parts.push(Math.round(prog * 100) + "%");
        indicators[m].textContent = parts.join(" · ");
      }
      var statsEl = document.getElementById("read-stats");
      if (statsEl) {
        statsEl.textContent = readCount > 0 ? "· открыто " + readCount + " из 13" : "";
      }
    };

    var bmListEl = document.getElementById("bm-list");
    if (bmListEl) {
      bmListEl.onclick = function(e) {
        var k = e.target && e.target.getAttribute && e.target.getAttribute("data-del");
        if (!k) return;
        var all = readJSON("bm", {});
        delete all[k];
        set("bm", JSON.stringify(all));
        renderBookmarksAndStatus();
      };
    }
    renderBookmarksAndStatus();

    var chips = document.querySelectorAll(".chip");
    var groups = document.querySelectorAll(".toc-group");
    var searchInput = document.getElementById("toc-search");
    var activeFilter = "all";

    var applyTocFilter = function() {
      var q = searchInput ? searchInput.value.trim().toLowerCase() : "";
      for (var b = 0; b < groups.length; b++) {
        var grp = groups[b];
        var gName = grp.getAttribute("data-group");
        var groupMatch = activeFilter === "all" || gName === activeFilter;
        if (!groupMatch) {
          grp.hidden = true;
          continue;
        }
        var items = grp.querySelectorAll("li");
        var visibleCount = 0;
        for (var c = 0; c < items.length; c++) {
          var txt = items[c].textContent.toLowerCase();
          var match = !q || txt.indexOf(q) !== -1;
          items[c].hidden = !match;
          if (match) visibleCount++;
        }
        grp.hidden = visibleCount === 0;
      }
    };

    for (var j = 0; j < chips.length; j++) {
      chips[j].onclick = function(e) {
        activeFilter = e.currentTarget.getAttribute("data-filter") || "all";
        for (var a = 0; a < chips.length; a++) {
          chips[a].setAttribute("aria-pressed", chips[a] === e.currentTarget ? "true" : "false");
        }
        applyTocFilter();
      };
    }
    if (searchInput) {
      searchInput.oninput = applyTocFilter;
    }
  }
}

// Переход на страницу издания без перезагрузки документа.
// fromHistory = true — переход по кнопкам «Назад»/«Вперёд» или при загрузке: новая запись в историю не добавляется.
function navigateToPage(targetFile, scrollFraction, fromHistory) {
  var cfg = PAGES[targetFile];
  if (!cfg) return;

  if (!fromHistory) {
    try {
      // Запоминаем место на покидаемой странице, чтобы «Назад» вернул именно туда
      history.replaceState({ file: currentFile, pos: +pos().toFixed(4) }, "", location.href);
      history.pushState({ file: targetFile, pos: scrollFraction || 0 }, "", urlFor(targetFile));
    } catch (e) {}
  }

  currentFile = targetFile;
  document.title = cfg.docTitle;
  document.body.className = cfg.bodyClass;
  document.body.setAttribute("data-page", cfg.page);
  if (cfg.slugAttr) {
    document.body.setAttribute("data-slug", cfg.slugAttr);
    document.body.setAttribute("data-title", cfg.titleAttr);
  } else {
    document.body.removeAttribute("data-slug");
    document.body.removeAttribute("data-title");
  }

  var mainEl = document.getElementById("app-main") || document.querySelector("main");
  if (mainEl) {
    mainEl.outerHTML = cfg.mainHtml;
  }

  bindHeaderControls();
  bindPageSpecificFeatures();
  jumpToFraction(scrollFraction || 0);
  updateScrollProgress();
}

// Перехват кликов по внутренним ссылкам: страницы издания открываются мгновенно
document.addEventListener("click", function(e) {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  var a = e.target && e.target.closest ? e.target.closest("a") : null;
  if (!a) return;
  var rawHref = a.getAttribute("href");
  if (!rawHref) return;

  if (rawHref.charAt(0) === "#") {
    var targetEl = document.getElementById(rawHref.slice(1));
    if (targetEl) {
      e.preventDefault();
      targetEl.scrollIntoView({ behavior: "smooth" });
    }
    return;
  }

  var m = rawHref.match(/^([a-z0-9-]+\.html)(?:#pos=([0-9.]+))?$/i);
  if (m && PAGES[m[1]]) {
    e.preventDefault();
    navigateToPage(m[1], m[2] ? parseFloat(m[2]) : 0, false);
  }
});

// Кнопки «Назад» и «Вперёд» браузера
window.addEventListener("popstate", function(e) {
  var st = e.state;
  var target = st && PAGES[st.file] ? st.file : fileFromHash() || staticFile;
  if (target === currentFile) return;
  navigateToPage(target, st && typeof st.pos === "number" ? st.pos : 0, true);
});

window.addEventListener("scroll", updateScrollProgress, { passive: true });

document.addEventListener("keydown", function(e) {
  if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
  var t = e.target && e.target.tagName;
  if (t === "INPUT" || t === "TEXTAREA" || t === "SELECT") return;
  var r = e.key === "ArrowRight" ? "next" : e.key === "ArrowLeft" ? "prev" : null;
  if (!r) return;
  var a = document.querySelector('a[rel="' + r + '"]');
  if (a) {
    e.preventDefault();
    a.click();
  }
});

// Инициализация при загрузке: страница из адреса важнее той, что записана в самом документе
var initialFile = fileFromHash() || staticFile;
if (initialFile !== staticFile) {
  navigateToPage(initialFile, 0, true);
} else {
  bindHeaderControls();
  bindPageSpecificFeatures();
  var posHash = location.hash.match(/^#pos=([0-9.]+)$/);
  var initPos = posHash ? Math.min(1, parseFloat(posHash[1]) || 0) : 0;
  if (initPos > 0) {
    window.addEventListener("load", function() {
      jumpToFraction(initPos);
    });
  }
}
})();
`;

// Записываем файлы в проект
const rootDir = process.cwd();
const publicDir = path.join(rootDir, "public");
const publicAssetsDir = path.join(publicDir, "assets");
const rootAssetsDir = path.join(rootDir, "assets");

fs.mkdirSync(publicAssetsDir, { recursive: true });
fs.mkdirSync(rootAssetsDir, { recursive: true });

// 1. Записываем style.css и app.js
fs.writeFileSync(path.join(publicAssetsDir, "style.css"), STYLE_CSS, "utf8");
fs.writeFileSync(path.join(rootAssetsDir, "style.css"), STYLE_CSS, "utf8");
fs.writeFileSync(path.join(rootDir, "src", "index.css"), STYLE_CSS, "utf8");

fs.writeFileSync(path.join(publicAssetsDir, "app.js"), APP_JS, "utf8");
fs.writeFileSync(path.join(rootAssetsDir, "app.js"), APP_JS, "utf8");

// 2. Записываем 15 внутренних автономных страниц в public/ и в корень проекта
for (const [fileName, htmlContent] of Object.entries(STANDALONE_HTML_FILES)) {
  if (fileName !== "index.html") {
    fs.writeFileSync(path.join(publicDir, fileName), htmlContent, "utf8");
    fs.writeFileSync(path.join(rootDir, fileName), htmlContent, "utf8");
  }
}

// 3. Записываем корневой index.html (с подключением точки входа Vite для сборки dist/index.html)
const rootIndexHtml = buildFullHtmlDocument({
  ...PAGES_DICT["index.html"],
  forViteIndex: true
});
fs.writeFileSync(path.join(rootDir, "index.html"), rootIndexHtml, "utf8");

console.log("Generated 16 standalone HTML pages + assets/style.css + assets/app.js successfully.");
