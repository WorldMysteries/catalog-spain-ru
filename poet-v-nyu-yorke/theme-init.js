(function () {
  try {
    var t = localStorage.getItem('lorca:theme');
    if (t !== 'parchment' && t !== 'sepia' && t !== 'midnight') t = 'parchment';
    var f = localStorage.getItem('lorca:fs');
    if (['s', 'm', 'l', 'xl'].indexOf(f) === -1) f = 'm';
    var h = document.documentElement;
    h.setAttribute('data-theme', t);
    h.setAttribute('data-fsize', f);
  } catch (e) {
    var h = document.documentElement;
    h.setAttribute('data-theme', 'parchment');
    h.setAttribute('data-fsize', 'm');
  }
})();
