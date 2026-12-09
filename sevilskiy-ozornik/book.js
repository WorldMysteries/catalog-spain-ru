/* Севильский озорник — читальный зал: настройки, оглавление, закладки, прогресс */
(function () {
  'use strict';
  var KEY = 'burlador:';
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem(KEY + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(KEY + k, JSON.stringify(v)); } catch (e) {} }
  };

  // ранняя установка темы, чтобы не мигало
  var root = document.documentElement;
  var S = store.get('settings', { theme: 'light', fs: 20, font: 'serif', width: 'normal' });
  function applySettings() {
    root.setAttribute('data-theme', S.theme);
    root.setAttribute('data-font', S.font);
    root.setAttribute('data-width', S.width);
    root.style.setProperty('--fs', S.fs + 'px');
  }
  applySettings();

  var PAGES = [
    { f: 'index.html', t: 'Оглавление', g: 0 },
    { f: 'neapol.html', n: 1, t: 'Неаполь: человек без имени', g: 1 },
    { f: 'posol.html', n: 2, t: 'Дядя-посол: бегство и навет', g: 1 },
    { f: 'tisbea.html', n: 3, t: 'Тисбея: берег Таррагоны', g: 1 },
    { f: 'lissabon.html', n: 4, t: 'Рассказ командора о Лиссабоне', g: 1 },
    { f: 'pozhar.html', n: 5, t: 'Хижина в огне', g: 1 },
    { f: 'mota.html', n: 6, t: 'Севилья: маркиз де ла Мота', g: 2 },
    { f: 'plashch.html', n: 7, t: 'Чужой плащ: смерть командора', g: 2 },
    { f: 'svadba.html', n: 8, t: 'Свадьба в Дос-Эрманас', g: 2 },
    { f: 'aminta.html', n: 9, t: 'Клятва Аминте', g: 3 },
    { f: 'grobnica.html', n: 10, t: 'Надгробие: приглашение на ужин', g: 3 },
    { f: 'uzhin.html', n: 11, t: 'Каменный гость за столом', g: 3 },
    { f: 'kapella.html', n: 12, t: 'Ужин в часовне: расплата', g: 3 },
    { f: 'epilog.html', t: 'Послесловие: судьба пьесы', g: 4 },
    { f: 'personazhi.html', t: 'Герои и места', g: 5 },
    { f: 'o-pjese.html', t: 'О пьесе и авторе', g: 5 }
  ];
  var GROUPS = ['', 'Действие первое', 'Действие второе', 'Действие третье', 'Послесловие', 'Справочное'];

  function curFile() {
    var p = location.pathname.split('/').pop();
    return p && /\.html?$/.test(p) ? p : 'index.html';
  }
  function pageBy(f) { for (var i = 0; i < PAGES.length; i++) if (PAGES[i].f === f) return PAGES[i]; return null; }

  var ICON = {
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h10"/></svg>',
    aa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 19l5-14 5 14M5 14h6M15 19l3.5-9 3.5 9M16.2 16h4.6"/></svg>',
    bm: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M6 3h12v18l-6-4-6 4z"/></svg>',
    bmf: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M6 3h12v18l-6-4-6 4z"/></svg>',
    up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>'
  };

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  document.addEventListener('DOMContentLoaded', function () {
    var file = curFile();
    var page = pageBy(file);
    var isIndex = file === 'index.html';
    var isReading = !isIndex;

    /* ---------- верхняя панель ---------- */
    var bar = document.createElement('div');
    bar.className = 'topbar';
    bar.innerHTML =
      '<div class="topbar-in">' +
      '<button class="tbtn" id="bTOC" aria-label="Оглавление">' + ICON.menu + '<span class="lbl">Оглавление</span></button>' +
      '<a class="brand" href="index.html"><b>Севильский озорник, или Каменный гость</b><small>' + esc(page && !isIndex ? (page.n ? 'Эпизод ' + page.n + '. ' : '') + page.t : 'Тирсо де Молина') + '</small></a>' +
      (isReading ? '<button class="tbtn" id="bBM" aria-label="Закладка" aria-pressed="false">' + ICON.bm + '</button>' : '') +
      '<button class="tbtn" id="bSet" aria-label="Настройки чтения">' + ICON.aa + '<span class="lbl">Вид</span></button>' +
      '</div><div class="progress" id="prog"></div>';
    document.body.insertBefore(bar, document.body.firstChild);

    var scrim = document.createElement('div'); scrim.className = 'scrim'; document.body.appendChild(scrim);

    /* ---------- оглавление ---------- */
    var visited = store.get('visited', {});
    if (isReading) { visited[file] = Date.now(); store.set('visited', visited); }

    var toc = document.createElement('aside');
    toc.className = 'drawer left';
    toc.setAttribute('aria-label', 'Оглавление');
    var html = '<header><h3>Оглавление</h3><button class="tbtn" data-close aria-label="Закрыть">' + ICON.x + '</button></header>';
    var g = -1;
    PAGES.forEach(function (p) {
      if (p.g !== g) {
        if (g !== -1) html += '</ul></section>';
        g = p.g;
        html += '<section>' + (GROUPS[g] ? '<h4>' + GROUPS[g] + '</h4>' : '') + '<ul class="toc-list">';
      }
      html += '<li><a href="' + p.f + '"' + (p.f === file ? ' class="cur"' : '') + '><span class="n">' + (p.n || '·') + '</span><span>' + esc(p.t) + '</span>' +
        (visited[p.f] && p.f !== 'index.html' ? '<span class="ok" title="Прочитано">✓</span>' : '') + '</a></li>';
    });
    html += '</ul></section><section><h4>Закладки</h4><div id="bmList"></div></section>';
    toc.innerHTML = html;
    document.body.appendChild(toc);

    /* ---------- настройки ---------- */
    var set = document.createElement('aside');
    set.className = 'drawer right';
    set.setAttribute('aria-label', 'Настройки чтения');
    set.innerHTML =
      '<header><h3>Вид страницы</h3><button class="tbtn" data-close aria-label="Закрыть">' + ICON.x + '</button></header>' +
      '<section><h4>Тема</h4><div class="seg" data-k="theme">' +
      '<button class="tbtn" data-v="light"><span class="sw" style="background:#f7f3ea"></span>Светлая</button>' +
      '<button class="tbtn" data-v="sepia"><span class="sw" style="background:#f1e4c8"></span>Сепия</button>' +
      '<button class="tbtn" data-v="dark"><span class="sw" style="background:#16130f"></span>Ночь</button></div></section>' +
      '<section><h4>Размер шрифта: <span id="fsv"></span></h4><div class="seg">' +
      '<button class="tbtn" id="fsm" aria-label="Меньше">А−</button><button class="tbtn" id="fsr">Сброс</button><button class="tbtn" id="fsp" aria-label="Больше">А+</button></div></section>' +
      '<section><h4>Шрифт</h4><div class="seg" data-k="font">' +
      '<button class="tbtn" data-v="serif" style="font-family:\'PT Serif\',Georgia,serif">Антиква</button>' +
      '<button class="tbtn" data-v="sans">Гротеск</button></div></section>' +
      '<section><h4>Ширина строки</h4><div class="seg" data-k="width">' +
      '<button class="tbtn" data-v="narrow">Узкая</button><button class="tbtn" data-v="normal">Средняя</button><button class="tbtn" data-v="wide">Широкая</button></div></section>' +
      '<section><h4>Клавиши</h4><p class="empty" style="margin:0">← и → — предыдущий и следующий эпизод, Esc — закрыть панель. Позиция чтения сохраняется автоматически.</p></section>';
    document.body.appendChild(set);

    function syncSettings() {
      set.querySelectorAll('.seg[data-k]').forEach(function (seg) {
        var k = seg.getAttribute('data-k');
        seg.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-v') === S[k])); });
      });
      document.getElementById('fsv').textContent = S.fs + ' px';
    }
    set.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var seg = b.closest('.seg[data-k]');
      if (seg) { S[seg.getAttribute('data-k')] = b.getAttribute('data-v'); }
      else if (b.id === 'fsm') S.fs = Math.max(14, S.fs - 1);
      else if (b.id === 'fsp') S.fs = Math.min(30, S.fs + 1);
      else if (b.id === 'fsr') S.fs = 20;
      else return;
      store.set('settings', S); applySettings(); syncSettings();
    });
    syncSettings();

    function closeAll() { [toc, set].forEach(function (d) { d.classList.remove('on'); }); scrim.classList.remove('on'); }
    function open(d) { closeAll(); d.classList.add('on'); scrim.classList.add('on'); }
    document.getElementById('bTOC').onclick = function () { renderBM(); open(toc); };
    document.getElementById('bSet').onclick = function () { open(set); };
    scrim.onclick = closeAll;
    document.querySelectorAll('[data-close]').forEach(function (b) { b.onclick = closeAll; });

    /* ---------- закладки ---------- */
    function getBM() { return store.get('bookmarks', []); }
    function renderBM() {
      var list = getBM(), el = document.getElementById('bmList');
      if (!list.length) { el.innerHTML = '<p class="empty">Пока нет закладок. Нажмите на значок закладки вверху страницы.</p>'; return; }
      el.innerHTML = list.map(function (b, i) {
        var p = pageBy(b.f);
        return '<div class="bm-item"><a href="' + b.f + '#y=' + b.y + '">' + esc(p ? p.t : b.f) + '</a><small>' + b.pct + '%</small><button data-i="' + i + '" aria-label="Удалить">×</button></div>';
      }).join('');
      el.querySelectorAll('button').forEach(function (btn) {
        btn.onclick = function () { var l = getBM(); l.splice(+btn.getAttribute('data-i'), 1); store.set('bookmarks', l); renderBM(); syncBM(); };
      });
    }
    var bBM = document.getElementById('bBM');
    function syncBM() {
      if (!bBM) return;
      var has = getBM().some(function (b) { return b.f === file; });
      bBM.setAttribute('aria-pressed', String(has));
      bBM.innerHTML = has ? ICON.bmf : ICON.bm;
      bBM.title = has ? 'Убрать закладку' : 'Добавить закладку на этом месте';
    }
    if (bBM) {
      bBM.onclick = function () {
        var l = getBM().filter(function (b) { return b.f !== file; });
        var had = l.length !== getBM().length;
        if (!had) l.unshift({ f: file, y: Math.round(window.scrollY), pct: pct(), t: Date.now() });
        store.set('bookmarks', l); syncBM(); toast(had ? 'Закладка удалена' : 'Закладка добавлена');
      };
      syncBM();
    }

    /* ---------- прогресс и позиция ---------- */
    var prog = document.getElementById('prog');
    function pct() {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      return h > 0 ? Math.min(100, Math.round(window.scrollY / h * 100)) : 100;
    }
    var totop = document.createElement('button');
    totop.className = 'tbtn totop'; totop.innerHTML = ICON.up; totop.setAttribute('aria-label', 'Наверх');
    totop.onclick = function () { window.scrollTo(0, 0); };
    document.body.appendChild(totop);

    var saveT;
    function onScroll() {
      prog.style.width = pct() + '%';
      totop.classList.toggle('on', window.scrollY > 900);
      if (isReading) {
        clearTimeout(saveT);
        saveT = setTimeout(function () { store.set('last', { f: file, y: Math.round(window.scrollY), pct: pct(), t: Date.now() }); }, 300);
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true });

    // восстановление позиции
    var m = location.hash.match(/y=(\d+)/);
    var last = store.get('last', null);
    if (m) setTimeout(function () { window.scrollTo(0, +m[1]); }, 30);
    else if (isReading && last && last.f === file && last.y > 200 && !location.hash) {
      setTimeout(function () { window.scrollTo(0, last.y); toast('Вы вернулись к месту, где остановились'); }, 30);
    }
    onScroll();

    /* ---------- продолжить чтение (главная) ---------- */
    var res = document.getElementById('resume');
    if (res && last && pageBy(last.f)) {
      var lp = pageBy(last.f);
      res.innerHTML = 'Продолжить чтение: <a href="' + last.f + '#y=' + last.y + '">' + (lp.n ? 'Эпизод ' + lp.n + '. ' : '') + esc(lp.t) + '</a> <span style="color:var(--muted)">(' + last.pct + '%)</span>';
      res.classList.add('on');
    }
    document.querySelectorAll('.cards a[href]').forEach(function (a) {
      if (visited[a.getAttribute('href')]) {
        var d = document.createElement('span'); d.className = 'done'; d.textContent = '✓ прочитано';
        var box = a.querySelector('div'); (box || a).appendChild(d);
      }
    });

    /* ---------- клавиатура ---------- */
    document.addEventListener('keydown', function (e) {
      if (e.target.closest('input,textarea')) return;
      if (e.key === 'Escape') closeAll();
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      var a;
      if (e.key === 'ArrowLeft') a = document.querySelector('.pager .prev');
      if (e.key === 'ArrowRight') a = document.querySelector('.pager .next');
      if (a) location.href = a.getAttribute('href');
    });

    /* ---------- пояснения к терминам ---------- */
    var pop = null;
    function hidePop() { if (pop) { pop.remove(); pop = null; } }
    document.addEventListener('click', function (e) {
      var t = e.target.closest('.term');
      hidePop();
      if (!t) return;
      pop = document.createElement('div'); pop.className = 'pop'; pop.textContent = t.getAttribute('data-note');
      document.body.appendChild(pop);
      var r = t.getBoundingClientRect();
      var left = Math.max(8, Math.min(r.left + window.scrollX, window.scrollX + document.documentElement.clientWidth - pop.offsetWidth - 8));
      pop.style.left = left + 'px';
      pop.style.top = (r.bottom + window.scrollY + 6) + 'px';
      e.stopPropagation();
    });
    window.addEventListener('resize', hidePop);

    /* ---------- уведомления ---------- */
    var tEl;
    function toast(msg) {
      if (tEl) tEl.remove();
      tEl = document.createElement('div');
      tEl.textContent = msg;
      tEl.style.cssText = 'position:fixed;left:50%;bottom:1.4rem;transform:translateX(-50%);background:var(--ink);color:var(--bg);padding:.55rem 1rem;border-radius:999px;font:14px var(--ui);z-index:80;box-shadow:var(--shadow);transition:opacity .4s';
      document.body.appendChild(tEl);
      var me = tEl;
      setTimeout(function () { me.style.opacity = '0'; setTimeout(function () { me.remove(); }, 400); }, 2000);
    }
  });
})();
