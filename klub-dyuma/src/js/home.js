/* Клуб Дюма — главная страница: продолжить чтение, отметки в оглавлении */
(function (w) {
  'use strict';
  var KD = w.KD;

  function plural(n, one, few, many) {
    var m = Math.abs(n) % 100, n1 = m % 10;
    if (m > 10 && m < 20) return many;
    if (n1 > 1 && n1 < 5) return few;
    if (n1 === 1) return one;
    return many;
  }

  KD.home = {
    init: function () {
      if (document.body.getAttribute('data-page') !== 'home') return;
      var cta = KD.$('[data-cta-start]');
      if (cta) {
        var prog = KD.progress.all(), pages = KD.book.pages, i;
        var last = KD.store.get('last', null), lp = last && KD.book.page(last);
        var target = lp && prog[lp.id] && !prog[lp.id].read ? lp : null;
        for (i = 0; i < pages.length && !target; i++) {
          if (!prog[pages[i].id] || !prog[pages[i].id].read) target = pages[i];
        }
        var any = false;
        for (i = 0; i < pages.length; i++) if (prog[pages[i].id]) any = true;
        var label = KD.$('[data-cta-label]', cta), sub = KD.$('[data-cta-sub]', cta);
        if (target) {
          cta.href = target.href;
          if (label) label.textContent = any ? 'Продолжить чтение' : 'Начать чтение';
          if (sub) sub.textContent = (target.num === 'Пролог' || target.num === 'Послесловие' ? '' : 'Глава ' + target.num + ' · ') + target.title;
        } else {
          cta.href = pages[0].href;
          if (label) label.textContent = 'Читать заново';
          if (sub) sub.textContent = 'Пролог · ' + pages.length + ' страниц';
        }
      }
      this.refresh();
    },

    refresh: function () {
      if (document.body.getAttribute('data-page') !== 'home') return;
      var prog = KD.progress.all(), total = KD.book.pages.length, opened = 0, read = 0;
      KD.$$('[data-toc-item]').forEach(function (li) {
        var id = li.getAttribute('data-toc-item'), st = prog[id];
        var stateEl = KD.$('[data-toc-state]', li);
        li.classList.toggle('is-read', !!(st && st.read));
        li.classList.toggle('is-started', !!(st && !st.read));
        if (st) { opened++; if (st.read) read++; }
        if (!stateEl) return;
        if (st && st.read) stateEl.textContent = '✓ прочитано';
        else if (st) stateEl.innerHTML = '<span class="bar"><i style="width:' + Math.round(st.pct * 100) + '%"></i></span>прочитано ' + Math.round(st.pct * 100) + '%';
        else stateEl.textContent = '';
      });
      var bar = KD.$('[data-readbar]');
      if (!bar) return;
      var label;
      if (read) label = 'Прочитано ' + read + ' из ' + total;
      else if (opened) label = 'Начато ' + opened + ' из ' + total;
      else label = total + ' ' + plural(total, 'страница', 'страницы', 'страниц') + ' чтения';
      bar.innerHTML = '<div class="bar"><i style="width:' + Math.round(opened / total * 100) + '%"></i></div><span>' + label + '</span>';
    }
  };
})(window);
