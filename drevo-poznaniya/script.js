(function () {
  'use strict';

  var root = document.documentElement;
  var KEY_THEME = 'tree-theme';
  var KEY_FONT = 'tree-font';
  var KEY_LAST = 'tree-last';
  var KEY_MARKS = 'tree-bookmarks';
  var KEY_VISITED = 'tree-visited';

  function read(key, fallback) {
    try {
      var value = JSON.parse(localStorage.getItem(key));
      return value === null || value === undefined ? fallback : value;
    } catch (e) {
      return fallback;
    }
  }

  function write(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) { /* storage may be unavailable */ }
  }

  function currentFile() {
    var name = location.pathname.split('/').pop();
    return name || 'index.html';
  }

  /* ---------- Theme & font size ---------- */
  function applyTheme(name) {
    root.setAttribute('data-theme', name);
    write(KEY_THEME, name);
  }

  function applyFont(px) {
    px = Math.min(24, Math.max(15, px));
    root.style.setProperty('--fs', px + 'px');
    write(KEY_FONT, px);
    return px;
  }

  var font = applyFont(read(KEY_FONT, 18));
  applyTheme(read(KEY_THEME, 'light'));

  document.addEventListener('click', function (e) {
    var fontBtn = e.target.closest('[data-font]');
    if (fontBtn) {
      font = applyFont(font + Number(fontBtn.getAttribute('data-font')));
      return;
    }
    var themeBtn = e.target.closest('[data-theme-set]');
    if (themeBtn) {
      applyTheme(themeBtn.getAttribute('data-theme-set'));
    }
  });

  /* ---------- Reading progress ---------- */
  var bar = document.getElementById('progress');

  function updateProgress() {
    if (!bar) return;
    var max = root.scrollHeight - root.clientHeight;
    var pct = max > 0 ? (root.scrollTop / max) * 100 : 0;
    bar.style.width = Math.min(100, pct) + '%';
  }

  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  /* ---------- Remember reading position & visited parts ---------- */
  var body = document.body;
  var pageId = body.getAttribute('data-page');

  if (pageId) {
    write(KEY_LAST, { href: currentFile(), title: body.getAttribute('data-title') || 'Чтение' });

    var visited = read(KEY_VISITED, []);
    if (visited.indexOf(pageId) === -1) {
      visited.push(pageId);
      write(KEY_VISITED, visited);
    }
  }

  /* ---------- Bookmarks (part pages) ---------- */
  var bookmarkBtn = document.getElementById('bookmark');

  if (bookmarkBtn) {
    var id = bookmarkBtn.getAttribute('data-id');

    var paintBookmark = function () {
      var list = read(KEY_MARKS, []);
      var on = list.some(function (item) { return item.id === id; });
      bookmarkBtn.textContent = on ? '★ В закладках' : '☆ В закладки';
      bookmarkBtn.classList.toggle('is-on', on);
    };

    bookmarkBtn.addEventListener('click', function () {
      var list = read(KEY_MARKS, []);
      var exists = list.some(function (item) { return item.id === id; });
      if (exists) {
        list = list.filter(function (item) { return item.id !== id; });
      } else {
        list.push({
          id: id,
          href: bookmarkBtn.getAttribute('data-href'),
          title: bookmarkBtn.getAttribute('data-title')
        });
      }
      write(KEY_MARKS, list);
      paintBookmark();
    });

    paintBookmark();
  }

  /* ---------- Index page: continue reading, bookmarks, read marks ---------- */
  var continueBox = document.getElementById('continue');
  var marksBox = document.getElementById('bookmarks');

  if (continueBox) {
    var last = read(KEY_LAST, null);
    continueBox.textContent = '';
    if (last && last.href) {
      var link = document.createElement('a');
      link.className = 'btn primary';
      link.href = last.href;
      link.textContent = 'Продолжить: ' + last.title;
      continueBox.appendChild(link);
    } else {
      var hint = document.createElement('p');
      hint.className = 'muted';
      hint.textContent = 'Чтение ещё не начато. Откройте первую часть романа.';
      continueBox.appendChild(hint);
    }
  }

  if (marksBox) {
    var marks = read(KEY_MARKS, []);
    marksBox.textContent = '';
    if (!marks.length) {
      var empty = document.createElement('p');
      empty.className = 'muted';
      empty.textContent = 'Закладок пока нет. Нажмите «В закладки» на странице части.';
      marksBox.appendChild(empty);
    } else {
      var ul = document.createElement('ul');
      ul.className = 'list-plain';
      marks.forEach(function (item) {
        var li = document.createElement('li');
        var a = document.createElement('a');
        a.href = item.href;
        a.textContent = item.title;
        li.appendChild(a);
        ul.appendChild(li);
      });
      marksBox.appendChild(ul);
    }
  }

  var visitedNow = read(KEY_VISITED, []);
  document.querySelectorAll('[data-card-id]').forEach(function (card) {
    if (visitedNow.indexOf(card.getAttribute('data-card-id')) !== -1) {
      card.classList.add('is-read');
    }
  });
})();
