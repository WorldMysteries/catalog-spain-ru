/* «Фортуната и Хасинта» — app.js: темы, прогресс, закладки, «продолжить чтение». */
(function () {
  "use strict";

  /* ---- theme ---- */
  var THEMES = ["paper", "sepia", "night"];
  function applyTheme(t) {
    if (THEMES.indexOf(t) < 0) t = "paper";
    document.documentElement.setAttribute("data-theme", t);
    try { localStorage.setItem("fyj:theme", t); } catch (e) {}
    var sw = document.querySelectorAll(".theme-sw button");
    for (var i = 0; i < sw.length; i++) {
      sw[i].classList.toggle("active", sw[i].getAttribute("data-theme") === t);
    }
  }
  try { applyTheme(localStorage.getItem("fyj:theme") || "paper"); } catch (e) { applyTheme("paper"); }
  var sws = document.querySelectorAll(".theme-sw button");
  for (var i = 0; i < sws.length; i++) {
    sws[i].addEventListener("click", function () { applyTheme(this.getAttribute("data-theme")); });
  }

  /* ---- reading progress (chapter pages: scroll; else untouched) ---- */
  var bar = document.getElementById("progress");
  function updateBar() {
    if (!bar) return;
    var h = document.documentElement.scrollHeight - window.innerHeight;
    var p = h > 0 ? Math.min(1, window.scrollY / h) : 0;
    bar.style.width = (p * 100).toFixed(2) + "%";
  }
  window.addEventListener("scroll", updateBar, { passive: true });
  updateBar();

  /* ---- remember last chapter ---- */
  var m = location.pathname.match(/cap-(\d)-(\d\d)-(\d\d)\.html$/);
  if (m) {
    try { localStorage.setItem("fyj:last", location.pathname.split("/").pop()); } catch (e) {}
  }
  var resume = document.getElementById("resume-slot");
  if (resume) {
    var last = null;
    try { last = localStorage.getItem("fyj:last"); } catch (e) {}
    if (last && window.FYJ_INDEX) {
      for (var j = 0; j < FYJ_INDEX.length; j++) {
        if (FYJ_INDEX[j].url === last) {
          resume.innerHTML = 'Вы остановились на: <a href="' + FYJ_INDEX[j].url + '">' + FYJ_INDEX[j].title + "</a>";
          break;
        }
      }
    }
  }

  /* ---- bookmarks ---- */
  function bmKey() { return "fyj:bookmarks"; }
  function getBm() {
    try { return JSON.parse(localStorage.getItem(bmKey()) || "[]"); } catch (e) { return []; }
  }
  function setBm(a) { try { localStorage.setItem(bmKey(), JSON.stringify(a)); } catch (e) {} }

  var btn = document.querySelector(".bm-btn");
  if (btn) {
    var cap = btn.getAttribute("data-cap");
    var sync = function () {
      var list = getBm();
      var on = list.indexOf(cap) >= 0;
      btn.classList.toggle("active", on);
      btn.textContent = on ? "★ В закладках" : "☆ В закладки";
    };
    sync();
    btn.addEventListener("click", function () {
      var list = getBm();
      var idx = list.indexOf(cap);
      if (idx >= 0) { list.splice(idx, 1); } else { list.push(cap); }
      setBm(list); sync();
    });
  }

  var bmList = document.getElementById("bm-list");
  if (bmList && window.FYJ_INDEX) {
    var marks = getBm();
    if (marks.length) {
      var html = "";
      for (var k = 0; k < FYJ_INDEX.length; k++) {
        var row = FYJ_INDEX[k];
        if (marks.indexOf(row.id) >= 0) {
          html += '<div class="result"><a class="r-title" href="' + row.url + '">' + row.title + "</a></div>";
        }
      }
      bmList.innerHTML = html || '<p class="placeholder">Пока закладок нет.</p>';
    }
  }
})();
