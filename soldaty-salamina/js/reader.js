(function () {
  'use strict';

  var THEME_KEY = 'salamina_theme';
  var SIZE_KEY = 'salamina_font_size';
  var WIDTH_KEY = 'salamina_measure';
  var BOOKMARKS_KEY = 'salamina_bookmarks';
  var READ_KEY = 'salamina_read_pages';
  var LAST_PAGE_KEY = 'salamina_last_page';

  function getSaved(key, fallback) {
    try {
      var val = localStorage.getItem(key);
      return val !== null ? val : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function setSaved(key, val) {
    try {
      localStorage.setItem(key, val);
    } catch (e) {
      // Ignore storage errors in restricted modes
    }
  }

  function getJson(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function setJson(key, obj) {
    try {
      localStorage.setItem(key, JSON.stringify(obj));
    } catch (e) {
      // Ignore storage errors
    }
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    setSaved(THEME_KEY, theme);
    var btns = document.querySelectorAll('[data-theme-btn]');
    btns.forEach(function (btn) {
      var active = btn.getAttribute('data-theme-btn') === theme;
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      btn.classList.toggle('is-active', active);
    });
  }

  function applyFontSize(sizePx) {
    var clamped = Math.max(15, Math.min(23, Number(sizePx) || 18));
    document.documentElement.style.setProperty('--reader-font-size', clamped + 'px');
    setSaved(SIZE_KEY, String(clamped));
    var indicator = document.getElementById('fontSizeLabel');
    if (indicator) {
      indicator.textContent = clamped + ' px';
    }
  }

  function applyMeasure(mode) {
    var ch = mode === 'narrow' ? '58ch' : '68ch';
    document.documentElement.style.setProperty('--reader-measure', ch);
    setSaved(WIDTH_KEY, mode);
    var btns = document.querySelectorAll('[data-measure-btn]');
    btns.forEach(function (btn) {
      var active = btn.getAttribute('data-measure-btn') === mode;
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      btn.classList.toggle('is-active', active);
    });
  }

  // Apply stored preferences immediately
  applyTheme(getSaved(THEME_KEY, 'paper'));
  applyFontSize(getSaved(SIZE_KEY, '18'));
  applyMeasure(getSaved(WIDTH_KEY, 'standard'));

  document.addEventListener('DOMContentLoaded', function () {
    // Re-sync UI states once DOM is ready
    applyTheme(getSaved(THEME_KEY, 'paper'));
    applyFontSize(getSaved(SIZE_KEY, '18'));
    applyMeasure(getSaved(WIDTH_KEY, 'standard'));

    var currentPath = window.location.pathname;
    if (currentPath === '/' || currentPath === '') {
      currentPath = '/index.html';
    }

    // Track last visited chapter page
    var isChapterPage = document.body.getAttribute('data-page-type') === 'chapter';
    if (isChapterPage) {
      var pageTitle = document.body.getAttribute('data-page-title') || document.title;
      setJson(LAST_PAGE_KEY, { url: currentPath, title: pageTitle });

      var readList = getJson(READ_KEY, []);
      if (readList.indexOf(currentPath) === -1) {
        readList.push(currentPath);
        setJson(READ_KEY, readList);
      }
    }

    // Resume reading banner on index.html
    var resumeBanner = document.getElementById('resumeReadingBanner');
    var resumeLink = document.getElementById('resumeReadingLink');
    var resumeTitleEl = document.getElementById('resumeReadingTitle');
    if (resumeBanner && resumeLink) {
      var lastPage = getJson(LAST_PAGE_KEY, null);
      if (lastPage && lastPage.url && lastPage.url !== '/index.html') {
        resumeLink.setAttribute('href', lastPage.url);
        if (resumeTitleEl) {
          resumeTitleEl.textContent = lastPage.title;
        }
        resumeBanner.classList.add('is-visible');
      }
    }

    // Mark read chapters on index.html
    var readPages = getJson(READ_KEY, []);
    document.querySelectorAll('.chapter-link').forEach(function (link) {
      var href = link.getAttribute('href');
      if (readPages.indexOf(href) !== -1) {
        link.classList.add('is-read');
      }
    });

    // Update read count summary on index.html if present
    var progressCounter = document.getElementById('chaptersReadCounter');
    if (progressCounter) {
      var totalChapters = document.querySelectorAll('.chapter-link').length;
      var readCount = 0;
      document.querySelectorAll('.chapter-link').forEach(function (link) {
        if (readPages.indexOf(link.getAttribute('href')) !== -1) {
          readCount += 1;
        }
      });
      progressCounter.textContent = 'Прочитано разделов: ' + readCount + ' из ' + totalChapters;
    }

    // Theme controls
    document.querySelectorAll('[data-theme-btn]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyTheme(btn.getAttribute('data-theme-btn'));
      });
    });

    // Font size controls
    var decBtn = document.getElementById('fontDecBtn');
    var incBtn = document.getElementById('fontIncBtn');
    if (decBtn) {
      decBtn.addEventListener('click', function () {
        var cur = Number(getSaved(SIZE_KEY, '18'));
        applyFontSize(cur - 1);
      });
    }
    if (incBtn) {
      incBtn.addEventListener('click', function () {
        var cur = Number(getSaved(SIZE_KEY, '18'));
        applyFontSize(cur + 1);
      });
    }

    // Measure controls
    document.querySelectorAll('[data-measure-btn]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyMeasure(btn.getAttribute('data-measure-btn'));
      });
    });

    // Bookmark button
    var bookmarkBtn = document.getElementById('bookmarkToggleBtn');
    function refreshBookmarkBtn() {
      if (!bookmarkBtn) return;
      var list = getJson(BOOKMARKS_KEY, []);
      var exists = list.some(function (item) { return item.url === currentPath; });
      bookmarkBtn.setAttribute('aria-pressed', exists ? 'true' : 'false');
      bookmarkBtn.textContent = exists ? 'В закладках' : 'Сохранить закладку';
    }
    if (bookmarkBtn) {
      refreshBookmarkBtn();
      bookmarkBtn.addEventListener('click', function () {
        var list = getJson(BOOKMARKS_KEY, []);
        var idx = list.findIndex(function (item) { return item.url === currentPath; });
        if (idx >= 0) {
          list.splice(idx, 1);
        } else {
          list.push({
            url: currentPath,
            title: document.body.getAttribute('data-page-title') || document.title
          });
        }
        setJson(BOOKMARKS_KEY, list);
        refreshBookmarkBtn();
        renderBookmarksInModal();
      });
    }

    // Inline Footnote toggles
    document.querySelectorAll('[data-fn-target]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var targetId = btn.getAttribute('data-fn-target');
        var drawer = document.getElementById(targetId);
        if (!drawer) return;
        var isOpen = drawer.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
    });

    // Reading Progress Bar on scroll
    var progressFill = document.getElementById('readingProgressFill');
    if (progressFill) {
      function updateScrollProgress() {
        var docHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (docHeight <= 0) {
          progressFill.style.width = '100%';
          return;
        }
        var pct = Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100));
        progressFill.style.width = pct.toFixed(1) + '%';
      }
      window.addEventListener('scroll', updateScrollProgress, { passive: true });
      updateScrollProgress();
    }

    // Mobile Navigation Drawer
    var mobileMenuBtn = document.getElementById('mobileMenuBtn');
    var mobileDrawer = document.getElementById('mobileDrawer');
    if (mobileMenuBtn && mobileDrawer) {
      mobileMenuBtn.addEventListener('click', function () {
        var open = mobileDrawer.classList.toggle('is-open');
        mobileMenuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
        mobileMenuBtn.textContent = open ? 'Закрыть' : 'Содержание';
      });
    }

    // Search & Bookmarks Modal
    var searchOpenBtn = document.getElementById('openSearchBtn');
    var searchBackdrop = document.getElementById('searchModalBackdrop');
    var searchCloseBtn = document.getElementById('closeSearchBtn');
    var searchInput = document.getElementById('siteSearchInput');
    var searchResults = document.getElementById('siteSearchResults');
    var bookmarksContainer = document.getElementById('savedBookmarksList');

    function renderBookmarksInModal() {
      if (!bookmarksContainer) return;
      var list = getJson(BOOKMARKS_KEY, []);
      if (!list.length) {
        bookmarksContainer.innerHTML = '<p style="font-size:0.86rem;color:var(--text-muted);margin:0;">Закладок пока нет. Откройте любую главу и нажмите «Сохранить закладку».</p>';
        return;
      }
      bookmarksContainer.innerHTML = list.map(function (b) {
        return '<a class="search-result-item" href="' + b.url + '">' +
          '<div class="search-result-title">' + b.title + '</div>' +
          '<div class="search-result-snippet">Перейти к сохранённому разделу</div>' +
          '</a>';
      }).join('');
    }

    function renderSearchResults(query) {
      if (!searchResults || !window.SALAMINA_PAGES) return;
      var q = (query || '').trim().toLowerCase();
      var items = window.SALAMINA_PAGES.filter(function (page) {
        if (!q) return true;
        return (
          page.title.toLowerCase().indexOf(q) !== -1 ||
          page.section.toLowerCase().indexOf(q) !== -1 ||
          page.keywords.toLowerCase().indexOf(q) !== -1 ||
          page.excerpt.toLowerCase().indexOf(q) !== -1
        );
      });
      if (!items.length) {
        searchResults.innerHTML = '<p style="font-size:0.9rem;color:var(--text-muted);margin:8px 0;">По вашему запросу разделы не найдены.</p>';
        return;
      }
      searchResults.innerHTML = items.map(function (page) {
        return '<a class="search-result-item" href="' + page.url + '">' +
          '<div class="search-result-title">' + page.title + '</div>' +
          '<div class="search-result-snippet">' + page.section + ' · ' + page.excerpt + '</div>' +
          '</a>';
      }).join('');
    }

    function openSearchModal() {
      if (!searchBackdrop) return;
      searchBackdrop.classList.add('is-open');
      renderBookmarksInModal();
      renderSearchResults(searchInput ? searchInput.value : '');
      if (searchInput) {
        setTimeout(function () { searchInput.focus(); }, 30);
      }
    }

    function closeSearchModal() {
      if (!searchBackdrop) return;
      searchBackdrop.classList.remove('is-open');
    }

    if (searchOpenBtn) {
      searchOpenBtn.addEventListener('click', openSearchModal);
    }
    if (searchCloseBtn) {
      searchCloseBtn.addEventListener('click', closeSearchModal);
    }
    if (searchBackdrop) {
      searchBackdrop.addEventListener('click', function (e) {
        if (e.target === searchBackdrop) {
          closeSearchModal();
        }
      });
    }
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        renderSearchResults(searchInput.value);
      });
    }

    // Keyboard shortcuts: Left/Right arrows between chapters, Escape closes modal, / opens search
    document.addEventListener('keydown', function (e) {
      var tag = document.activeElement ? document.activeElement.tagName.toLowerCase() : '';
      var isTyping = tag === 'input' || tag === 'textarea';
      if (e.key === 'Escape') {
        closeSearchModal();
        return;
      }
      if (isTyping) return;

      if (e.key === '/' || (e.key.toLowerCase() === 'k' && (e.ctrlKey || e.metaKey))) {
        e.preventDefault();
        openSearchModal();
        return;
      }
      if (e.key === 'ArrowLeft') {
        var prevLink = document.querySelector('[data-pager="prev"]');
        if (prevLink) {
          window.location.href = prevLink.getAttribute('href');
        }
      } else if (e.key === 'ArrowRight') {
        var nextLink = document.querySelector('[data-pager="next"]');
        if (nextLink) {
          window.location.href = nextLink.getAttribute('href');
        }
      }
    });

    // Interactive filters on Characters / Chronology / Glossary
    document.querySelectorAll('[data-filter-group]').forEach(function (group) {
      var targetSelector = group.getAttribute('data-filter-group');
      var buttons = group.querySelectorAll('[data-filter-value]');
      buttons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var val = btn.getAttribute('data-filter-value');
          buttons.forEach(function (b) { b.classList.remove('is-active'); });
          btn.classList.add('is-active');
          document.querySelectorAll(targetSelector).forEach(function (item) {
            if (val === 'all') {
              item.classList.remove('is-hidden');
            } else {
              var cats = (item.getAttribute('data-category') || '').split(',');
              item.classList.toggle('is-hidden', cats.indexOf(val) === -1);
            }
          });
        });
      });
    });

    // Interactive Geography selector
    var geoButtons = document.querySelectorAll('[data-geo-id]');
    var geoPanels = document.querySelectorAll('[data-geo-panel]');
    if (geoButtons.length && geoPanels.length) {
      geoButtons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-geo-id');
          geoButtons.forEach(function (b) { b.classList.remove('is-active'); });
          btn.classList.add('is-active');
          geoPanels.forEach(function (panel) {
            panel.style.display = panel.getAttribute('data-geo-panel') === id ? 'block' : 'none';
          });
        });
      });
    }
  });
})();
