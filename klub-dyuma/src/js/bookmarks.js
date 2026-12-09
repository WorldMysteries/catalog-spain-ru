/* Клуб Дюма — страница «Закладки»: список закладок и общий прогресс */
(function (w) {
  'use strict';
  var KD = w.KD;

  function fmtDate(ts) {
    try {
      return new Date(ts).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });
    } catch (e) {
      return new Date(ts).toDateString();
    }
  }

  KD.bookmarksPage = {
    init: function () {
      if (document.body.getAttribute('data-page') !== 'bookmarks') return;
      this.render();
    },

    render: function () {
      var box = KD.$('[data-bookmarks]');
      if (!box) return;
      var list = KD.bookmarks.all();
      if (!list.length) {
        box.innerHTML = '<div class="empty"><p><b>Закладок пока нет.</b></p>' +
          '<p>Откройте любую главу и нажмите значок закладки в верхней панели — она сохранится вместе с местом, где вы остановились.</p></div>';
      } else {
        box.innerHTML = '<ul class="bm-list">' + list.map(function (b) {
          var p = KD.book.page(b.id);
          if (!p) return '';
          var name = (p.num === 'Пролог' || p.num === 'Послесловие' ? '' : 'Глава ' + p.num + '. ') + p.title;
          return '<li class="bm"><a href="' + p.href + '">' + KD.esc(name) + '</a>' +
            '<span class="bm__meta">' + Math.round(b.pct * 100) + '% страницы · ' + KD.esc(fmtDate(b.ts)) + '</span>' +
            '<button class="bm__del" type="button" data-bm-del="' + b.id + '">Удалить</button></li>';
        }).join('') + '</ul>';
      }

      var prog = KD.progress.all(), pages = KD.book.pages, read = 0, opened = 0;
      pages.forEach(function (p) {
        var st = prog[p.id];
        if (st) { opened++; if (st.read) read++; }
      });
      var stats = KD.$('[data-stats]');
      if (stats) {
        stats.innerHTML = '<div><b>' + read + '</b><span>прочитано страниц</span></div>' +
          '<div><b>' + opened + '</b><span>открыто</span></div>' +
          '<div><b>' + list.length + '</b><span>закладок</span></div>' +
          '<div><b>' + pages.length + '</b><span>всего страниц</span></div>';
      }
      var reset = KD.$('[data-progress-reset]');
      if (reset) reset.hidden = !(opened || list.length);
    }
  };
})(window);
