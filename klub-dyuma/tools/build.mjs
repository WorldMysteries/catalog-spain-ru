// Сборка статических страниц издания.
//
//   node tools/build.mjs
//
// Берёт вёрстку из src/layout.html и содержимое страниц из src/pages/*.html,
// собирает готовые документы в public/ (и index.html в корне — для сборки проекта),
// копирует стили, шрифты и обложку, склеивает сценарии в public/assets/js/app.js
// и обновляет встроенные копии страниц в src/generated/pages.js.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = path.join(root, 'src');
const pub = path.join(root, 'public');
const layout = fs.readFileSync(path.join(src, 'layout.html'), 'utf8');

const STATIC_ASSETS = '<link rel="stylesheet" href="assets/css/site.css">';
const STATIC_SCRIPTS = '<script defer src="assets/js/app.js"></script>';
const ENTRY_ASSETS = '<script type="module" src="/src/main.js"></script>';
const JS_ORDER = ['core.js', 'data.js', 'prefs.js', 'ui.js', 'reader.js', 'home.js', 'bookmarks.js', 'boot.js'];

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const write = (file, text) => { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, text); };
const copy = (from, to) => { fs.mkdirSync(path.dirname(to), { recursive: true }); fs.copyFileSync(from, to); };
const copyDir = (from, to) => {
  if (!fs.existsSync(from)) return 0;
  const files = fs.readdirSync(from).filter((f) => !f.startsWith('.'));
  files.forEach((f) => copy(path.join(from, f), path.join(to, f)));
  return files.length;
};

function parseFragment(file) {
  const raw = fs.readFileSync(file, 'utf8');
  const m = raw.match(/^<!--\s*meta\s+([\s\S]*?)\s*-->\s*/);
  if (!m) throw new Error('Нет блока meta в ' + path.basename(file));
  let meta;
  try { meta = JSON.parse(m[1]); } catch (e) { throw new Error('Некорректный meta в ' + path.basename(file) + ': ' + e.message); }
  return { meta, body: raw.slice(m[0].length).trim() };
}

function renderPage(file, meta, body) {
  const isEntry = file === 'index.html';
  const html = layout
    .replace(/\{\{TITLE\}\}/g, esc(meta.title))
    .replace(/\{\{DESC\}\}/g, esc(meta.desc || ''))
    .replace('{{BODYCLASS}}', esc(meta.bodyClass || ''))
    .replace('{{PAGE}}', esc(meta.page))
    .replace('{{PAGEID}}', file.replace(/\.html$/, ''))
    .replace('{{ID}}', meta.id ? ' data-id="' + esc(meta.id) + '"' : '')
    .replace('{{MAINCLASS}}', esc(meta.mainClass || ''))
    .replace('{{MAIN}}', () => body)
    .replace('{{ASSETS}}', isEntry ? ENTRY_ASSETS : STATIC_ASSETS)
    .replace('{{SCRIPTS}}', isEntry ? '' : STATIC_SCRIPTS)
    .replace('<a href="' + file + '">', '<a href="' + file + '" aria-current="page">');
  return html;
}

function bodyInner(html) {
  const m = html.match(/<body[^>]*>([\s\S]*)<\/body>/i);
  if (!m) throw new Error('Не найден <body>');
  return m[1].replace(/<script[\s\S]*?<\/script>/gi, '').trim();
}

// 1. Страницы
const pagesDir = path.join(src, 'pages');
const files = fs.readdirSync(pagesDir).filter((f) => f.endsWith('.html')).sort();
const embed = {};
for (const file of files) {
  const { meta, body } = parseFragment(path.join(pagesDir, file));
  const html = renderPage(file, meta, body);
  if (file === 'index.html') write(path.join(root, 'index.html'), html);
  else write(path.join(pub, file), html);
  embed[file] = {
    title: meta.title,
    page: meta.page,
    id: meta.id || '',
    bodyClass: meta.bodyClass || '',
    body: bodyInner(html)
  };
}

// 2. Стили, шрифты, обложка
copy(path.join(src, 'css', 'site.css'), path.join(pub, 'assets', 'css', 'site.css'));
const fonts = copyDir(path.join(src, 'fonts'), path.join(pub, 'assets', 'fonts'));
const images = copyDir(path.join(src, 'img'), path.join(pub, 'assets', 'img'));

// 3. Сценарии для статических страниц
const app = JS_ORDER.map((f) => fs.readFileSync(path.join(src, 'js', f), 'utf8').trimEnd()).join('\n\n');
write(path.join(pub, 'assets', 'js', 'app.js'),
  '/* Клуб Дюма — сценарии издания (собрано из src/js/ с помощью tools/build.mjs) */\n' + app + '\n');

// 4. Встроенные копии страниц для автономного режима
const json = JSON.stringify(embed).replace(/</g, '\\u003c');
write(path.join(src, 'generated', 'pages.js'),
  '/* Сгенерировано tools/build.mjs — не редактировать вручную. */\n' +
  '(function (w) {\n  w.KD = w.KD || {};\n  w.KD.EMBED = { pages: ' + json + ' };\n})(window);\n');

console.log('Страниц: ' + files.length + ' (index.html — в корне, остальные — в public/)');
console.log('Шрифтов: ' + fonts + ', изображений: ' + images);
console.log('Сценарии: ' + JS_ORDER.length + ' файлов → public/assets/js/app.js');
console.log('Встроенные копии: src/generated/pages.js (' + Math.round(json.length / 1024) + ' КБ)');
