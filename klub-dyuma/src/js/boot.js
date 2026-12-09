/* Клуб Дюма — запуск */
(function (w) {
  'use strict';
  var KD = w.KD, doc = document;

  KD.boot = {
    run: function () {
      KD.ui.closeAll(true);
      KD.prefs.apply();
      KD.ui.init();
      var page = doc.body.getAttribute('data-page');
      if (page === 'reader') KD.reader.init();
      else if (page === 'home') KD.home.init();
      else if (page === 'bookmarks') KD.bookmarksPage.init();
      KD.ui.refresh();
    }
  };

  doc.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target : null;
    if (!t) return;
    var del = t.closest('[data-bm-del]');
    if (del) {
      KD.bookmarks.remove(del.getAttribute('data-bm-del'));
      KD.bookmarksPage.render();
      return;
    }
    if (t.closest('[data-progress-reset]')) {
      if (w.confirm('Очистить весь прогресс чтения и все закладки?')) {
        KD.progress.reset();
        KD.bookmarks.clear();
        KD.bookmarksPage.render();
      }
    }
  });

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', function () { KD.boot.run(); });
  else KD.boot.run();
})(window);
