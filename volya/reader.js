/* ==========================================================================
   Асорин — «Воля» · Навигация, настройки чтения, закладки и примечания
   ========================================================================== */

(function () {
  'use strict';

  var STORAGE_PREFS = 'azorin_volya_prefs_v1';
  var STORAGE_BOOKMARKS = 'azorin_volya_bookmarks_v1';
  var STORAGE_LAST = 'azorin_volya_last_v1';
  var STORAGE_READ = 'azorin_volya_read_v1';

  var CHAPTERS = [
    { file: 'prolog.html', group: 'Пролог', short: 'Пролог', title: 'Новая церковь в Йекле', time: '5 мин' },
    { file: 'glava-01.html', group: 'Часть I · Йекла', short: 'I · 1', title: 'Рассвет в Йекле: дом Пуче и Хустина', time: '6 мин' },
    { file: 'glava-02.html', group: 'Часть I · Йекла', short: 'I · 2', title: 'Учитель Йусте: образ, время и боль бытия', time: '7 мин' },
    { file: 'glava-03.html', group: 'Часть I · Йекла', short: 'I · 3', title: 'Отец Ласальде и иберийские статуи', time: '6 мин' },
    { file: 'glava-04.html', group: 'Часть I · Йекла', short: 'I · 4', title: 'Хустина в монастыре: «Её воля умерла»', time: '6 мин' },
    { file: 'glava-05.html', group: 'Часть I · Йекла', short: 'I · 5', title: 'Смерть Йусте и прощание с провинцией', time: '6 мин' },
    { file: 'glava-06.html', group: 'Часть II · Мадрид и Толедо', short: 'II · 1', title: 'Мадрид: газеты, Пи-и-Маргаль и могила Ларры', time: '7 мин' },
    { file: 'glava-07.html', group: 'Часть II · Мадрид и Толедо', short: 'II · 2', title: 'Олаэс и спор о безволии Испании', time: '6 мин' },
    { file: 'glava-08.html', group: 'Часть II · Мадрид и Толедо', short: 'II · 3', title: 'Толедо: мёртвый город камня и Эль Греко', time: '6 мин' },
    { file: 'glava-09.html', group: 'Часть III · Разрозненные листки', short: 'III · 1', title: 'Тетрадь в одиночестве: распад идеалов', time: '6 мин' },
    { file: 'glava-10.html', group: 'Часть III · Разрозненные листки', short: 'III · 2', title: 'Возвращение в Йеклу и Илуминада', time: '6 мин' },
    { file: 'epilog.html', group: 'Эпилог', short: 'Эпилог', title: 'Три письма Хосе Мартинеса Руиса к Пио Барохе', time: '7 мин' },
    { file: 'personazhi.html', group: 'Справочник', short: 'Герои', title: 'Герои, наставники и места романа', time: '5 мин' },
    { file: 'o-romane.html', group: 'Справочник', short: 'О книге', title: 'О романе «Воля» и Поколении 1898 года', time: '5 мин' }
  ];

  var DEFAULT_PREFS = {
    theme: 'paper',
    fontSize: 19,
    lineHeight: 1.78,
    font: 'serif',
    align: 'left'
  };

  function safeRead(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function safeWrite(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      /* приватный режим */
    }
  }

  function getCurrentFile() {
    var path = window.location.pathname || '';
    var name = path.split('/').pop();
    return name || 'index.html';
  }

  function getPrefs() {
    var saved = safeRead(STORAGE_PREFS, {});
    return Object.assign({}, DEFAULT_PREFS, saved);
  }

  function applyPrefs(prefs) {
    var root = document.documentElement;
    root.setAttribute('data-theme', prefs.theme);
    root.style.setProperty('--font-size', prefs.fontSize + 'px');
    root.style.setProperty('--line-height', String(prefs.lineHeight));
    root.style.setProperty(
      '--reading-font',
      prefs.font === 'sans' ? 'var(--font-sans)' : 'var(--font-serif)'
    );
    root.style.setProperty('--text-align', prefs.align === 'justify' ? 'justify' : 'left');
    safeWrite(STORAGE_PREFS, prefs);
  }

  // Применяем тему сразу
  var currentPrefs = getPrefs();
  applyPrefs(currentPrefs);

  function showToast(message) {
    var toast = document.getElementById('reader-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'reader-toast';
      toast.className = 'toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 2200);
  }

  function getBookmarks() {
    return safeRead(STORAGE_BOOKMARKS, []);
  }

  function isBookmarked(file) {
    return getBookmarks().some(function (b) { return b.file === file; });
  }

  function toggleBookmark(file) {
    var list = getBookmarks();
    var idx = list.findIndex(function (b) { return b.file === file; });
    if (idx >= 0) {
      list.splice(idx, 1);
      safeWrite(STORAGE_BOOKMARKS, list);
      showToast('Закладка удалена');
      return false;
    }
    var meta = CHAPTERS.find(function (c) { return c.file === file; }) || {
      file: file,
      short: 'Раздел',
      title: document.title.split('—')[0].trim()
    };
    list.unshift({
      file: file,
      short: meta.short,
      title: meta.title,
      savedAt: Date.now()
    });
    safeWrite(STORAGE_BOOKMARKS, list);
    showToast('Страница добавлена в закладки');
    return true;
  }

  function markVisited(file) {
    var isChapter = CHAPTERS.some(function (c) { return c.file === file; });
    if (!isChapter) return;
    var readList = safeRead(STORAGE_READ, []);
    if (readList.indexOf(file) === -1) {
      readList.push(file);
      safeWrite(STORAGE_READ, readList);
    }
    var meta = CHAPTERS.find(function (c) { return c.file === file; });
    safeWrite(STORAGE_LAST, {
      file: file,
      short: meta.short,
      title: meta.title,
      updatedAt: Date.now()
    });
  }

  function buildChrome() {
    var currentFile = getCurrentFile();
    var currentMeta = CHAPTERS.find(function (c) { return c.file === currentFile; });
    var isIndex = currentFile === 'index.html' || !currentMeta;

    // 1. Полоса прогресса
    var progressTrack = document.createElement('div');
    progressTrack.className = 'progress-track';
    progressTrack.setAttribute('aria-hidden', 'true');
    progressTrack.innerHTML = '<div class="progress-fill" id="progress-fill"></div>';
    document.body.prepend(progressTrack);

    // 2. Шапка
    var header = document.querySelector('.site-header');
    if (header) {
      var bookmarked = isBookmarked(currentFile);
      header.innerHTML =
        '<div class="header-inner">' +
          '<a class="brand-link" href="index.html">' +
            '<span class="brand-author">Асорин</span>' +
            '<span>Воля</span>' +
          '</a>' +
          '<div class="header-center">' +
            (currentMeta ? currentMeta.short + ' · ' + currentMeta.title : 'Роман · 1902') +
          '</div>' +
          '<div class="header-actions">' +
            (!isIndex
              ? '<button type="button" class="icon-btn" id="btn-bookmark" aria-pressed="' + (bookmarked ? 'true' : 'false') + '" title="Добавить в закладки">' +
                  '<svg viewBox="0 0 24 24" fill="' + (bookmarked ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="1.8"><path d="M6 4h12v17l-6-4-6 4V4z"/></svg>' +
                  '<span class="btn-label">' + (bookmarked ? 'В закладках' : 'Закладка') + '</span>' +
                '</button>'
              : '') +
            '<button type="button" class="icon-btn" id="btn-settings" aria-expanded="false" aria-controls="settings-popover" title="Настройки чтения">' +
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2.2" fill="var(--bg)"/><circle cx="15" cy="17" r="2.2" fill="var(--bg)"/></svg>' +
              '<span class="btn-label">Вид</span>' +
            '</button>' +
            '<button type="button" class="icon-btn" id="btn-drawer" aria-expanded="false" aria-controls="toc-drawer" title="Оглавление и закладки">' +
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 6h16M4 12h16M4 18h10"/></svg>' +
              '<span class="btn-label">Оглавление</span>' +
            '</button>' +
          '</div>' +
        '</div>';
    }

    // 3. Панель настроек
    var settings = document.createElement('div');
    settings.id = 'settings-popover';
    settings.className = 'settings-popover';
    settings.hidden = true;
    settings.setAttribute('role', 'dialog');
    settings.setAttribute('aria-label', 'Настройки чтения');
    settings.innerHTML =
      '<div class="setting-row">' +
        '<div class="setting-label"><span>Тема</span></div>' +
        '<div class="theme-grid">' +
          '<button type="button" class="theme-chip" data-theme-opt="paper">Бумага</button>' +
          '<button type="button" class="theme-chip" data-theme-opt="sepia">Сепия</button>' +
          '<button type="button" class="theme-chip" data-theme-opt="night">Ночь</button>' +
        '</div>' +
      '</div>' +
      '<div class="setting-row">' +
        '<div class="setting-label"><span>Кегль шрифта</span><span id="font-size-val">' + currentPrefs.fontSize + ' px</span></div>' +
        '<div class="segmented segmented-4">' +
          '<button type="button" class="seg-btn" data-size="16">A−</button>' +
          '<button type="button" class="seg-btn" data-size="19">A</button>' +
          '<button type="button" class="seg-btn" data-size="21">A+</button>' +
          '<button type="button" class="seg-btn" data-size="23">A++</button>' +
        '</div>' +
      '</div>' +
      '<div class="setting-row">' +
        '<div class="setting-label"><span>Гарнитура</span></div>' +
        '<div class="segmented">' +
          '<button type="button" class="seg-btn" data-font="serif">Антиква</button>' +
          '<button type="button" class="seg-btn" data-font="sans">Гротеск</button>' +
        '</div>' +
      '</div>' +
      '<div class="setting-row">' +
        '<div class="setting-label"><span>Выравнивание</span></div>' +
        '<div class="segmented">' +
          '<button type="button" class="seg-btn" data-align="left">По левому краю</button>' +
          '<button type="button" class="seg-btn" data-align="justify">По ширине</button>' +
        '</div>' +
      '</div>' +
      '<div class="kbd-hint">Клавиши: <strong>←</strong> и <strong>→</strong> — переход по главам, <strong>O</strong> — оглавление, <strong>Esc</strong> — закрыть панели.</div>';
    document.body.appendChild(settings);

    // 4. Выдвижное оглавление и закладки
    var backdrop = document.createElement('div');
    backdrop.id = 'drawer-backdrop';
    backdrop.className = 'drawer-backdrop';

    var drawer = document.createElement('aside');
    drawer.id = 'toc-drawer';
    drawer.className = 'drawer';
    drawer.setAttribute('aria-label', 'Оглавление и закладки');
    drawer.innerHTML =
      '<div class="drawer-head">' +
        '<div class="drawer-tabs" role="tablist">' +
          '<button type="button" class="drawer-tab is-active" data-tab="toc" role="tab" aria-selected="true">Оглавление</button>' +
          '<button type="button" class="drawer-tab" data-tab="bookmarks" role="tab" aria-selected="false">Закладки</button>' +
        '</div>' +
        '<button type="button" class="icon-btn" id="btn-drawer-close" aria-label="Закрыть">✕</button>' +
      '</div>' +
      '<div class="drawer-body" id="drawer-body"></div>';

    document.body.appendChild(backdrop);
    document.body.appendChild(drawer);

    function syncSettingsUI() {
      settings.querySelectorAll('[data-theme-opt]').forEach(function (el) {
        el.classList.toggle('is-active', el.getAttribute('data-theme-opt') === currentPrefs.theme);
      });
      settings.querySelectorAll('[data-size]').forEach(function (el) {
        el.classList.toggle('is-active', Number(el.getAttribute('data-size')) === currentPrefs.fontSize);
      });
      settings.querySelectorAll('[data-font]').forEach(function (el) {
        el.classList.toggle('is-active', el.getAttribute('data-font') === currentPrefs.font);
      });
      settings.querySelectorAll('[data-align]').forEach(function (el) {
        el.classList.toggle('is-active', el.getAttribute('data-align') === currentPrefs.align);
      });
      var valEl = document.getElementById('font-size-val');
      if (valEl) valEl.textContent = currentPrefs.fontSize + ' px';
    }
    syncSettingsUI();

    settings.addEventListener('click', function (e) {
      var btn = e.target.closest('button');
      if (!btn) return;
      if (btn.hasAttribute('data-theme-opt')) {
        currentPrefs.theme = btn.getAttribute('data-theme-opt');
      } else if (btn.hasAttribute('data-size')) {
        currentPrefs.fontSize = Number(btn.getAttribute('data-size'));
      } else if (btn.hasAttribute('data-font')) {
        currentPrefs.font = btn.getAttribute('data-font');
      } else if (btn.hasAttribute('data-align')) {
        currentPrefs.align = btn.getAttribute('data-align');
      }
      applyPrefs(currentPrefs);
      syncSettingsUI();
    });

    var activeTab = 'toc';
    function renderDrawer() {
      var body = document.getElementById('drawer-body');
      if (!body) return;
      if (activeTab === 'toc') {
        var readList = safeRead(STORAGE_READ, []);
        var html = '<a class="drawer-link' + (currentFile === 'index.html' ? ' is-current' : '') + '" href="index.html"><span>Титульная страница</span><small>Главная</small></a>';
        var lastGroup = '';
        CHAPTERS.forEach(function (ch) {
          if (ch.group !== lastGroup) {
            html += '<div class="drawer-group-label">' + ch.group + '</div>';
            lastGroup = ch.group;
          }
          var isCurr = ch.file === currentFile;
          var isRead = readList.indexOf(ch.file) !== -1;
          html +=
            '<a class="drawer-link' + (isCurr ? ' is-current' : '') + '" href="' + ch.file + '">' +
              '<span>' + (isRead ? '· ' : '') + ch.title + '</span>' +
              '<small>' + ch.short + '</small>' +
            '</a>';
        });
        body.innerHTML = html;
      } else {
        var bms = getBookmarks();
        if (!bms.length) {
          body.innerHTML = '<div class="drawer-empty">Закладок пока нет.<br>Нажмите кнопку «Закладка» в верхней панели любой главы, чтобы сохранить её здесь.</div>';
        } else {
          body.innerHTML = bms.map(function (b) {
            return '<a class="drawer-link" href="' + b.file + '"><span>' + b.title + '</span><small>' + b.short + '</small></a>';
          }).join('');
        }
      }
    }

    function openDrawer(tabName) {
      if (tabName) activeTab = tabName;
      drawer.querySelectorAll('.drawer-tab').forEach(function (t) {
        var isAct = t.getAttribute('data-tab') === activeTab;
        t.classList.toggle('is-active', isAct);
        t.setAttribute('aria-selected', isAct ? 'true' : 'false');
      });
      renderDrawer();
      backdrop.classList.add('is-open');
      drawer.classList.add('is-open');
      settings.hidden = true;
      var btnS = document.getElementById('btn-settings');
      if (btnS) btnS.setAttribute('aria-expanded', 'false');
      var btnD = document.getElementById('btn-drawer');
      if (btnD) btnD.setAttribute('aria-expanded', 'true');
    }

    function closeAll() {
      backdrop.classList.remove('is-open');
      drawer.classList.remove('is-open');
      settings.hidden = true;
      var btnS = document.getElementById('btn-settings');
      if (btnS) btnS.setAttribute('aria-expanded', 'false');
      var btnD = document.getElementById('btn-drawer');
      if (btnD) btnD.setAttribute('aria-expanded', 'false');
    }

    var btnDrawer = document.getElementById('btn-drawer');
    if (btnDrawer) {
      btnDrawer.addEventListener('click', function () {
        if (drawer.classList.contains('is-open')) closeAll();
        else openDrawer();
      });
    }

    var btnClose = document.getElementById('btn-drawer-close');
    if (btnClose) btnClose.addEventListener('click', closeAll);
    backdrop.addEventListener('click', closeAll);

    drawer.querySelectorAll('.drawer-tab').forEach(function (tabBtn) {
      tabBtn.addEventListener('click', function () {
        openDrawer(tabBtn.getAttribute('data-tab'));
      });
    });

    var btnSettings = document.getElementById('btn-settings');
    if (btnSettings) {
      btnSettings.addEventListener('click', function (e) {
        e.stopPropagation();
        var willOpen = settings.hidden;
        closeAll();
        settings.hidden = !willOpen;
        btnSettings.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      });
    }

    document.addEventListener('click', function (e) {
      if (!settings.hidden && !settings.contains(e.target) && e.target.id !== 'btn-settings') {
        settings.hidden = true;
        if (btnSettings) btnSettings.setAttribute('aria-expanded', 'false');
      }
    });

    var btnBookmark = document.getElementById('btn-bookmark');
    if (btnBookmark) {
      btnBookmark.addEventListener('click', function () {
        var nowSaved = toggleBookmark(currentFile);
        btnBookmark.setAttribute('aria-pressed', nowSaved ? 'true' : 'false');
        var svg = btnBookmark.querySelector('svg');
        if (svg) svg.setAttribute('fill', nowSaved ? 'currentColor' : 'none');
        var label = btnBookmark.querySelector('.btn-label');
        if (label) label.textContent = nowSaved ? 'В закладках' : 'Закладка';
      });
    }

    // Горячие клавиши
    document.addEventListener('keydown', function (e) {
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
      if (e.key === 'Escape') {
        closeAll();
      } else if (e.key === 'o' || e.key === 'O' || e.key === 'щ' || e.key === 'Щ') {
        if (drawer.classList.contains('is-open')) closeAll();
        else openDrawer('toc');
      } else if (e.key === 'ArrowLeft') {
        var prev = document.querySelector('.nav-card.prev');
        if (prev) window.location.href = prev.getAttribute('href');
      } else if (e.key === 'ArrowRight') {
        var next = document.querySelector('.nav-card.next');
        if (next) window.location.href = next.getAttribute('href');
      }
    });
  }

  function initProgress() {
    var fill = document.getElementById('progress-fill');
    if (!fill) return;
    function update() {
      var doc = document.documentElement;
      var max = doc.scrollHeight - window.innerHeight;
      var pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
      fill.style.width = pct.toFixed(1) + '%';
    }
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    update();
  }

  function initNotes() {
    var refs = document.querySelectorAll('.note-ref[data-note]');
    if (!refs.length) return;

    var tip = document.createElement('div');
    tip.className = 'note-tooltip';
    tip.hidden = true;
    tip.setAttribute('role', 'tooltip');
    document.body.appendChild(tip);

    var openRef = null;

    function hideTip() {
      tip.hidden = true;
      if (openRef) {
        openRef.classList.remove('is-open');
        openRef = null;
      }
    }

    refs.forEach(function (el) {
      el.setAttribute('tabindex', '0');
      el.addEventListener('click', function (e) {
        e.stopPropagation();
        if (openRef === el) {
          hideTip();
          return;
        }
        hideTip();
        openRef = el;
        el.classList.add('is-open');
        var title = el.getAttribute('data-title') || el.textContent;
        var text = el.getAttribute('data-note');
        tip.innerHTML = '<span class="note-tooltip-title">' + title + '</span>' + text;
        tip.hidden = false;

        var rect = el.getBoundingClientRect();
        var tipRect = tip.getBoundingClientRect();
        var left = Math.min(
          window.innerWidth - tipRect.width - 14,
          Math.max(14, rect.left + rect.width / 2 - tipRect.width / 2)
        );
        var top = rect.bottom + 10;
        if (top + tipRect.height > window.innerHeight - 14) {
          top = Math.max(14, rect.top - tipRect.height - 10);
        }
        tip.style.left = left + 'px';
        tip.style.top = top + 'px';
      });
    });

    document.addEventListener('click', hideTip);
    window.addEventListener('scroll', hideTip, { passive: true });
  }

  function initIndexFeatures() {
    // Продолжить чтение
    var banner = document.getElementById('continue-banner');
    if (banner) {
      var last = safeRead(STORAGE_LAST, null);
      if (last && last.file) {
        banner.hidden = false;
        var titleEl = document.getElementById('continue-title');
        var linkEl = document.getElementById('continue-link');
        if (titleEl) titleEl.textContent = last.short + ' — ' + last.title;
        if (linkEl) linkEl.setAttribute('href', last.file);
      }
    }

    // Отметки прочитанных глав в оглавлении
    var readList = safeRead(STORAGE_READ, []);
    if (readList.length) {
      document.querySelectorAll('.toc-card[href]').forEach(function (card) {
        var href = card.getAttribute('href');
        if (readList.indexOf(href) !== -1) {
          var titleSpan = card.querySelector('.toc-card-title');
          if (titleSpan && !titleSpan.querySelector('.read-badge')) {
            var dot = document.createElement('span');
            dot.className = 'read-badge';
            dot.title = 'Прочитано';
            titleSpan.prepend(dot);
          }
        }
      });
      var statsEl = document.getElementById('toc-stats');
      if (statsEl) {
        statsEl.textContent = 'Прочитано разделов: ' + readList.length + ' из ' + CHAPTERS.length;
      }
    }
  }

  function initGlossaryFilter() {
    var pills = document.querySelectorAll('.filter-pill[data-filter]');
    if (!pills.length) return;
    var cards = document.querySelectorAll('.glossary-card[data-kind]');
    pills.forEach(function (pill) {
      pill.addEventListener('click', function () {
        var kind = pill.getAttribute('data-filter');
        pills.forEach(function (p) { p.classList.toggle('is-active', p === pill); });
        cards.forEach(function (card) {
          card.hidden = kind !== 'all' && card.getAttribute('data-kind') !== kind;
        });
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    var file = getCurrentFile();
    markVisited(file);
    buildChrome();
    initProgress();
    initNotes();
    initIndexFeatures();
    initGlossaryFilter();
  });
})();
