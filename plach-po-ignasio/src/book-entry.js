/* ==========================================================================
   Точка входа издания (чистый JS): нативная многостраничность + автономный
   резервный загрузчик для изолированного предпросмотра одного файла
   ========================================================================== */
import './reader-core.js';
import fallbackPages from './fallback-pages.json';

(function () {
  'use strict';

  var protocol = window.location.protocol;
  if (protocol === 'file:') {
    /* При открытии с диска браузер переходит между .html файлами напрямую */
    return;
  }

  var initialIndexDoc = {
    title: document.title,
    page: 'index',
    header: document.querySelector('.site-header') ? document.querySelector('.site-header').outerHTML : '',
    main: document.querySelector('#main-content') ? document.querySelector('#main-content').outerHTML : '',
    footer: document.querySelector('.site-footer') ? document.querySelector('.site-footer').outerHTML : ''
  };

  var isIsolatedSandbox = protocol === 'about:' || protocol === 'blob:' || protocol === 'data:';
  var probeDone = isIsolatedSandbox;
  var useFallback = isIsolatedSandbox;

  var probePromise = isIsolatedSandbox
    ? Promise.resolve(true)
    : fetch('cogida.html', { cache: 'no-store' })
        .then(function (res) {
          if (!res.ok) return true;
          return res.text().then(function (txt) {
            return txt.indexOf('data-page="cogida"') === -1;
          });
        })
        .catch(function () {
          return true;
        })
        .then(function (needsFallback) {
          useFallback = needsFallback;
          probeDone = true;
          if (useFallback) {
            restoreFromHash();
          }
          return useFallback;
        });

  function normalizeHref(rawHref) {
    if (!rawHref) return null;
    var clean = rawHref.split('#')[0].split('?')[0].replace(/^\.\//, '').replace(/^\//, '');
    if (clean === '' || clean === 'index.html') return 'index.html';
    if (Object.prototype.hasOwnProperty.call(fallbackPages, clean)) return clean;
    return null;
  }

  function renderFallbackPage(fileName, pushHash) {
    var targetHeaderHtml = '';
    var targetMainHtml = '';
    var targetFooterHtml = '';
    var targetTitle = initialIndexDoc.title;
    var targetPageId = 'index';

    if (fileName === 'index.html') {
      targetHeaderHtml = initialIndexDoc.header;
      targetMainHtml = initialIndexDoc.main;
      targetFooterHtml = initialIndexDoc.footer;
      targetTitle = initialIndexDoc.title;
      targetPageId = 'index';
    } else {
      var html = fallbackPages[fileName];
      if (!html) return false;
      var parser = new DOMParser();
      var doc = parser.parseFromString(html, 'text/html');
      var h = doc.querySelector('.site-header');
      var m = doc.querySelector('#main-content');
      var f = doc.querySelector('.site-footer');
      if (!m) return false;
      targetHeaderHtml = h ? h.outerHTML : initialIndexDoc.header;
      targetMainHtml = m.outerHTML;
      targetFooterHtml = f ? f.outerHTML : initialIndexDoc.footer;
      targetTitle = doc.title || initialIndexDoc.title;
      targetPageId = (doc.body && doc.body.getAttribute('data-page')) || fileName.replace('.html', '');
    }

    var curHeader = document.querySelector('.site-header');
    var curMain = document.querySelector('#main-content');
    var curFooter = document.querySelector('.site-footer');

    if (curHeader && targetHeaderHtml) curHeader.outerHTML = targetHeaderHtml;
    if (curMain && targetMainHtml) curMain.outerHTML = targetMainHtml;
    if (curFooter && targetFooterHtml) curFooter.outerHTML = targetFooterHtml;

    document.title = targetTitle;
    document.body.setAttribute('data-page', targetPageId);

    if (pushHash) {
      var nextHash = fileName === 'index.html' ? '#index.html' : '#' + fileName;
      if (window.location.hash !== nextHash) {
        try {
          window.location.hash = nextHash;
        } catch (e) {
          /* ignore in restricted iframe */
        }
      }
    }

    window.scrollTo(0, 0);
    if (window.LorcaReader && typeof window.LorcaReader.init === 'function') {
      window.LorcaReader.init();
    }
    return true;
  }

  function restoreFromHash() {
    var h = (window.location.hash || '').replace(/^#/, '');
    if (!h) return;
    var target = normalizeHref(h);
    if (target) {
      renderFallbackPage(target, false);
    }
  }

  function extractQueryParam(rawHref) {
    var idx = rawHref ? rawHref.indexOf('?') : -1;
    if (idx === -1) return '';
    try {
      var qs = rawHref.slice(idx + 1).split('#')[0];
      return new URLSearchParams(qs).get('q') || '';
    } catch (e) {
      return '';
    }
  }

  window.__lorcaNavigate = function (rawHref) {
    var fileName = normalizeHref(rawHref);
    if (!fileName) {
      window.location.href = rawHref;
      return;
    }
    var pendingQ = extractQueryParam(rawHref);
    if (probeDone) {
      if (useFallback) {
        window.__lorcaPendingQuery = pendingQ;
        renderFallbackPage(fileName, true);
      } else {
        window.location.href = rawHref;
      }
      return;
    }
    probePromise.then(function (needsFallback) {
      if (needsFallback) {
        window.__lorcaPendingQuery = pendingQ;
        renderFallbackPage(fileName, true);
      } else {
        window.location.href = rawHref;
      }
    });
  };

  document.addEventListener('click', function (ev) {
    if (ev.defaultPrevented || ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) {
      return;
    }
    var link = ev.target && ev.target.closest ? ev.target.closest('a[href]') : null;
    if (!link) return;

    var rawHref = link.getAttribute('href');
    if (!rawHref || rawHref.charAt(0) === '#' || /^https?:|^mailto:|^tel:/i.test(rawHref)) {
      return;
    }

    var fileName = normalizeHref(rawHref);
    if (!fileName) return;

    /* Если уже известно, что сервер отдаёт отдельные .html — не перехватываем клик */
    if (probeDone && !useFallback) {
      return;
    }

    ev.preventDefault();
    window.__lorcaNavigate(rawHref);
  });

  window.addEventListener('hashchange', function () {
    if (useFallback) {
      restoreFromHash();
    }
  });

  if (isIsolatedSandbox) {
    restoreFromHash();
  }
})();
