(function () {
  'use strict';

  // Порядок страниц книги (оглавление и навигация «далее / назад»)
  var PAGES = [
    { file: 'index.html', title: 'Титул и введение', group: 'Начало' },
    { file: 'about.html', title: 'О пьесе', group: 'Начало' },
    { file: 'act-1.html', title: 'Первый акт. Тудела', group: 'Действие' },
    { file: 'act-2.html', title: 'Второй акт. Сад и ночь', group: 'Действие' },
    { file: 'act-3.html', title: 'Третий акт. Развязка', group: 'Действие' },
    { file: 'characters.html', title: 'Действующие лица и места', group: 'Справка' },
    { file: 'dances.html', title: 'Танцы в пьесе', group: 'Справка' },
    { file: 'afterword.html', title: 'Послесловие', group: 'Финал' }
  ];

  var KEYS = {
    settings: 'lope.settings',
    marks: 'lope.bookmarks',
    pos: 'lope.positions',
    read: 'lope.read',
    last: 'lope.last'
  };

  function load(key, fallback) {
    try {
      var v = localStorage.getItem(key);
      return v === null ? fallback : JSON.parse(v);
    } catch (e) {
      return fallback;
    }
  }

  function save(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) { /* хранилище недоступно — просто читаем без сохранения */ }
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function fromHTML(html) {
    var t = document.createElement('template');
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  }

  var fileName = location.pathname.split('/').pop() || 'index.html';
  var idx = Math.max(0, PAGES.findIndex(function (p) { return p.file === fileName; }));
  var cur = PAGES[idx];
  var prevPage = idx > 0 ? PAGES[idx - 1] : null;
  var nextPage = idx < PAGES.length - 1 ? PAGES[idx + 1] : null;

  var settings = Object.assign({ theme: 'light', size: 19, font: 'serif' }, load(KEYS.settings, {}));

  /* ---------- Настройки: тема, размер, шрифт ---------- */
  function applySettings() {
    var root = document.documentElement;
    root.dataset.theme = settings.theme;
    root.dataset.font = settings.font;
    root.style.setProperty('--fs', settings.size + 'px');
    document.querySelectorAll('[data-set-theme]').forEach(function (b) {
      b.classList.toggle('active', b.dataset.setTheme === settings.theme);
    });
    document.querySelectorAll('[data-set-font]').forEach(function (b) {
      b.classList.toggle('active', b.dataset.setFont === settings.font);
    });
    var v = document.getElementById('size-val');
    if (v) v.textContent = settings.size + 'px';
  }

  function persistSettings() {
    save(KEYS.settings, settings);
    applySettings();
  }

  /* ---------- Построение интерфейса читалки ---------- */
  function buildChrome() {
    var progress = fromHTML('<div class="progress" id="progress"></div>');

    var topbar = fromHTML(
      '<header class="topbar">' +
        '<button class="btn" id="btn-toc" aria-label="Оглавление">☰ <span class="hide-sm">Оглавление</span></button>' +
        '<div class="title">' + esc(cur.title) + '</div>' +
        '<div class="actions">' +
          '<button class="btn icon" id="btn-mark" title="Добавить закладку" aria-label="Добавить закладку">🔖</button>' +
          '<button class="btn icon" id="btn-set" aria-label="Настройки чтения" aria-expanded="false">Aa</button>' +
          '<div class="settings" id="settings">' +
            '<div class="set-row"><span>Тема</span><div class="seg">' +
              '<button class="btn" data-set-theme="light">Светлая</button>' +
              '<button class="btn" data-set-theme="sepia">Сепия</button>' +
              '<button class="btn" data-set-theme="dark">Тёмная</button>' +
            '</div></div>' +
            '<div class="set-row"><span>Размер текста</span><div class="size-ctl">' +
              '<button class="btn icon" id="size-down" aria-label="Уменьшить текст">A−</button>' +
              '<b id="size-val"></b>' +
              '<button class="btn icon" id="size-up" aria-label="Увеличить текст">A+</button>' +
            '</div></div>' +
            '<div class="set-row"><span>Шрифт</span><div class="seg">' +
              '<button class="btn" data-set-font="serif">С засечками</button>' +
              '<button class="btn" data-set-font="sans">Без засечек</button>' +
            '</div></div>' +
          '</div>' +
        '</div>' +
      '</header>'
    );

    var overlay = fromHTML('<div class="overlay" id="overlay"></div>');

    var drawer = fromHTML(
      '<aside class="drawer" id="drawer" aria-label="Оглавление книги">' +
        '<div class="drawer-head"><strong>Содержание</strong>' +
          '<button class="btn icon" id="close-toc" aria-label="Закрыть">✕</button></div>' +
        '<div class="drawer-body">' +
          '<div class="stat" id="stat"></div>' +
          '<div id="toc"></div>' +
          '<h3>Закладки</h3>' +
          '<div id="marks"></div>' +
        '</div>' +
      '</aside>'
    );

    var toTop = fromHTML('<button class="to-top" id="to-top" aria-label="Наверх">↑</button>');
    var toast = fromHTML('<div class="toast" id="toast" role="status"></div>');

    document.body.prepend(progress, topbar, overlay, drawer, toTop, toast);
  }

  /* ---------- Оглавление, отметки о прочтении, закладки ---------- */
  function renderTOC() {
    var read = load(KEYS.read, []);
    var html = '';
    var group = '';
    PAGES.forEach(function (p) {
      if (p.group !== group) {
        group = p.group;
        html += '<div class="grp">' + esc(group) + '</div>';
      }
      var active = p.file === cur.file ? ' active' : '';
      var done = read.indexOf(p.file) !== -1 ? '<span class="done">✓</span>' : '';
      html += '<a class="toc-link' + active + '" href="' + p.file + '"><span>' + esc(p.title) + '</span>' + done + '</a>';
    });
    document.getElementById('toc').innerHTML = html;

    var count = read.filter(function (f) {
      return PAGES.some(function (p) { return p.file === f; });
    }).length;
    document.getElementById('stat').textContent = 'Прочитано страниц: ' + count + ' из ' + PAGES.length;
  }

  function renderMarks() {
    var marks = load(KEYS.marks, []);
    var box = document.getElementById('marks');
    box.innerHTML = '';
    if (!marks.length) {
      box.innerHTML = '<div class="empty">Нажмите 🔖 вверху страницы, чтобы сохранить место в тексте.</div>';
      return;
    }
    marks.forEach(function (m, i) {
      var row = document.createElement('div');
      row.className = 'mark-item';

      var a = document.createElement('a');
      a.href = m.file + '#pos=' + m.ratio;
      var title = document.createElement('span');
      title.textContent = m.label;
      var small = document.createElement('small');
      small.textContent = m.date + ' · ' + Math.round(m.ratio * 100) + '%';
      a.appendChild(title);
      a.appendChild(small);

      var del = document.createElement('button');
      del.textContent = '✕';
      del.title = 'Удалить закладку';
      del.setAttribute('aria-label', 'Удалить закладку');
      del.addEventListener('click', function () {
        var list = load(KEYS.marks, []);
        list.splice(i, 1);
        save(KEYS.marks, list);
        renderMarks();
      });

      row.appendChild(a);
      row.appendChild(del);
      box.appendChild(row);
    });
  }

  function markRead() {
    var read = load(KEYS.read, []);
    if (read.indexOf(cur.file) === -1) {
      read.push(cur.file);
      save(KEYS.read, read);
      renderTOC();
    }
  }

  function addBookmark() {
    var section = currentSection();
    var label = cur.title + (section ? ' — ' + section : '');
    var list = load(KEYS.marks, []);
    list.unshift({
      file: cur.file,
      label: label,
      ratio: +ratio().toFixed(4),
      date: new Date().toLocaleDateString('ru-RU')
    });
    save(KEYS.marks, list.slice(0, 50));
    renderMarks();
    showToast('Закладка сохранена');
  }

  /* ---------- Прогресс и позиция чтения ---------- */
  function ratio() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    return max > 0 ? Math.min(1, window.scrollY / max) : 1;
  }

  function scrollToRatio(r) {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo(0, Math.max(0, max * r));
  }

  function restorePosition() {
    var m = location.hash.match(/pos=([\d.]+)/);
    if (m) {
      scrollToRatio(parseFloat(m[1]));
      return;
    }
    var pos = load(KEYS.pos, {});
    if (pos[cur.file] > 0.02) scrollToRatio(pos[cur.file]);
  }

  var lastSave = 0;
  var ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var r = ratio();
      document.getElementById('progress').style.width = (r * 100).toFixed(2) + '%';
      document.getElementById('to-top').classList.toggle('show', window.scrollY > 600);

      var now = Date.now();
      if (now - lastSave > 800) {
        lastSave = now;
        var pos = load(KEYS.pos, {});
        pos[cur.file] = +r.toFixed(4);
        save(KEYS.pos, pos);
        save(KEYS.last, { file: cur.file, title: cur.title, ratio: +r.toFixed(4) });
      }
      if (r >= 0.9) markRead();
    });
  }

  function currentSection() {
    var name = '';
    document.querySelectorAll('.reader h2').forEach(function (h) {
      if (h.getBoundingClientRect().top < 140) name = h.textContent.trim();
    });
    return name;
  }

  /* ---------- Элементы страницы ---------- */
  function readingTime() {
    var art = document.querySelector('.reader article');
    var h1 = art && art.querySelector('h1');
    if (!h1) return;
    var words = (art.textContent.match(/[\p{L}\p{N}]+/gu) || []).length;
    var min = Math.max(1, Math.round(words / 200));
    var meta = document.createElement('div');
    meta.className = 'meta';
    meta.textContent = '≈ ' + min + ' мин чтения';
    h1.insertAdjacentElement('afterend', meta);
  }

  function pageNav() {
    var nav = document.createElement('nav');
    nav.className = 'pagenav';
    nav.setAttribute('aria-label', 'Навигация по страницам');
    var html = prevPage
      ? '<a class="prev" href="' + prevPage.file + '"><small>← Назад</small>' + esc(prevPage.title) + '</a>'
      : '<span></span>';
    if (nextPage) {
      html += '<a class="next" href="' + nextPage.file + '"><small>Далее →</small>' + esc(nextPage.title) + '</a>';
    }
    nav.innerHTML = html;
    document.querySelector('.reader').appendChild(nav);
  }

  function resumeBanner() {
    if (cur.file !== 'index.html') return;
    var last = load(KEYS.last, null);
    if (!last || !last.ratio || last.ratio < 0.02 || last.file === cur.file) return;
    var box = document.createElement('div');
    box.className = 'resume';
    var text = document.createElement('span');
    text.textContent = 'Вы остановились на: ' + last.title;
    var link = document.createElement('a');
    link.className = 'btn primary';
    link.href = last.file + '#pos=' + last.ratio;
    link.textContent = 'Продолжить';
    box.appendChild(text);
    box.appendChild(link);
    document.querySelector('.reader').prepend(box);
  }

  var toastTimer = null;
  function showToast(text) {
    var el = document.getElementById('toast');
    el.textContent = text;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 1800);
  }

  /* ---------- Запуск ---------- */
  buildChrome();
  applySettings();
  renderTOC();
  renderMarks();
  readingTime();
  pageNav();
  resumeBanner();

  var drawer = document.getElementById('drawer');
  var overlay = document.getElementById('overlay');
  var settingsPanel = document.getElementById('settings');
  var btnSet = document.getElementById('btn-set');

  function openDrawer(open) {
    drawer.classList.toggle('open', open);
    overlay.classList.toggle('show', open);
  }

  function closeAll() {
    openDrawer(false);
    settingsPanel.classList.remove('open');
    btnSet.setAttribute('aria-expanded', 'false');
  }

  document.getElementById('btn-toc').addEventListener('click', function () { openDrawer(true); });
  document.getElementById('close-toc').addEventListener('click', closeAll);
  overlay.addEventListener('click', closeAll);

  btnSet.addEventListener('click', function (e) {
    e.stopPropagation();
    var open = !settingsPanel.classList.contains('open');
    settingsPanel.classList.toggle('open', open);
    btnSet.setAttribute('aria-expanded', String(open));
  });

  document.addEventListener('click', function (e) {
    if (!settingsPanel.contains(e.target) && e.target !== btnSet) {
      settingsPanel.classList.remove('open');
      btnSet.setAttribute('aria-expanded', 'false');
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeAll();
  });

  document.querySelectorAll('[data-set-theme]').forEach(function (b) {
    b.addEventListener('click', function () {
      settings.theme = b.dataset.setTheme;
      persistSettings();
    });
  });

  document.querySelectorAll('[data-set-font]').forEach(function (b) {
    b.addEventListener('click', function () {
      settings.font = b.dataset.setFont;
      persistSettings();
    });
  });

  document.getElementById('size-up').addEventListener('click', function () {
    settings.size = Math.min(26, settings.size + 1);
    persistSettings();
  });

  document.getElementById('size-down').addEventListener('click', function () {
    settings.size = Math.max(16, settings.size - 1);
    persistSettings();
  });

  document.getElementById('btn-mark').addEventListener('click', addBookmark);

  document.getElementById('to-top').addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  window.addEventListener('hashchange', restorePosition);
  window.addEventListener('load', restorePosition);

  restorePosition();
  onScroll();
})();
