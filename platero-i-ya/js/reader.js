/* Настройки читалки: размер шрифта, тёмная тема, полоска прогресса */
(function () {
  var root = document.documentElement;
  var KEY_FS = 'platero-fs';
  var KEY_THEME = 'platero-theme';
  var MIN = 15, MAX = 26, STEP = 1, DEFAULT = 19;

  function getFs() {
    var v = parseInt(localStorage.getItem(KEY_FS), 10);
    return isNaN(v) ? DEFAULT : v;
  }

  function setFs(v) {
    v = Math.min(MAX, Math.max(MIN, v));
    root.style.setProperty('--fs', v + 'px');
    localStorage.setItem(KEY_FS, v);
  }

  function applyTheme(dark) {
    root.classList.toggle('dark', dark);
    var btn = document.getElementById('themeBtn');
    if (btn) btn.textContent = dark ? '☀' : '☾';
  }

  // Инициализация
  setFs(getFs());
  applyTheme(localStorage.getItem(KEY_THEME) === 'dark');

  document.addEventListener('DOMContentLoaded', function () {
    var inc = document.getElementById('fontInc');
    var dec = document.getElementById('fontDec');
    var theme = document.getElementById('themeBtn');
    var bar = document.getElementById('progress');

    if (inc) inc.addEventListener('click', function () { setFs(getFs() + STEP); });
    if (dec) dec.addEventListener('click', function () { setFs(getFs() - STEP); });
    if (theme) theme.addEventListener('click', function () {
      var dark = !root.classList.contains('dark');
      localStorage.setItem(KEY_THEME, dark ? 'dark' : 'light');
      applyTheme(dark);
    });

    // Подсветка текущего раздела в меню
    var page = (location.pathname.split('/').pop() || 'index.html');
    if (page === '' ) page = 'index.html';
    document.querySelectorAll('.site-nav a').forEach(function (a) {
      var href = a.getAttribute('href');
      var isChapter = /^glava-/.test(page) && href === 'glavy.html';
      if (href === page || isChapter) a.classList.add('active');
    });

    // Прогресс чтения
    if (bar) {
      var update = function () {
        var h = document.documentElement;
        var max = h.scrollHeight - h.clientHeight;
        var pct = max > 0 ? (h.scrollTop / max) * 100 : 0;
        bar.style.width = pct + '%';
      };
      window.addEventListener('scroll', update, { passive: true });
      update();
    }
  });
})();
