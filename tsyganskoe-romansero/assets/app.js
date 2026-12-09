/* «Цыганское романсеро» — общий интерфейс читательского издания.
   Без внешних библиотек и сетевых запросов. */
(function () {
  'use strict';

  var CHAPTERS = [
    { n: '01', file: 'luna.html', ru: 'Романс о луне, луне', es: 'Romance de la luna, luna', group: 'I. Цыганская сцена', place: 'Гранада · кузница', minutes: 6 },
    { n: '02', file: 'preciosa.html', ru: 'Пресьоса и ветер', es: 'Preciosa y el aire', group: 'I. Цыганская сцена', place: 'дорога · ветер', minutes: 6 },
    { n: '03', file: 'reyerta.html', ru: 'Схватка', es: 'Reyerta', group: 'I. Цыганская сцена', place: 'ущелье Альбасете', minutes: 4 },
    { n: '04', file: 'sonambulo.html', ru: 'Сомнамбулический романс', es: 'Romance sonámbulo', group: 'I. Цыганская сцена', place: 'зелёный дом · море', minutes: 8 },
    { n: '05', file: 'monja-gitana.html', ru: 'Цыганка-монахиня', es: 'La monja gitana', group: 'I. Цыганская сцена', place: 'монастырская келья', minutes: 5 },
    { n: '06', file: 'casada-infiel.html', ru: 'Неверная жена', es: 'La casada infiel', group: 'I. Цыганская сцена', place: 'река · ночная дорога', minutes: 7 },
    { n: '07', file: 'pena-negra.html', ru: 'Романс чёрной тоски', es: 'Romance de la pena negra', group: 'I. Цыганская сцена', place: 'склон · дом Соледа', minutes: 6 },
    { n: '08', file: 'san-miguel.html', ru: 'Сан-Мигель. Гранада', es: 'San Miguel (Granada)', group: 'II. Города и архангелы', place: 'Гранада · Альбайсин', minutes: 7 },
    { n: '09', file: 'san-rafael.html', ru: 'Сан-Рафаэль. Кордова', es: 'San Rafael (Córdoba)', group: 'II. Города и архангелы', place: 'Кордова · мост', minutes: 6 },
    { n: '10', file: 'san-gabriel.html', ru: 'Сан-Габриэль. Севилья', es: 'San Gabriel (Sevilla)', group: 'II. Города и архангелы', place: 'Севилья · Guadalquivir', minutes: 6 },
    { n: '11', file: 'arresto-antonito.html', ru: 'Арест Антоньито Эль Камборьо', es: 'Prendimiento de Antoñito el Camborio', group: 'III. Удар судьбы', place: 'дорога в Севилью', minutes: 7 },
    { n: '12', file: 'smert-antonito.html', ru: 'Смерть Антоньито Эль Камборьо', es: 'Muerte de Antoñito el Camborio', group: 'III. Удар судьбы', place: 'берег Гвадалквивира', minutes: 6 },
    { n: '13', file: 'muerto-amor.html', ru: 'Погибший от любви', es: 'Muerto de amor', group: 'III. Удар судьбы', place: 'балкон · ночь', minutes: 5 },
    { n: '14', file: 'emplazado.html', ru: 'Обречённый', es: 'Romance del emplazado', group: 'III. Удар судьбы', place: 'трактир · кладбище', minutes: 7 },
    { n: '15', file: 'guardia-civil.html', ru: 'Романс об Испанской гражданской гвардии', es: 'Romance de la Guardia Civil Española', group: 'III. Удар судьбы', place: 'цыганский город', minutes: 10 },
    { n: '16', file: 'santa-olalla.html', ru: 'Мученичество Святой Олайи', es: 'Martirio de Santa Olalla', group: 'IV. Три исторических романса', place: 'Мерида', minutes: 8 },
    { n: '17', file: 'don-pedro.html', ru: 'Насмешка дона Педро на коне', es: 'Burla de Don Pedro a caballo', group: 'IV. Три исторических романса', place: 'дорога · замок', minutes: 7 },
    { n: '18', file: 'thamar-amnon.html', ru: 'Фамарь и Амнон', es: 'Thamar y Amnón', group: 'IV. Три исторических романса', place: 'библейский дом', minutes: 9 }
  ];

  window.LORCA_CHAPTERS = CHAPTERS;

  var storage = {
    get: function (key, fallback) {
      try {
        var v = window.localStorage.getItem(key);
        return v === null ? fallback : v;
      } catch (e) { return fallback; }
    },
    set: function (key, value) {
      try { window.localStorage.setItem(key, value); } catch (e) { /* file:// или приватный режим */ }
    },
    getJSON: function (key, fallback) {
      try { return JSON.parse(this.get(key, '')) || fallback; } catch (e) { return fallback; }
    }
  };

  var favicon = document.createElement('link');
  favicon.rel = 'icon';
  favicon.type = 'image/svg+xml';
  favicon.href = 'assets/favicon.svg';
  document.head.appendChild(favicon);

  var root = document.documentElement;
  var theme = storage.get('lorca-theme', 'sepia');
  if (['sepia', 'paper', 'night'].indexOf(theme) === -1) theme = 'sepia';
  root.setAttribute('data-theme', theme);

  var fontScale = parseFloat(storage.get('lorca-font-scale', '1'));
  if (!isFinite(fontScale)) fontScale = 1;
  root.style.setProperty('--read-scale', fontScale);

  function $(selector, context) { return (context || document).querySelector(selector); }
  function $all(selector, context) { return Array.prototype.slice.call((context || document).querySelectorAll(selector)); }
  function currentFile() {
    var path = window.location.pathname.split('/').pop();
    return path && path.length ? path : 'index.html';
  }
  function currentChapter() {
    var file = currentFile();
    for (var i = 0; i < CHAPTERS.length; i++) {
      if (CHAPTERS[i].file === file) return CHAPTERS[i];
    }
    return null;
  }
  function clamp(value, min, max) { return Math.min(max, Math.max(min, value)); }

  function applyTheme(next) {
    theme = next;
    root.setAttribute('data-theme', theme);
    storage.set('lorca-theme', theme);
    updateThemeButton();
  }
  function updateThemeButton() {
    var btn = $('#themeBtn');
    if (!btn) return;
    var map = {
      sepia: { glyph: '◐', label: 'Тёплая бумага · переключить тему' },
      paper: { glyph: '○', label: 'Светлая тема · переключить тему' },
      night: { glyph: '●', label: 'Ночная тема · переключить тему' }
    };
    var state = map[theme] || map.sepia;
    btn.textContent = state.glyph;
    btn.setAttribute('aria-label', state.label);
    btn.title = state.label;
  }
  function changeFont(delta) {
    fontScale = clamp(Math.round((fontScale + delta) * 100) / 100, .9, 1.28);
    root.style.setProperty('--read-scale', fontScale);
    storage.set('lorca-font-scale', String(fontScale));
  }

  function markVisited() {
    var chapter = currentChapter();
    if (!chapter) return;
    var visited = storage.getJSON('lorca-visited', []);
    if (visited.indexOf(chapter.file) === -1) {
      visited.push(chapter.file);
      storage.set('lorca-visited', JSON.stringify(visited));
    }
    storage.set('lorca-last', JSON.stringify({ file: chapter.file, n: chapter.n, ru: chapter.ru, at: Date.now() }));
  }

  function buildDrawer() {
    if ($('#tocDrawer')) return;
    var visited = storage.getJSON('lorca-visited', []);
    var last = storage.getJSON('lorca-last', null);
    var chapter = currentChapter();

    var overlay = document.createElement('div');
    overlay.className = 'drawer-overlay';
    overlay.setAttribute('data-drawer-close', '');

    var drawer = document.createElement('aside');
    drawer.className = 'toc-drawer';
    drawer.id = 'tocDrawer';
    drawer.setAttribute('role', 'dialog');
    drawer.setAttribute('aria-modal', 'true');
    drawer.setAttribute('aria-labelledby', 'drawerTitle');
    drawer.setAttribute('aria-hidden', 'true');

    var lastHtml = '';
    if (last && last.file && last.file !== currentFile()) {
      lastHtml = '<a class="drawer-continue" href="' + last.file + '">Продолжить: романс ' + last.n + ' · ' + last.ru + ' →</a>';
    }

    var groups = [];
    CHAPTERS.forEach(function (c) {
      if (groups.indexOf(c.group) === -1) groups.push(c.group);
    });

    var listHtml = groups.map(function (group) {
      var items = CHAPTERS.filter(function (c) { return c.group === group; }).map(function (c) {
        var isVisited = visited.indexOf(c.file) !== -1;
        var isCurrent = chapter && chapter.file === c.file;
        return '<li><a href="' + c.file + '" class="' + (isVisited ? 'is-visited' : '') + '"' +
          (isCurrent ? ' aria-current="page"' : '') + '>' +
          '<span class="n">' + c.n + '</span>' +
          '<span>' + c.ru + '<span class="es">' + c.es + '</span></span>' +
          '<span class="check" aria-hidden="true">✓</span>' +
          '</a></li>';
      }).join('');
      return '<div class="drawer-group">' + group + '</div><ol class="drawer-list">' + items + '</ol>';
    }).join('');

    drawer.innerHTML =
      '<div class="drawer-head"><div><h2 id="drawerTitle">Романсеро</h2><p>18 романсов · четыре цикла</p></div>' +
      '<button class="drawer-close" type="button" data-drawer-close aria-label="Закрыть оглавление">×</button></div>' +
      '<div class="drawer-body">' + lastHtml + listHtml + '</div>';

    document.body.appendChild(overlay);
    document.body.appendChild(drawer);
  }

  function setDrawer(open) {
    var drawer = $('#tocDrawer');
    if (!drawer) return;
    document.body.classList.toggle('drawer-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    if (open) {
      var closeBtn = $('.drawer-close', drawer);
      if (closeBtn) closeBtn.focus();
    } else {
      var tocBtn = $('#tocBtn');
      if (tocBtn) tocBtn.focus();
    }
  }

  function buildChapterDocks() {
    $all('[data-chapter-dock]').forEach(function (dock) {
      if (dock.dataset.built === '1') return;
      var chapter = currentChapter();
      var options = CHAPTERS.map(function (c) {
        return '<option value="' + c.file + '"' + (chapter && chapter.file === c.file ? ' selected' : '') + '>' +
          c.n + '. ' + c.ru + '</option>';
      }).join('');
      dock.innerHTML =
        '<span class="select-label">Перейти к романсу</span>' +
        '<select class="chapter-select" aria-label="Выбор романса">' + options + '</select>' +
        '<a class="btn ghost block" href="index.html">Все карточки и поиск</a>';
      dock.dataset.built = '1';
      var select = $('.chapter-select', dock);
      select.addEventListener('change', function () {
        if (select.value) window.location.href = select.value;
      });
    });
  }

  function initBookmark() {
    var btn = $('#bookmarkBtn');
    var status = $('#bookmarkStatus');
    var chapter = currentChapter();
    if (!btn || !chapter) return;
    var saved = storage.getJSON('lorca-bookmark', null);

    function render() {
      if (saved && saved.file === chapter.file) {
        btn.textContent = '✓ Закладка в этом романсе';
        btn.setAttribute('aria-pressed', 'true');
        if (status) status.textContent = 'Сохранено в этом браузере. Можно закрыть страницу и вернуться позже.';
      } else {
        btn.textContent = 'Сохранить закладку';
        btn.setAttribute('aria-pressed', 'false');
        if (status) {
          status.textContent = saved ?
            'Сейчас отмечен: ' + saved.n + '. ' + saved.ru + '. Кнопка заменит закладку.' :
            'Отметьте место, чтобы быстро вернуться к нему с главной страницы.';
        }
      }
    }
    btn.addEventListener('click', function () {
      saved = storage.getJSON('lorca-bookmark', null);
      if (saved && saved.file === chapter.file) {
        storage.set('lorca-bookmark', '');
        saved = null;
      } else {
        saved = { file: chapter.file, n: chapter.n, ru: chapter.ru, es: chapter.es, at: new Date().toISOString() };
        storage.set('lorca-bookmark', JSON.stringify(saved));
      }
      render();
      updateContinueLinks();
    });
    render();
  }

  function updateContinueLinks() {
    var bookmark = storage.getJSON('lorca-bookmark', null);
    var last = storage.getJSON('lorca-last', null);
    var target = bookmark || last;
    $all('[data-continue-slot]').forEach(function (slot) {
      if (!target || !target.file) {
        slot.innerHTML = '<span>Начните с «Романса о луне» или выберите романс по настроению.</span>';
        return;
      }
      var label = bookmark ? 'Ваша закладка' : 'Вы читали';
      slot.innerHTML = label + ': <a href="' + target.file + '">' + target.n + '. ' + target.ru + ' →</a>';
    });
  }

  function initProgressAndTop() {
    var bar = $('#progressBar');
    var topBtn = $('.back-top');
    if (!topBtn) {
      topBtn = document.createElement('button');
      topBtn.type = 'button';
      topBtn.className = 'back-top';
      topBtn.setAttribute('aria-label', 'Наверх');
      topBtn.textContent = '↑';
      document.body.appendChild(topBtn);
      topBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    var ticking = false;
    function update() {
      var doc = document.documentElement;
      var max = doc.scrollHeight - window.innerHeight;
      var ratio = max > 0 ? clamp(window.scrollY / max, 0, 1) : 0;
      if (bar) bar.style.width = (ratio * 100).toFixed(2) + '%';
      topBtn.classList.toggle('show', window.scrollY > 720);
      ticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    }, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    update();
  }

  function initCatalogSearch() {
    var input = $('#chapterSearch');
    var cards = $all('.chapter-card');
    var empty = $('#emptyResults');
    var activeFilter = 'all';

    function apply() {
      var q = (input && input.value ? input.value : '').trim().toLowerCase();
      var visible = 0;
      cards.forEach(function (card) {
        var text = (card.getAttribute('data-search') || card.textContent || '').toLowerCase();
        var group = card.getAttribute('data-group') || '';
        var passQ = !q || text.indexOf(q) !== -1;
        var passF = activeFilter === 'all' || group === activeFilter;
        var show = passQ && passF;
        card.style.display = show ? '' : 'none';
        if (show) visible++;
      });
      if (empty) empty.classList.toggle('show', visible === 0);
    }

    if (input) input.addEventListener('input', apply);
    $all('[data-filter]').forEach(function (chip) {
      chip.addEventListener('click', function () {
        activeFilter = chip.getAttribute('data-filter');
        $all('[data-filter]').forEach(function (c) { c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'); });
        apply();
      });
    });
  }

  function initKeyboard() {
    document.addEventListener('keydown', function (e) {
      var tag = (e.target && e.target.tagName || '').toLowerCase();
      var typing = tag === 'input' || tag === 'textarea' || tag === 'select' || (e.target && e.target.isContentEditable);
      if (e.key === 'Escape') setDrawer(false);
      if (typing) return;
      if (e.key === 'ArrowRight' && e.altKey) {
        var next = $('.pager-link.next');
        if (next) window.location.href = next.getAttribute('href');
      }
      if (e.key === 'ArrowLeft' && e.altKey) {
        var prev = $('.pager-link.prev');
        if (prev) window.location.href = prev.getAttribute('href');
      }
    });
  }

  function init() {
    updateThemeButton();
    buildDrawer();
    buildChapterDocks();
    initBookmark();
    updateContinueLinks();
    initProgressAndTop();
    initCatalogSearch();
    initKeyboard();
    markVisited();

    var tocBtn = $('#tocBtn');
    if (tocBtn) tocBtn.addEventListener('click', function () { setDrawer(true); });
    document.addEventListener('click', function (e) {
      if (e.target && e.target.closest && e.target.closest('[data-drawer-close]')) setDrawer(false);
    });
    var themeBtn = $('#themeBtn');
    if (themeBtn) themeBtn.addEventListener('click', function () {
      var order = ['sepia', 'paper', 'night'];
      applyTheme(order[(order.indexOf(theme) + 1) % order.length]);
    });
    var plus = $('#fontPlus');
    var minus = $('#fontMinus');
    if (plus) plus.addEventListener('click', function () { changeFont(.06); });
    if (minus) minus.addEventListener('click', function () { changeFont(-.06); });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
