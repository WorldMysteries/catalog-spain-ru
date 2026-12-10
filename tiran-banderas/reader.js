(function () {
  var root = document.documentElement;
  var KEY_FS = "tb-font-size";
  var KEY_THEME = "tb-theme";
  var FS_MIN = 15, FS_MAX = 26;

  // Тема и размер шрифта
  function getFs() {
    var v = parseInt(localStorage.getItem(KEY_FS), 10);
    return isNaN(v) ? 19 : v;
  }
  function applyFs(v) {
    v = Math.max(FS_MIN, Math.min(FS_MAX, v));
    root.style.setProperty("--fs", v + "px");
    localStorage.setItem(KEY_FS, v);
  }
  function applyTheme(t) {
    root.setAttribute("data-theme", t);
    localStorage.setItem(KEY_THEME, t);
    document.querySelectorAll("[data-theme-set]").forEach(function (b) {
      b.classList.toggle("on", b.getAttribute("data-theme-set") === t);
    });
  }

  applyFs(getFs());
  applyTheme(localStorage.getItem(KEY_THEME) || "light");

  document.addEventListener("click", function (e) {
    var t = e.target.closest("button");
    if (!t) return;
    if (t.hasAttribute("data-font")) {
      var d = t.getAttribute("data-font");
      if (d === "+") applyFs(getFs() + 1);
      else if (d === "-") applyFs(getFs() - 1);
      else applyFs(19);
    }
    if (t.hasAttribute("data-theme-set")) {
      applyTheme(t.getAttribute("data-theme-set"));
    }
  });

  // Полоса прогресса чтения
  var bar = document.getElementById("progress");
  function updateProgress() {
    if (!bar) return;
    var h = document.documentElement.scrollHeight - window.innerHeight;
    var p = h > 0 ? (window.scrollY / h) * 100 : 0;
    bar.style.width = Math.min(100, Math.max(0, p)) + "%";
  }
  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);
  updateProgress();

  // Запоминаем позицию чтения на каждой странице
  var pageKey = "tb-pos:" + location.pathname;
  var saved = parseFloat(localStorage.getItem(pageKey));
  if (!isNaN(saved) && saved > 200 && !location.hash) {
    window.addEventListener("load", function () { window.scrollTo(0, saved); });
  }
  var timer = null;
  window.addEventListener("scroll", function () {
    clearTimeout(timer);
    timer = setTimeout(function () {
      localStorage.setItem(pageKey, String(window.scrollY));
    }, 300);
  }, { passive: true });

  // Подсветка текущего раздела в меню
  var here = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav a").forEach(function (a) {
    if (a.getAttribute("href") === here) a.classList.add("active");
  });
})();
