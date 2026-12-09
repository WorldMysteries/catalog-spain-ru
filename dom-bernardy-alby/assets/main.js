/* ============================================================
   Дом Бернарды Альбы — интерактивная обвязка
   ============================================================ */
(function () {
  "use strict";

  /* ---------- прогресс чтения ---------- */
  var bar = document.querySelector(".progress span");
  function onScroll() {
    if (bar) {
      var doc = document.documentElement;
      var max = doc.scrollHeight - doc.clientHeight;
      var pct = max > 0 ? (doc.scrollTop / max) * 100 : 0;
      bar.style.width = pct + "%";
    }
    var toTop = document.getElementById("backToTop");
    if (toTop) toTop.classList.toggle("show", window.scrollY > 560);
    spy();
  }
  function spy() {
    var tocLinks = document.querySelectorAll(".toc a[data-spy]");
    if (!tocLinks.length) return;
    var sections = [];
    tocLinks.forEach(function (a) {
      var id = a.getAttribute("data-spy");
      var el = document.getElementById(id);
      if (el) sections.push({ id: id, el: el, a: a });
    });
    var pos = window.scrollY + 140;
    var current = sections.length ? sections[0].id : null;
    sections.forEach(function (s) {
      if (s.el.offsetTop <= pos) current = s.id;
    });
    tocLinks.forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("data-spy") === current);
    });
  }

  /* ---------- reveal по сети ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- кнопка назад вверх ---------- */
  var toTopBtn = document.getElementById("backToTop");
  if (toTopBtn) {
    toTopBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- мобильное меню ---------- */
  var menuBtn = document.getElementById("menuBtn");
  var mainNav = document.getElementById("mainNav");
  if (menuBtn && mainNav) {
    menuBtn.addEventListener("click", function () {
      mainNav.classList.toggle("open");
      var open = mainNav.classList.contains("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    mainNav.addEventListener("click", function (ev) {
      if (ev.target.closest("a")) mainNav.classList.remove("open");
    });
  }

  /* ---------- тема оформления ---------- */
  var themeBtn = document.getElementById("themeBtn");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var cur = document.documentElement.getAttribute("data-theme") || "dark";
      var next = cur === "light" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", next);
      try { localStorage.setItem("ba-theme", next); } catch (e) {}
    });
  }

  /* ---------- размер шрифта ---------- */
  var sizes = ["s", "m", "l"];
  var fsBtns = document.querySelectorAll(".fs-btn");
  if (fsBtns.length) {
    fsBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var cur = document.documentElement.getAttribute("data-fs") || "m";
        var idx = sizes.indexOf(cur);
        if (idx === -1) idx = 1;
        var delta = btn.getAttribute("data-fs") === "+" ? 1 : -1;
        idx = Math.min(2, Math.max(0, idx + delta));
        var next = sizes[idx];
        document.documentElement.setAttribute("data-fs", next);
        try { localStorage.setItem("ba-fs", next); } catch (e) {}
      });
    });
  }

  /* ---------- активная ссылка ---------- */
  var self = (location.pathname.match(/[^/]+$/) || ["index.html"])[0].toLowerCase();
  document.querySelectorAll(".main-nav a").forEach(function (a) {
    var href = (a.getAttribute("href") || "").split("/").pop().toLowerCase();
    if (href === self) a.classList.add("active");
  });

  /* ---------- угольки в герое ---------- */
  var emberHost = document.getElementById("heroEmbers");
  if (emberHost) {
    var count = 22;
    for (var i = 0; i < count; i++) {
      var p = document.createElement("span");
      p.className = "ember";
      var size = (2.5 + Math.random() * 4).toFixed(1);
      p.style.width = size + "px";
      p.style.height = size + "px";
      p.style.left = (4 + Math.random() * 92) + "%";
      p.style.animationDuration = (7 + Math.random() * 9).toFixed(2) + "s";
      p.style.animationDelay = (Math.random() * 12).toFixed(2) + "s";
      emberHost.appendChild(p);
    }
  }

  /* ---------- год ---------- */
  var yr = document.getElementById("year");
  if (yr) yr.textContent = new Date().getFullYear();

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();
})();
