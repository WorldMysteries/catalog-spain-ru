/* Читалка «Туман»: навигация, размер шрифта, темы, прогресс и запоминание места чтения */
(function () {
  var CHAPTERS = [
    { file: 'index.html', title: 'Содержание' },
    { file: 'prologo.html', title: 'Пролог' },
    { file: 'glava-1.html', title: 'I. Аугусто Перес' },
    { file: 'glava-2.html', title: 'II. Эухения' },
    { file: 'glava-3.html', title: 'III. Виктор Готи' },
    { file: 'glava-4.html', title: 'IV. Доминго Ортис' },
    { file: 'glava-5.html', title: 'V. Предложение' },
    { file: 'glava-6.html', title: 'VI. Саламанка' },
    { file: 'glava-7.html', title: 'VII. Последние дни' },
    { file: 'epilogo.html', title: 'Послесловие' }
  ];

  var THEMES = ['light', 'sepia', 'dark'];
  var FS_MIN = 15, FS_MAX = 26, FS_DEFAULT = 19;

  function currentFile() {
    var name = (location.pathname.split('/').pop() || '').split('?')[0];
    if (!name || name.indexOf('.html') === -1) name = 'index.html';
    return name;
  }

  function currentIndex() {
    var file = currentFile();
    for (var i = 0; i < CHAPTERS.length; i++) {
      if (CHAPTERS[i].file === file) return i;
    }
    return 0;
  }

  function safeGet(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }
  function safeSet(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* ignore */ }
  }

  /* ---- Тема и размер шрифта ---- */
  function applyTheme(theme) {
    if (THEMES.indexOf(theme) === -1) theme = 'light';
    document.documentElement.setAttribute('data-theme', theme);
    safeSet('fog-theme', theme);
  }

  function applyFontSize(size) {
    size = Math.max(FS_MIN, Math.min(FS_MAX, size));
    document.documentElement.style.setProperty('--fs', size + 'px');
    safeSet('fog-fs', String(size));
    return size;
  }

  function getFontSize() {
    var v = parseInt(safeGet('fog-fs'), 10);
    return isNaN(v) ? FS_DEFAULT : v;
  }

  function bindTools() {
    var fs = getFontSize();
    applyFontSize(fs);

    document.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('[data-action]') : null;
      if (!btn) return;
      var action = btn.getAttribute('data-action');
      if (action === 'bigger') applyFontSize(getFontSize() + 1);
      if (action === 'smaller') applyFontSize(getFontSize() - 1);
      if (action === 'theme') {
        var cur = document.documentElement.getAttribute('data-theme') || 'light';
        var next = THEMES[(THEMES.indexOf(cur) + 1) % THEMES.length];
        applyTheme(next);
      }
    });
  }

  /* ---- Верхняя панель: выбор главы ---- */
  function buildSelect() {
    var select = document.getElementById('chapter-select');
    if (!select) return;
    var idx = currentIndex();
    CHAPTERS.forEach(function (ch, i) {
      var opt = document.createElement('option');
      opt.value = ch.file;
      opt.textContent = ch.title;
      if (i === idx) opt.selected = true;
      select.appendChild(opt);
    });
    select.addEventListener('change', function () {
      location.href = select.value;
    });
  }

  /* ---- Пагинация внизу страницы ---- */
  function buildPager() {
    var pager = document.getElementById('pager');
    if (!pager) return;
    var idx = currentIndex();
    var prev = CHAPTERS[idx - 1];
    var next = CHAPTERS[idx + 1];
    var html = '';
    if (prev) {
      html += '<a class="prev" href="' + prev.file + '"><span class="label">← Назад</span>' + prev.title + '</a>';
    } else {
      html += '<span class="spacer"></span>';
    }
    if (next) {
      html += '<a class="next" href="' + next.file + '"><span class="label">Далее →</span>' + next.title + '</a>';
    }
    pager.innerHTML = html;
  }

  /* ---- Прогресс чтения ---- */
  function bindProgress() {
    var bar = document.getElementById('progress-bar');
    if (!bar) return;
    var ticking = false;
    function update() {
      var doc = document.documentElement;
      var max = doc.scrollHeight - window.innerHeight;
      var pct = max > 0 ? (window.scrollY / max) * 100 : 0;
      bar.style.width = Math.min(100, Math.max(0, pct)) + '%';
      ticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }, { passive: true });
    update();
  }

  /* ---- Запоминаем, где остановились ---- */
  function saveProgress() {
    var idx = currentIndex();
    if (idx === 0) return;
    safeSet('fog-last', currentFile());
    var read = {};
    try { read = JSON.parse(safeGet('fog-read') || '{}'); } catch (e) { read = {}; }
    read[currentFile()] = true;
    safeSet('fog-read', JSON.stringify(read));
  }

  /* ---- Главная: продолжить чтение и отметки ---- */
  function buildIndex() {
    var cont = document.getElementById('continue');
    var last = safeGet('fog-last');
    if (cont && last) {
      var found = CHAPTERS.filter(function (c) { return c.file === last; })[0];
      if (found) {
        cont.href = found.file;
        cont.textContent = 'Продолжить: ' + found.title;
        cont.hidden = false;
      }
    }
    var read = {};
    try { read = JSON.parse(safeGet('fog-read') || '{}'); } catch (e) { read = {}; }
    document.querySelectorAll('[data-chapter]').forEach(function (a) {
      if (read[a.getAttribute('data-chapter')]) {
        var mark = document.createElement('span');
        mark.className = 'read-mark';
        mark.textContent = '✓';
        mark.title = 'Прочитано';
        a.querySelector('.name').appendChild(mark);
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    bindTools();
    buildSelect();
    buildPager();
    bindProgress();
    buildIndex();
    saveProgress();
  });
})();
