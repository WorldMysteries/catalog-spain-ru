(function () {
  'use strict';

  const storage = {
    get(key) { try { return localStorage.getItem(key); } catch (_) { return null; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch (_) {} }
  };
  const body = document.body;
  const settings = document.getElementById('settings-panel');
  const settingsButton = document.querySelector('.settings-toggle');
  const themes = ['paper', 'sepia', 'night'];
  const currentTheme = themes.includes(storage.get('soledades-theme')) ? storage.get('soledades-theme') : 'paper';
  let fontSize = Math.max(16, Math.min(24, Number(storage.get('soledades-size')) || 18));

  function applyPreferences() {
    document.documentElement.style.setProperty('--reader-size', fontSize + 'px');
    const sizeValue = document.getElementById('size-value');
    if (sizeValue) sizeValue.textContent = fontSize + ' px';
    document.querySelectorAll('[data-theme]').forEach(button => {
      if (button.tagName === 'BUTTON') button.classList.toggle('active', button.dataset.theme === body.dataset.theme);
    });
  }
  body.dataset.theme = currentTheme;
  applyPreferences();

  function closeSettings() { settings.hidden = true; settingsButton.setAttribute('aria-expanded', 'false'); }
  settingsButton.addEventListener('click', () => {
    settings.hidden = !settings.hidden;
    settingsButton.setAttribute('aria-expanded', String(!settings.hidden));
  });
  settings.querySelector('.panel-close').addEventListener('click', closeSettings);
  document.addEventListener('click', event => {
    if (!settings.hidden && !settings.contains(event.target) && !settingsButton.contains(event.target)) closeSettings();
  });
  settings.querySelectorAll('[data-size]').forEach(button => button.addEventListener('click', () => {
    fontSize = Math.max(16, Math.min(24, fontSize + (button.dataset.size === 'up' ? 1 : -1)));
    storage.set('soledades-size', String(fontSize));
    applyPreferences();
  }));
  settings.querySelectorAll('[data-theme]').forEach(button => button.addEventListener('click', () => {
    body.dataset.theme = button.dataset.theme;
    storage.set('soledades-theme', button.dataset.theme);
    settings.querySelectorAll('[data-theme]').forEach(swatch => swatch.classList.toggle('active', swatch === button));
  }));

  const chapter = body.dataset.chapter;
  if (chapter) {
    const path = location.pathname;
    storage.set('soledades-last', path);
    const bookmark = document.querySelector('.bookmark-button');
    const key = 'soledades-bookmark-' + chapter;
    if (bookmark) {
      function updateBookmark() {
        const saved = storage.get(key) === 'true';
        bookmark.classList.toggle('is-saved', saved);
        bookmark.setAttribute('aria-label', saved ? 'Убрать закладку' : 'Добавить закладку');
        bookmark.title = saved ? 'Убрать закладку' : 'Добавить закладку';
        bookmark.querySelector('svg').setAttribute('fill', saved ? 'currentColor' : 'none');
      }
      updateBookmark();
      bookmark.addEventListener('click', () => { storage.set(key, String(storage.get(key) !== 'true')); updateBookmark(); });
    }
    const menus = document.querySelectorAll('.mobile-menu-button');
    const sidebar = document.querySelector('.reader-sidebar');
    if (menus.length && sidebar) {
      menus.forEach(menu => menu.addEventListener('click', () => {
        const open = sidebar.classList.toggle('is-open');
        menus.forEach(button => button.setAttribute('aria-expanded', String(open)));
      }));
      document.addEventListener('click', event => {
        if (sidebar.classList.contains('is-open') && !sidebar.contains(event.target) && !Array.from(menus).some(menu => menu.contains(event.target))) {
          sidebar.classList.remove('is-open'); menus.forEach(button => button.setAttribute('aria-expanded', 'false'));
        }
      });
    }
  } else {
    const continueLink = document.getElementById('continue-link');
    const last = storage.get('soledades-last');
    if (continueLink && last && /\/chapters\/[a-z-]+\.html$/.test(last)) {
      continueLink.href = last;
      continueLink.hidden = false;
    }
  }

  let ticking = false;
  function updateProgress() {
    const scrollable = document.documentElement.scrollHeight - innerHeight;
    const amount = scrollable > 0 ? Math.min(100, Math.max(0, scrollY / scrollable * 100)) : 0;
    document.querySelector('.reading-progress span').style.width = amount + '%';
    ticking = false;
  }
  addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(updateProgress); ticking = true; } }, { passive: true });
  addEventListener('resize', updateProgress);
  updateProgress();
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      closeSettings();
      const sidebar = document.querySelector('.reader-sidebar');
      if (sidebar) sidebar.classList.remove('is-open');
    }
  });
})();