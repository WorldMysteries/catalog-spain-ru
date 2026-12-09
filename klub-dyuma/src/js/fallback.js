/* Клуб Дюма — запасной режим «всё в одном файле».
   Если страницы открыты на обычном хостинге, ссылки ведут себя как обычные ссылки.
   Если файл открыт отдельно (index.html с диска или из архива), главы подгружаются
   из встроенных копий — так издание остаётся читаемым без сервера. */
(function (w) {
  'use strict';
  var KD = w.KD, doc = document;
  if (!KD || !KD.EMBED || !KD.EMBED.pages) return;

  var pages = KD.EMBED.pages;
  var mode = null;            // null — неизвестно, 'static' — есть сервер, 'embedded' — встроенный режим
  var current = 'index.html';

  function resolve(href, base) {
    try {
      var u = new URL(href, 'https://kd.invalid/' + (base || current));
      return { path: u.pathname.replace(/^\//, '') || 'index.html', hash: u.hash };
    } catch (e) { return null; }
  }

  /* Проверяем, что рядом действительно лежит запрошенная страница, а не заглушка хостинга */
  function probe(path) {
    if (typeof w.fetch !== 'function') return Promise.resolve(false);
    var ctl = typeof AbortController === 'function' ? new AbortController() : null;
    var timer = ctl ? setTimeout(function () { ctl.abort(); }, 3000) : null;
    var marker = 'name="kd-page" content="' + path.replace(/\.html$/, '') + '"';
    return w.fetch(path, { method: 'GET', cache: 'no-cache', signal: ctl ? ctl.signal : undefined })
      .then(function (res) {
        if (timer) clearTimeout(timer);
        if (!res || !res.ok || !/html/i.test(res.headers.get('content-type') || '')) return false;
        return res.text().then(function (text) { return text.indexOf(marker) > -1; });
      })
      .catch(function () { if (timer) clearTimeout(timer); return false; });
  }

  function setHash(value) {
    var want = '#' + value;
    if (w.location.hash === want) return;
    try { w.location.hash = value; } catch (e) {}
  }

  function scrollToHash(hash) {
    var target = hash ? doc.getElementById(hash.slice(1)) : null;
    if (target) target.scrollIntoView();
    else w.scrollTo(0, 0);
  }

  function render(path, hash) {
    var p = pages[path];
    if (!p) return;
    current = path;
    var b = doc.body;
    b.className = p.bodyClass || '';
    b.setAttribute('data-page', p.page || '');
    if (p.id) b.setAttribute('data-id', p.id); else b.removeAttribute('data-id');
    b.innerHTML = p.body;
    doc.title = p.title;
    setHash(path + (hash || ''));
    if (KD.reader) KD.reader.skipRestore = !!hash;
    KD.boot.run();
    if (hash) scrollToHash(hash); else w.scrollTo(0, 0);
    b.classList.add('is-entering');
    setTimeout(function () { b.classList.remove('is-entering'); }, 360);
  }

  function go(path, hash) {
    if (!pages[path]) { w.location.href = path + (hash || ''); return; }
    if (path === current) { setHash(path + (hash || '')); scrollToHash(hash); return; }
    if (mode === 'embedded') { render(path, hash); return; }
    if (mode === 'static') { w.location.href = path + (hash || ''); return; }
    probe(path).then(function (ok) {
      if (ok) { mode = 'static'; w.location.href = path + (hash || ''); }
      else { mode = 'embedded'; render(path, hash); }
    });
  }

  /* Клавиши и свайпы тоже должны работать во встроенном режиме */
  KD.navigate = function (href) {
    var r = resolve(href);
    if (r && pages[r.path]) go(r.path, r.hash);
    else w.location.href = href;
  };

  function onClick(e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    if (a.target === '_blank' || a.hasAttribute('download')) return;
    var raw = a.getAttribute('href');
    if (!raw || /^(https?:|mailto:|tel:|data:|javascript:)/i.test(raw)) return;
    var r = resolve(raw);
    if (!r || !pages[r.path]) return;
    e.preventDefault();
    go(r.path, r.hash);
  }

  function onHash() {
    var raw = w.location.hash.slice(1);
    if (!raw) {
      if (mode === 'embedded' && current !== 'index.html') render('index.html');
      return;
    }
    var parts = raw.split('#'), path = parts[0], anchor = parts[1] ? '#' + parts[1] : '';
    if (!pages[path]) return;
    if (mode === 'embedded') {
      if (path === current) { if (anchor) scrollToHash(anchor); } else render(path, anchor);
    } else if (mode === null) {
      go(path, anchor);
    }
  }

  doc.addEventListener('click', onClick);
  w.addEventListener('hashchange', onHash);
  if (w.location.hash.length > 1) onHash();
})(window);
