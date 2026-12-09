(function () {
  try {
    var s = JSON.parse(localStorage.getItem("vsadnik-reader-v1") || "{}");
    if (s.theme) document.documentElement.setAttribute("data-theme", s.theme);
    if (s.size !== undefined && s.size !== null) document.documentElement.setAttribute("data-size", String(s.size));
  } catch (e) {}
})();
