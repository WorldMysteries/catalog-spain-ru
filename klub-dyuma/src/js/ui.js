/* Клуб Дюма — панели: оглавление и настройки оформления */
(function (w) {
  'use strict';
  var KD = w.KD, doc = document;
  var ui = KD.ui = {};
  var bound = false, lastFocus = null;

  var SETTINGS = [
    { key: 'theme', label: 'Тема', options: [['paper', 'Бумага'], ['sepia', 'Сепия'], ['night', 'Ночь']] },
    { key: 'font', label: 'Шрифт', options: [['serif', 'Антиква'], ['georgia', 'Georgia'], ['sans', 'Гротеск']] },
    { key: 'size', label: 'Размер шрифта', cls: 'seg--size', options: [['xs', 'А', 'Очень мелкий'], ['s', 'А', 'Мелкий'], ['m', 'А', 'Обычный'], ['l', 'А', 'Крупный'], ['xl', 'А', 'Очень крупный']] },
    { key: 'leading', label: 'Межстрочный интервал', options: [['tight', 'Плотный'], ['normal', 'Обычный'], ['loose', 'Свободный']] },
    { key: 'width', label: 'Ширина колонки', options: [['narrow', 'Узкая'], ['normal', 'Обычная'], ['wide', 'Широкая']] },
    { key: 'align', label: 'Выравнивание', options: [['left', 'Влево'], ['justify', 'По ширине']] }
  ];

  function renderSettings() {
    var box = KD.$('[data-settings]');
    if (!box) return;
    var p = KD.prefs.get();
    var html = SETTINGS.map(function (g) {
      return '<div class="opt"><span class="opt__label">' + g.label + '</span><div class="seg ' + (g.cls || '') + '" role="group" aria-label="' + g.label + '">' +
        g.options.map(function (o) {
          var extra = o[2] ? ' aria-label="' + o[2] + '" title="' + o[2] + '"' : '';
          return '<button type="button" data-pref="' + g.key + '" data-val="' + o[0] + '" aria-pressed="' + (p[g.key] === o[0] ? 'true' : 'false') + '"' + extra + '>' + o[1] + '</button>';
        }).join('') + '</div></div>';
    }).join('');
    html += '<button class="btn btn--ghost btn--small" type="button" data-pref-reset>Сбросить настройки</button>' +
      '<p class="panel__hint">Оформление сохраняется в браузере и применяется на всех страницах издания.</p>';
    box.innerHTML = html;
  }

  function renderToc() {
    var box = KD.$('[data-toc]');
    if (!box) return;
    var prog = KD.progress.all(), cur = doc.body.getAttribute('data-id');
    var pages = KD.book.pages, read = 0, started = 0;
    var items = pages.map(function (p) {
      var st = prog[p.id], isRead = !!(st && st.read), pct = st ? Math.round(st.pct * 100) : 0;
      if (isRead) read++; else if (st) started++;
      var cls = (isRead ? 'is-read ' : '') + (st && !isRead ? 'is-started ' : '') + (p.id === cur ? 'is-current' : '');
      var state = isRead ? 'прочитано' : (st ? pct + '%' : '');
      return '<li class="' + cls + '"><a href="' + p.href + '"' + (p.id === cur ? ' aria-current="page"' : '') + '>' +
        '<span class="toc__num">' + KD.esc(p.num) + '</span><span class="toc__title">' + KD.esc(p.title) + '</span><span class="toc__state">' + state + '</span></a></li>';
    }).join('');
    var total = pages.length, done = read + started;
    var label = read ? 'Прочитано ' + read + ' из ' + total : (started ? 'Начато ' + done + ' из ' + total : total + ' страниц чтения');
    var sections = KD.book.sections.map(function (s) {
      return '<a href="' + s.href + '">' + s.title + '</a>';
    }).join('');
    box.innerHTML = '<div class="readbar"><div class="bar"><i style="width:' + Math.round(done / total * 100) + '%"></i></div><span>' + label + '</span></div>' +
      '<ol class="toc">' + items + '</ol><nav class="drawer__sections" aria-label="Разделы">' + sections + '</nav>';
  }

  function panel(which) { return KD.$(which === 'toc' ? '#toc-drawer' : '#settings-panel'); }

  function open(which) {
    var el = panel(which);
    if (!el) return;
    closeAll(true);
    el.hidden = false;
    var scrim = KD.$('.scrim');
    if (scrim) scrim.hidden = false;
    var btn = KD.$('[data-action="' + which + '"]');
    if (btn) btn.setAttribute('aria-expanded', 'true');
    lastFocus = doc.activeElement;
    doc.documentElement.classList.add('is-locked');
    var closeBtn = KD.$('[data-close]', el);
    if (closeBtn) closeBtn.focus();
  }

  function closeAll(silent) {
    ['toc', 'settings'].forEach(function (which) {
      var el = panel(which);
      if (el) el.hidden = true;
      var btn = KD.$('[data-action="' + which + '"]');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    });
    var scrim = KD.$('.scrim');
    if (scrim) scrim.hidden = true;
    doc.documentElement.classList.remove('is-locked');
    if (!silent && lastFocus && lastFocus.focus) { try { lastFocus.focus(); } catch (e) {} }
    lastFocus = null;
  }

  function toggle(which) {
    var btn = KD.$('[data-action="' + which + '"]');
    if (btn && btn.getAttribute('aria-expanded') === 'true') closeAll(); else open(which);
  }

  function onClick(e) {
    var t = e.target && e.target.closest ? e.target : null;
    if (!t) return;
    var act = t.closest('[data-action]');
    if (act) {
      var name = act.getAttribute('data-action');
      if (name === 'toc' || name === 'settings') { e.preventDefault(); toggle(name); }
      else if (name === 'bookmark') { e.preventDefault(); if (KD.reader) KD.reader.toggleBookmark(); }
      return;
    }
    if (t.closest('[data-close]')) { e.preventDefault(); closeAll(); return; }
    var pref = t.closest('[data-pref]');
    if (pref) { KD.prefs.set(pref.getAttribute('data-pref'), pref.getAttribute('data-val')); renderSettings(); return; }
    if (t.closest('[data-pref-reset]')) { KD.prefs.reset(); renderSettings(); }
  }

  function onKey(e) {
    if (e.key !== 'Escape') return;
    if (ui.isOpen()) { e.preventDefault(); closeAll(); }
  }

  ui.open = open;
  ui.closeAll = closeAll;
  ui.toggle = toggle;
  ui.isOpen = function () {
    var a = panel('toc'), b = panel('settings');
    return !!((a && !a.hidden) || (b && !b.hidden));
  };
  ui.refresh = function () {
    renderToc();
    if (KD.home) KD.home.refresh();
  };
  ui.init = function () {
    renderSettings();
    renderToc();
    if (bound) return;
    bound = true;
    doc.addEventListener('click', onClick);
    doc.addEventListener('keydown', onKey);
  };
})(window);
