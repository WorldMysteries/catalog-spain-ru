/* «Фортуната и Хасинта» — поиск по тексту романа. Работает офлайн, без сервера. */
(function () {
  "use strict";
  var form = document.getElementById("search-form");
  var input = document.getElementById("q");
  var out = document.getElementById("results");
  if (!form || !window.FYJ_SEARCH) return;

  var IDX = FYJ_SEARCH.map(function (r) {
    return { id: r.id, url: r.url, title: r.title, text: r.text };
  });

  function esc(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function snippet(text, pos, len) {
    var start = Math.max(0, pos - 70);
    var end = Math.min(text.length, pos + len + 110);
    var s = (start > 0 ? "…" : "") + text.slice(start, end).replace(/\s+/g, " ") + (end < text.length ? "…" : "");
    var mid = s.toLowerCase().indexOf(text.slice(pos, pos + len).toLowerCase());
    return s;
  }

  function run(q) {
    q = q.trim().toLowerCase();
    out.innerHTML = "";
    if (q.length < 2) return;
    var found = [];
    for (var i = 0; i < IDX.length; i++) {
      var r = IDX[i];
      var tpos = r.title.toLowerCase().indexOf(q);
      var bpos = r.text.indexOf(q);
      if (tpos >= 0 || bpos >= 0) {
        found.push({
          row: r, tpos: tpos, bpos: bpos,
          count: bpos >= 0 ? countAll(r.text, q) : 0
        });
        if (found.length >= 40) break;
      }
    }
    found.sort(function (a, b) { return b.count - a.count; });
    if (!found.length) {
      out.innerHTML = '<p class="placeholder">Ничего не найдено. Поиск идёт по испанскому тексту романа и русским названиям.</p>';
      return;
    }
    var html = '<p class="lead">Найдено глав: ' + found.length + "</p>";
    for (var j = 0; j < found.length; j++) {
      var f = found[j];
      var snip = "";
      if (f.bpos >= 0) {
        var start = Math.max(0, f.bpos - 70);
        var end = Math.min(f.row.text.length, f.bpos + q.length + 110);
        snip = (start > 0 ? "…" : "") + f.row.text.slice(start, end).replace(/\s+/g, " ") + (end < f.row.text.length ? "…" : "");
        var re = new RegExp("(" + q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "g");
        snip = esc(snip).replace(new RegExp("(" + esc(q) + ")", "gi"), "<mark>$1</mark>");
      }
      html += '<div class="result"><a class="r-title" href="' + f.row.url + '">' + esc(f.row.title) + "</a>" +
        (snip ? '<div class="r-snippet">' + snip + "</div>" : "") + "</div>";
    }
    out.innerHTML = html;
  }
  function countAll(text, q) {
    var c = 0, p = 0;
    while ((p = text.indexOf(q, p)) >= 0) { c++; p += q.length; }
    return c;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var q = input.value;
    try { location.hash = "#q=" + encodeURIComponent(q); } catch (err) {}
    run(q);
  });
  var hq = location.hash.match(/#q=(.*)$/);
  if (hq) {
    var v = decodeURIComponent(hq[1]);
    input.value = v;
    run(v);
  }
})();
