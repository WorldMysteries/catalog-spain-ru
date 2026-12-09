(function () {
  'use strict';

  var STORAGE_KEYS = {
    theme: 'bodas_theme',
    fontSize: 'bodas_font_size',
    lineHeight: 'bodas_line_height',
    lastRead: 'bodas_last_read',
    readScenes: 'bodas_read_scenes'
  };

  var DEFAULTS = {
    theme: 'paper',
    fontSize: 18,
    lineHeight: 1.78
  };

  var FONT_SIZES = [16, 18, 20, 22];

  function safeGet(key, fallback) {
    try {
      var v = localStorage.getItem(key);
      return v !== null ? v : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function safeSet(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (_) {
      /* ignore storage errors */
    }
  }

  function safeGetJSON(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function applyPreferences() {
    var theme = safeGet(STORAGE_KEYS.theme, DEFAULTS.theme);
    var fontSize = parseInt(safeGet(STORAGE_KEYS.fontSize, String(DEFAULTS.fontSize)), 10);
    var lineHeight = parseFloat(safeGet(STORAGE_KEYS.lineHeight, String(DEFAULTS.lineHeight)));

    if (['paper', 'sepia', 'night'].indexOf(theme) === -1) theme = DEFAULTS.theme;
    if (isNaN(fontSize) || fontSize < 15 || fontSize > 24) fontSize = DEFAULTS.fontSize;
    if (isNaN(lineHeight) || lineHeight < 1.4 || lineHeight > 2.2) lineHeight = DEFAULTS.lineHeight;

    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.style.setProperty('--reader-font-size', fontSize + 'px');
    document.documentElement.style.setProperty('--reader-line-height', String(lineHeight));

    syncControlStates(theme, fontSize, lineHeight);
  }

  function syncControlStates(theme, fontSize, lineHeight) {
    var themeBtns = document.querySelectorAll('[data-set-theme]');
    themeBtns.forEach(function (btn) {
      var isActive = btn.getAttribute('data-set-theme') === theme;
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      if (isActive) {
        btn.classList.add('ring-2', 'ring-[var(--accent)]', 'font-semibold');
      } else {
        btn.classList.remove('ring-2', 'ring-[var(--accent)]', 'font-semibold');
      }
    });

    var sizeBtns = document.querySelectorAll('[data-set-size]');
    sizeBtns.forEach(function (btn) {
      var val = parseInt(btn.getAttribute('data-set-size'), 10);
      var isActive = val === fontSize;
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      if (isActive) {
        btn.classList.add('bg-[var(--accent)]', 'text-white');
        btn.classList.remove('text-[var(--text-secondary)]');
      } else {
        btn.classList.remove('bg-[var(--accent)]', 'text-white');
        btn.classList.add('text-[var(--text-secondary)]');
      }
    });

    var lhBtns = document.querySelectorAll('[data-set-lh]');
    lhBtns.forEach(function (btn) {
      var val = parseFloat(btn.getAttribute('data-set-lh'));
      var isActive = Math.abs(val - lineHeight) < 0.05;
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      if (isActive) {
        btn.classList.add('bg-[var(--accent)]', 'text-white');
        btn.classList.remove('text-[var(--text-secondary)]');
      } else {
        btn.classList.remove('bg-[var(--accent)]', 'text-white');
        btn.classList.add('text-[var(--text-secondary)]');
      }
    });
  }

  function initSettingsPanel() {
    var panel = document.getElementById('reader-settings-panel');
    var openBtns = document.querySelectorAll('[data-open-settings]');
    var closeBtns = document.querySelectorAll('[data-close-settings]');

    if (!panel) return;

    function openPanel() {
      panel.classList.remove('hidden');
      panel.setAttribute('aria-hidden', 'false');
      var firstFocusable = panel.querySelector('button');
      if (firstFocusable) firstFocusable.focus();
    }

    function closePanel() {
      panel.classList.add('hidden');
      panel.setAttribute('aria-hidden', 'true');
    }

    openBtns.forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        if (panel.classList.contains('hidden')) {
          openPanel();
        } else {
          closePanel();
        }
      });
    });

    closeBtns.forEach(function (btn) {
      btn.addEventListener('click', closePanel);
    });

    document.addEventListener('click', function (e) {
      if (!panel.classList.contains('hidden') && !panel.contains(e.target)) {
        var clickedTrigger = false;
        openBtns.forEach(function (btn) {
          if (btn.contains(e.target)) clickedTrigger = true;
        });
        if (!clickedTrigger) closePanel();
      }
    });

    panel.querySelectorAll('[data-set-theme]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        safeSet(STORAGE_KEYS.theme, btn.getAttribute('data-set-theme'));
        applyPreferences();
      });
    });

    panel.querySelectorAll('[data-set-size]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        safeSet(STORAGE_KEYS.fontSize, btn.getAttribute('data-set-size'));
        applyPreferences();
      });
    });

    panel.querySelectorAll('[data-set-lh]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        safeSet(STORAGE_KEYS.lineHeight, btn.getAttribute('data-set-lh'));
        applyPreferences();
      });
    });

    var resetBtn = panel.querySelector('[data-reset-reader]');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        safeSet(STORAGE_KEYS.theme, DEFAULTS.theme);
        safeSet(STORAGE_KEYS.fontSize, String(DEFAULTS.fontSize));
        safeSet(STORAGE_KEYS.lineHeight, String(DEFAULTS.lineHeight));
        applyPreferences();
      });
    }
  }

  function initDrawers() {
    var tocDrawer = document.getElementById('toc-drawer');
    var openTocBtns = document.querySelectorAll('[data-open-toc]');
    var closeTocBtns = document.querySelectorAll('[data-close-toc]');

    if (tocDrawer) {
      var openToc = function () {
        tocDrawer.classList.remove('hidden');
        tocDrawer.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
      };

      var closeToc = function () {
        tocDrawer.classList.add('hidden');
        tocDrawer.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
      };

      openTocBtns.forEach(function (btn) {
        btn.addEventListener('click', openToc);
      });

      closeTocBtns.forEach(function (btn) {
        btn.addEventListener('click', closeToc);
      });

      tocDrawer.addEventListener('click', function (e) {
        if (e.target === tocDrawer) closeToc();
      });
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        var settingsPanel = document.getElementById('reader-settings-panel');
        if (settingsPanel && !settingsPanel.classList.contains('hidden')) {
          settingsPanel.classList.add('hidden');
          settingsPanel.setAttribute('aria-hidden', 'true');
        }
        if (tocDrawer && !tocDrawer.classList.contains('hidden')) {
          tocDrawer.classList.add('hidden');
          tocDrawer.setAttribute('aria-hidden', 'true');
          document.body.style.overflow = '';
        }
      }
    });
  }

  function initReadingProgressAndBookmark() {
    var bar = document.getElementById('reading-progress-bar');
    var sceneMeta = document.body.getAttribute('data-scene-id');
    var sceneTitle = document.body.getAttribute('data-scene-title');
    var sceneSubtitle = document.body.getAttribute('data-scene-subtitle');
    var currentFile = window.location.pathname.split('/').pop() || 'index.html';

    // Restore scroll if returning via resume banner
    if (window.location.search.indexOf('resume=1') !== -1) {
      var saved = safeGetJSON(STORAGE_KEYS.lastRead, null);
      if (saved && saved.url === currentFile && typeof saved.scrollRatio === 'number' && saved.scrollRatio > 0.05) {
        window.setTimeout(function () {
          var maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
          window.scrollTo({ top: Math.round(maxScroll * saved.scrollRatio), behavior: 'smooth' });
        }, 120);
      }
    }

    var saveTimer = null;

    function updateProgress() {
      var scrollTop = window.scrollY || document.documentElement.scrollTop;
      var maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      var ratio = Math.min(1, Math.max(0, scrollTop / maxScroll));

      if (bar) {
        bar.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
      }

      if (sceneMeta) {
        if (saveTimer) window.clearTimeout(saveTimer);
        saveTimer = window.setTimeout(function () {
          safeSet(
            STORAGE_KEYS.lastRead,
            JSON.stringify({
              id: sceneMeta,
              url: currentFile,
              title: sceneTitle || document.title,
              subtitle: sceneSubtitle || '',
              scrollRatio: ratio,
              updatedAt: Date.now()
            })
          );

          if (ratio >= 0.65) {
            var readList = safeGetJSON(STORAGE_KEYS.readScenes, []);
            if (readList.indexOf(currentFile) === -1) {
              readList.push(currentFile);
              safeSet(STORAGE_KEYS.readScenes, JSON.stringify(readList));
              markReadLinks();
            }
          }
        }, 250);
      }
    }

    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();

    // Save immediately on entering a scene if none saved yet or switching scenes
    if (sceneMeta) {
      var existing = safeGetJSON(STORAGE_KEYS.lastRead, null);
      if (!existing || existing.url !== currentFile) {
        safeSet(
          STORAGE_KEYS.lastRead,
          JSON.stringify({
            id: sceneMeta,
            url: currentFile,
            title: sceneTitle || document.title,
            subtitle: sceneSubtitle || '',
            scrollRatio: 0,
            updatedAt: Date.now()
          })
        );
      }
    }
  }

  function markReadLinks() {
    var readList = safeGetJSON(STORAGE_KEYS.readScenes, []);
    document.querySelectorAll('[data-scene-link]').forEach(function (el) {
      var href = el.getAttribute('href');
      if (readList.indexOf(href) !== -1) {
        var badge = el.querySelector('[data-read-status]');
        if (badge) {
          badge.textContent = 'Прочитано';
          badge.classList.remove('hidden');
        }
      }
    });
  }

  function initResumeBanner() {
    var banner = document.getElementById('resume-reading-banner');
    if (!banner) return;

    var saved = safeGetJSON(STORAGE_KEYS.lastRead, null);
    if (!saved || !saved.url) return;

    var titleEl = banner.querySelector('[data-resume-title]');
    var subEl = banner.querySelector('[data-resume-subtitle]');
    var linkEl = banner.querySelector('[data-resume-link]');
    var pctEl = banner.querySelector('[data-resume-percent]');

    if (titleEl) titleEl.textContent = saved.title;
    if (subEl) subEl.textContent = saved.subtitle || 'Закладка сохранена автоматически';
    if (linkEl) linkEl.setAttribute('href', saved.url + '?resume=1');
    if (pctEl) {
      var pct = Math.min(100, Math.max(1, Math.round((saved.scrollRatio || 0) * 100)));
      pctEl.textContent = pct > 3 ? 'Прочитано ' + pct + '%' : 'Начато чтение';
    }

    banner.classList.remove('hidden');
  }

  function initSpeakerSpotlight() {
    var buttons = document.querySelectorAll('[data-spotlight-speaker]');
    var blocks = document.querySelectorAll('.speech-block[data-speaker]');
    var clearBtn = document.querySelector('[data-spotlight-clear]');

    if (!buttons.length || !blocks.length) return;

    var activeSpeaker = null;

    function updateSpotlight(speaker) {
      activeSpeaker = speaker;
      buttons.forEach(function (btn) {
        var name = btn.getAttribute('data-spotlight-speaker');
        var selected = name === activeSpeaker;
        btn.setAttribute('aria-pressed', selected ? 'true' : 'false');
        if (selected) {
          btn.classList.add('bg-[var(--accent)]', 'text-white', 'border-[var(--accent)]');
          btn.classList.remove('text-[var(--text-secondary)]', 'border-[var(--border-strong)]');
        } else {
          btn.classList.remove('bg-[var(--accent)]', 'text-white', 'border-[var(--accent)]');
          btn.classList.add('text-[var(--text-secondary)]', 'border-[var(--border-strong)]');
        }
      });

      if (clearBtn) {
        clearBtn.classList.toggle('hidden', !activeSpeaker);
      }

      blocks.forEach(function (block) {
        if (!activeSpeaker) {
          block.classList.remove('is-dimmed', 'is-spotlight');
        } else if (block.getAttribute('data-speaker') === activeSpeaker) {
          block.classList.remove('is-dimmed');
          block.classList.add('is-spotlight');
        } else {
          block.classList.add('is-dimmed');
          block.classList.remove('is-spotlight');
        }
      });
    }

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var name = btn.getAttribute('data-spotlight-speaker');
        updateSpotlight(activeSpeaker === name ? null : name);
      });
    });

    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        updateSpotlight(null);
      });
    }
  }

  function initMarginNotes() {
    var refs = document.querySelectorAll('.note-ref[data-note]');
    if (!refs.length) return;

    refs.forEach(function (ref) {
      ref.addEventListener('click', function (e) {
        e.preventDefault();
        var noteId = ref.getAttribute('data-note');
        var noteCard = document.getElementById(noteId);
        if (!noteCard) return;

        // Desktop: highlight and scroll into view if margin rail visible
        if (window.innerWidth >= 1024) {
          document.querySelectorAll('.margin-note-card').forEach(function (c) {
            c.classList.remove('is-active');
          });
          noteCard.classList.add('is-active');
          noteCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
          return;
        }

        // Mobile / Tablet: toggle clean inline note directly below the speech block
        var parentBlock = ref.closest('.speech-block, .stage-direction, p');
        if (!parentBlock) return;
        var existingInline = parentBlock.nextElementSibling;
        if (existingInline && existingInline.getAttribute('data-inline-note') === noteId) {
          existingInline.remove();
          return;
        }

        document.querySelectorAll('[data-inline-note]').forEach(function (el) {
          el.remove();
        });

        var box = document.createElement('div');
        box.setAttribute('data-inline-note', noteId);
        box.className = 'my-3 p-4 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-sm leading-relaxed text-[var(--text-secondary)] font-ui';
        box.innerHTML = noteCard.innerHTML;
        parentBlock.parentNode.insertBefore(box, parentBlock.nextSibling);
      });
    });
  }

  function initKeyboardPagination() {
    var prevLink = document.querySelector('[data-prev-page]');
    var nextLink = document.querySelector('[data-next-page]');

    document.addEventListener('keydown', function (e) {
      var tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key === 'ArrowLeft' && prevLink) {
        window.location.href = prevLink.getAttribute('href');
      } else if (e.key === 'ArrowRight' && nextLink) {
        window.location.href = nextLink.getAttribute('href');
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    applyPreferences();
    initSettingsPanel();
    initDrawers();
    initReadingProgressAndBookmark();
    markReadLinks();
    initResumeBanner();
    initSpeakerSpotlight();
    initMarginNotes();
    initKeyboardPagination();
  });
})();
