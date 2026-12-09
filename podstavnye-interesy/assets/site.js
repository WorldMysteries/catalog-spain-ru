/* =============================================================
   «Подставные интересы» — общий скрипт издания
   Чистый JS, без зависимостей. Состояние хранится в localStorage.
   ============================================================= */
(function () {
  'use strict';

  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  var LS_PREFS = 'hb.prefs.v1';
  var LS_MARKS = 'hb.marks.v1';
  var LS_LAST  = 'hb.last.v1';

  /* ---------- содержание издания (для программки) ---------- */
  var PAGES = [
    { group: 'Чтение', items: [
      { f: 'prologo.html',   n: '04', t: 'Пролог', d: 'Криспин перед занавесом' },
      { f: 'acto1.html',     n: '05', t: 'Акт I · Куадро I', d: 'Площадь и гостиния' },
      { f: 'acto2.html',     n: '06', t: 'Акт II · Куадро II', d: 'Праздник доньи Сирены' },
      { f: 'acto3.html',     n: '07', t: 'Акт III · Куадро III', d: 'Долг, закон и верёвочки' }
    ]},
    { group: 'О пьесе', items: [
      { f: 'index.html',      n: '00', t: 'Афиша издания', d: 'С чего начать' },
      { f: 'autor.html',      n: '01', t: 'Хасинто Бенавенте', d: 'Жизнь и театр' },
      { f: 'pesa.html',       n: '02', t: 'История текста', d: 'Premiera, судьба, переводы' },
      { f: 'personazhi.html', n: '03', t: 'Действующие лица', d: 'Маски и кукловоды' }
    ]},
    { group: 'Справочное', items: [
      { f: 'slovar.html', n: '08', t: 'Словарь и примечания', d: 'Реалии, амплуа, слова' },
      { f: 'razbor.html', n: '09', t: 'Разбор', d: 'Структура, темы, мотивы' },
      { f: 'kviz.html',   n: '10', t: 'Проверка внимания', d: 'Двенадцать вопросов' },
      { f: 'izdaniya.html', n: '11', t: 'Издания и источники', d: 'Где читать и на что ссылаться' }
    ]}
  ];

  var SIZES = [16, 17.5, 19, 21, 23.5];
  var LEADS = [1.6, 1.78, 1.95, 2.15];
  var MEASURES = ['56ch', '66ch', '76ch', 'min(92vw, 1100px)'];
  var THEMES = ['dia', 'sepio', 'noche'];

  /* ---------- состояние ---------- */
  function readJSON(k, fb) {
    try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : fb; }
    catch (e) { return fb; }
  }
  function writeJSON(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
  }

  var prefs = Object.assign({ theme: 'dia', size: 2, lead: 1, measure: 1, es: false }, readJSON(LS_PREFS, {}));

  function applyPrefs() {
    var r = document.documentElement;
    r.setAttribute('data-theme', prefs.theme);
    r.setAttribute('data-es', prefs.es ? 'on' : 'off');
    r.style.setProperty('--read-size', SIZES[prefs.size] + 'px');
    r.style.setProperty('--read-lead', LEADS[prefs.lead]);
    r.style.setProperty('--read-measure', MEASURES[prefs.measure]);
    $$('[data-theme-dot]').forEach(function (d) {
      d.style.setProperty('--dotc', prefs.theme === 'dia' ? 'var(--brass)' : prefs.theme === 'sepio' ? '#a9823f' : '#2f2b2b');
    });
    $$('[data-theme-name]').forEach(function (n) {
      n.textContent = prefs.theme === 'dia' ? 'День' : prefs.theme === 'sepio' ? 'Сепия' : 'Ночь';
    });
  }
  function savePrefs() { writeJSON(LS_PREFS, prefs); }
  applyPrefs();

  /* ---------- тост ---------- */
  var toastEl;
  function toast(msg) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'toast';
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastEl._t);
    toastEl._t = setTimeout(function () { toastEl.classList.remove('show'); }, 2100);
  }

  /* ---------- шапка: программка ---------- */
  function buildDrawer() {
    var host = $('#drawer');
    if (!host) return;
    var cols = PAGES.map(function (g) {
      return '<div class="drawer-col"><h4>' + g.group + '</h4>' + g.items.map(function (p) {
        return '<a href="' + p.f + '"' + (location.pathname.slice(-p.f.length) === p.f ? ' aria-current="page"' : '') + '>' +
          '<span>' + p.n + '</span>' + p.t + '</a>';
      }).join('') + '</div>';
    }).join('');
    host.innerHTML =
      '<div class="drawer-inner">' +
        '<div class="drawer-top"><div><p>Programa de mano · edición del lector</p>' +
        '<h2 style="font-family:var(--display);font-size:clamp(26px,4vw,44px);margin-top:10px">Содержание издания</h2></div>' +
        '<button class="drawer-close" data-close-drawer aria-label="Закрыть">×</button></div>' +
        '<div class="drawer-cols">' + cols + '</div>' +
      '</div>';

    function open() { host.classList.add('is-open'); document.body.style.overflow = 'hidden'; }
    function close() { host.classList.remove('is-open'); document.body.style.overflow = ''; }
    $$('[data-menu-toggle]').forEach(function (b) { b.addEventListener('click', open); });
    var cb = $('[data-close-drawer]', host);
    if (cb) cb.addEventListener('click', close);
    host.addEventListener('click', function (e) { if (e.target === host) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  }

  /* ---------- переключатели темы ---------- */
  function buildThemeControls() {
    $$('[data-theme-cycle]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        prefs.theme = THEMES[(THEMES.indexOf(prefs.theme) + 1) % THEMES.length];
        applyPrefs(); savePrefs();
        toast('Тема: ' + (prefs.theme === 'dia' ? 'день' : prefs.theme === 'sepio' ? 'сепия' : 'ночь'));
      });
    });
  }

  /* ---------- панель инструментов чтения ---------- */
  function buildTools() {
    var mount = $('#readTools');
    if (!mount) return;
    mount.className = 'tools';
    mount.innerHTML =
      '<span class="tool-label">Кегль</span>' +
      '<div class="tool-group"><button data-act="size-down" title="Меньше (−)">A−</button>' +
      '<button data-act="size-up" title="Больше (+)">A+</button></div>' +
      '<span class="tool-label">Интервал</span>' +
      '<div class="tool-group"><button data-act="lead-down">↕−</button><button data-act="lead-up">↕+</button></div>' +
      '<span class="tool-label">Ширина</span>' +
      '<div class="tool-group"><button data-act="measure">Уже</button><button data-act="measure-up">Шире</button></div>' +
      '<div class="tool-group"><button data-act="es" class="' + (prefs.es ? 'on' : '') + '">Оригинал</button>' +
      '<button data-act="mark">★ Закладка</button></div>' +
      '<div class="tool-group"><button data-act="marks">Мои закладки (<span data-marks-count>0</span>)</button></div>' +
      '<div class="tool-search"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4.4-4.4"/></svg>' +
      '<input type="search" placeholder="Поиск по акту…" data-search aria-label="Поиск по тексту акта"><span class="tool-count" data-search-count></span></div>';

    mount.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-act]');
      if (!b) return;
      var a = b.getAttribute('data-act');
      if (a === 'size-up')   { prefs.size = Math.min(SIZES.length - 1, prefs.size + 1); }
      if (a === 'size-down') { prefs.size = Math.max(0, prefs.size - 1); }
      if (a === 'lead-up')   { prefs.lead = Math.min(LEADS.length - 1, prefs.lead + 1); }
      if (a === 'lead-down') { prefs.lead = Math.max(0, prefs.lead - 1); }
      if (a === 'measure')   { prefs.measure = Math.max(0, prefs.measure - 1); }
      if (a === 'measure-up'){ prefs.measure = Math.min(MEASURES.length - 1, prefs.measure + 1); }
      if (a === 'es') {
        prefs.es = !prefs.es;
        $$('button[data-act="es"]', mount).forEach(function (x) { x.classList.toggle('on', prefs.es); });
        toast(prefs.es ? 'Испанский оригинал показан' : 'Испанский оригинал скрыт');
      }
      if (a === 'mark') addMark();
      if (a === 'marks') openMarks();
      applyPrefs(); savePrefs();
    });
    updateMarksCount();
  }

  /* ---------- закладки ---------- */
  function currentPage() { return document.body.getAttribute('data-page') || location.pathname.split('/').pop(); }
  function currentScene() {
    var act = $$('.article .scene').filter(function (s) { return s.classList.contains('is-active'); })[0];
    if (!act) act = $$('.article .scene')[0];
    return act;
  }
  function updateMarksCount() {
    var marks = readJSON(LS_MARKS, []);
    var el = $('[data-marks-count]');
    if (el) el.textContent = marks.length;
  }
  function addMark() {
    var sc = currentScene();
    if (!sc) { toast('Нет активной сцены'); return; }
    var marks = readJSON(LS_MARKS, []);
    var title = ($('.scene-title', sc) ? $('.scene-title', sc).textContent.replace(/\s+/g, ' ').trim() : sc.id);
    var entry = { page: currentPage(), title: title, id: sc.id, act: (document.body.getAttribute('data-act-name') || '') };
    var dup = marks.some(function (m) { return m.page === entry.page && m.id === entry.id; });
    if (dup) { toast('Уже в закладках'); return; }
    marks.push(entry);
    writeJSON(LS_MARKS, marks);
    updateMarksCount();
    toast('Закладка: ' + entry.title);
  }
  function openMarks() {
    var marks = readJSON(LS_MARKS, []);
    var old = $('#marksPanel');
    if (old) { old.remove(); return; }
    var p = document.createElement('div');
    p.id = 'marksPanel';
    p.style.cssText = 'position:fixed;right:18px;bottom:18px;z-index:110;width:min(360px,92vw);background:var(--panel);border:1px solid var(--line-dk);box-shadow:var(--shadow);padding:18px';
    p.innerHTML = '<h4 style="font-family:var(--mono);font-size:10.5px;letter-spacing:.24em;text-transform:uppercase;color:var(--ink-3);margin-bottom:12px">Мои закладки</h4>' +
      (marks.length ? marks.map(function (m, i) {
        return '<div style="display:flex;justify-content:space-between;gap:10px;padding:9px 0;border-bottom:1px dotted var(--line)">' +
          '<a href="' + m.page + '#' + m.id + '" style="font-family:var(--head);font-size:18px;font-weight:600">' + m.title + '</a>' +
          '<button data-del="' + i + '" style="font-family:var(--mono);font-size:12px;color:var(--garnet)">удл.</button></div>';
      }).join('') + '<button data-clear style="margin-top:14px;font-family:var(--mono);font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:var(--ink-3)">очистить всё</button>'
      : '<p style="color:var(--ink-3);font-size:15px">Пока пусто. Отметьте сцену звёздочкой — она сохранится в браузере.</p>') +
      '<button data-close-marks style="margin-top:16px;font-family:var(--mono);font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:var(--garnet)">закрыть ✕</button>';
    document.body.appendChild(p);
    p.addEventListener('click', function (e) {
      if (e.target.closest('[data-close-marks]')) { p.remove(); return; }
      if (e.target.closest('a')) { p.remove(); return; }
      if (e.target.dataset.del !== undefined) {
        marks.splice(+e.target.dataset.del, 1); writeJSON(LS_MARKS, marks); updateMarksCount(); p.remove(); openMarks();
      }
      if (e.target.hasAttribute('data-clear')) { writeJSON(LS_MARKS, []); updateMarksCount(); p.remove(); toast('Закладки удалены'); }
    });
  }

  /* ---------- прогресс + активная сцена ---------- */
  function buildProgress() {
    var bar = $('.read-progress');
    var art = $('.article');
    if (!bar || !art) return;
    function onScroll() {
      var rect = art.getBoundingClientRect();
      var total = art.offsetHeight - window.innerHeight * .6;
      var done = Math.min(Math.max(-rect.top + 80, 0), Math.max(total, 1));
      bar.style.width = (done / Math.max(total, 1) * 100).toFixed(2) + '%';
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
  }

  function buildTocSpy() {
    var scenes = $$('.article .scene');
    if (!scenes.length) return;
    var links = $$('.toc a');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          scenes.forEach(function (s) { s.classList.remove('is-active'); });
          en.target.classList.add('is-active');
          links.forEach(function (a) {
            a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id);
          });
          writeJSON(LS_LAST, {
            url: location.pathname.split('/').pop(),
            label: document.body.getAttribute('data-act-name') || 'Чтение',
            scene: en.target.id,
            sceneTitle: ($('.scene-title', en.target) || {}).textContent || '',
            ts: Date.now()
          });
        }
      });
    }, { rootMargin: '-42% 0px -50% 0px', threshold: 0 });
    scenes.forEach(function (s) { io.observe(s); });
  }

  /* ---------- поиск по тексту ---------- */
  function buildSearch() {
    var input = $('[data-search]');
    var art = $('.article');
    if (!input || !art) return;
    var counter = $('[data-search-count]');
    var hits = [], idx = -1;

    function clear() {
      $$('mark.find', art).forEach(function (m) {
        m.parentNode.replaceChild(document.createTextNode(m.textContent), m);
      });
      if (art.normalize) art.normalize();
      hits = []; idx = -1;
      counter.textContent = '';
    }
    function highlight(q) {
      clear();
      var rx = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
      var walker = document.createTreeWalker(art, NodeFilter.SHOW_TEXT, {
        acceptNode: function (n) {
          if (!n.nodeValue || !n.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
          if (n.parentNode && n.parentNode.nodeName === 'MARK') return NodeFilter.FILTER_REJECT;
          return NodeFilter.FILTER_ACCEPT;
        }
      });
      var nodes = [], n;
      while ((n = walker.nextNode())) { rx.lastIndex = 0; if (rx.test(n.nodeValue)) nodes.push(n); }
      nodes.forEach(function (node) {
        var frag = document.createDocumentFragment();
        var text = node.nodeValue, last = 0, m;
        rx.lastIndex = 0;
        while ((m = rx.exec(text))) {
          if (m.index > last) frag.appendChild(document.createTextNode(text.slice(last, m.index)));
          var mk = document.createElement('mark');
          mk.className = 'find'; mk.textContent = m[0];
          frag.appendChild(mk);
          last = m.index + m[0].length;
          if (m.index === rx.lastIndex) rx.lastIndex++;
        }
        if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
        node.parentNode.replaceChild(frag, node);
      });
      hits = $$('mark.find', art);
      idx = hits.length ? 0 : -1;
      counter.textContent = hits.length ? '1/' + hits.length : 'нет';
      if (hits.length) hits[0].scrollIntoView({ block: 'center', behavior: 'smooth' });
    }
    var t;
    input.addEventListener('input', function () {
      clearTimeout(t);
      var q = input.value.trim();
      t = setTimeout(function () { q.length > 1 ? highlight(q) : clear(); }, 260);
    });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && hits.length) {
        e.preventDefault();
        idx = (idx + 1) % hits.length;
        hits.forEach(function (m) { m.style.outline = ''; });
        hits[idx].scrollIntoView({ block: 'center', behavior: 'smooth' });
        counter.textContent = (idx + 1) + '/' + hits.length;
      }
      if (e.key === 'Escape') { input.value = ''; clear(); input.blur(); }
    });
  }

  /* ---------- появление блоков ---------- */
  function buildReveal() {
    var els = $$('.reveal');
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (ent) {
      ent.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ---------- вращающиеся цитаты ---------- */
  function buildRotator() {
    $$('[data-rotator]').forEach(function (box) {
      var items = $$('p, div', box).filter(function (n) { return n.dataset.quote !== undefined; });
      if (items.length < 2) return;
      var i = 0;
      items.forEach(function (n, k) { if (k) n.style.display = 'none'; });
      setInterval(function () {
        items[i].style.display = 'none';
        i = (i + 1) % items.length;
        items[i].style.display = '';
        items[i].classList.remove('swap');
        void items[i].offsetWidth;
        items[i].classList.add('swap');
      }, 7200);
    });
  }

  /* ---------- «продолжить чтение» ---------- */
  function buildContinue() {
    $$('[data-continue]').forEach(function (host) {
      var last = readJSON(LS_LAST, null);
      if (!last || !last.url) {
        host.innerHTML = '<small>Вы ещё не начинали чтение</small><b>Начните с пролога — он занимает три страницы</b>';
        host.querySelector('b').insertAdjacentHTML('afterend', '<a href="prologo.html" style="font-family:var(--mono);font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:var(--garnet)">К прологу →</a>');
        return;
      }
      host.innerHTML = '<small>Вы остановились на</small><b>' + last.label.replace(/\s+/g, ' ') + ' · ' + (last.sceneTitle || '').replace(/\s+/g, ' ').trim() + '</b>' +
        '<a href="' + last.url + '#' + last.scene + '" style="font-family:var(--mono);font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:var(--garnet)">Продолжить →</a>';
    });
  }

  /* ---------- аккордеоны ---------- */
  function buildAccordions() {
    $$('[data-acc]').forEach(function (acc) {
      $$('.acc-item', acc).forEach(function (item) {
        var head = $('.acc-head', item), body = $('.acc-body', item);
        if (!head || !body) return;
        head.addEventListener('click', function () {
          var open = item.classList.contains('open');
          $$('.acc-item', acc).forEach(function (o) {
            o.classList.remove('open');
            $('.acc-body', o).style.maxHeight = '';
          });
          if (!open) { item.classList.add('open'); body.style.maxHeight = body.scrollHeight + 'px'; }
        });
      });
    });
  }

  /* ---------- горизонтальный счётчик полос ---------- */
  function buildBars() {
    var bars = $$('.bar-fill');
    if (!bars.length) return;
    var io = new IntersectionObserver(function (ent) {
      ent.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.style.width = en.target.dataset.w + '%';
          io.unobserve(en.target);
        }
      });
    }, { threshold: .3 });
    bars.forEach(function (b) { io.observe(b); });
  }

  /* ---------- клавиатура ---------- */
  function buildKeys() {
    document.addEventListener('keydown', function (e) {
      if (e.target.matches('input,textarea')) return;
      if (!document.body.hasAttribute('data-reading')) return;
      if (e.key === '+' || e.key === '=') { prefs.size = Math.min(SIZES.length - 1, prefs.size + 1); applyPrefs(); savePrefs(); e.preventDefault(); }
      if (e.key === '-') { prefs.size = Math.max(0, prefs.size - 1); applyPrefs(); savePrefs(); e.preventDefault(); }
      if (e.key === 't') { prefs.theme = THEMES[(THEMES.indexOf(prefs.theme) + 1) % THEMES.length]; applyPrefs(); savePrefs(); }
      if (e.key === 'e') { prefs.es = !prefs.es; applyPrefs(); savePrefs(); toast(prefs.es ? 'оригинал показан' : 'оригинал скрыт'); }
      if (e.key === '/') { var s = $('[data-search]'); if (s) { s.focus(); e.preventDefault(); } }
      if (e.key === 'ArrowRight') { var n = $('[data-next-page]'); if (n && e.altKey) location.href = n.href; }
      if (e.key === 'ArrowLeft')  { var p = $('[data-prev-page]'); if (p && e.altKey) location.href = p.href; }
    });
  }

  /* ---------- год в подвале ---------- */
  function stampYear() {
    $$('[data-year]').forEach(function (y) { y.textContent = new Date().getFullYear(); });
  }

  document.addEventListener('DOMContentLoaded', function () {
    buildDrawer();
    buildThemeControls();
    buildTools();
    buildReveal();
    buildRotator();
    buildContinue();
    buildAccordions();
    buildBars();
    buildKeys();
    stampYear();
    if (document.body.hasAttribute('data-reading')) {
      buildProgress();
      buildTocSpy();
      buildSearch();
    }
  });

  window.HB = { toast: toast, prefs: prefs, applyPrefs: applyPrefs, savePrefs: savePrefs, readJSON: readJSON, writeJSON: writeJSON };
})();
