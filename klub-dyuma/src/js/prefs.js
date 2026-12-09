/* Клуб Дюма — настройки оформления (тема, шрифт, размер, строка, ширина) */
(function (w) {
  'use strict';
  var KD = w.KD;
  var DEFAULTS = { theme: 'paper', font: 'serif', size: 'm', leading: 'normal', width: 'normal', align: 'left' };
  var VALID = {
    theme: ['paper', 'sepia', 'night'],
    font: ['serif', 'georgia', 'sans'],
    size: ['xs', 's', 'm', 'l', 'xl'],
    leading: ['tight', 'normal', 'loose'],
    width: ['narrow', 'normal', 'wide'],
    align: ['left', 'justify']
  };
  var THEME_COLORS = { paper: '#f4efe6', sepia: '#ecdfc3', night: '#15130f' };

  function sanitize(p) {
    var out = {};
    for (var k in DEFAULTS) out[k] = p && VALID[k].indexOf(p[k]) > -1 ? p[k] : DEFAULTS[k];
    return out;
  }

  KD.prefs = {
    defaults: DEFAULTS,
    valid: VALID,
    get: function () { return sanitize(KD.store.get('prefs', {})); },
    set: function (key, val) {
      if (!VALID[key] || VALID[key].indexOf(val) < 0) return;
      var p = this.get();
      p[key] = val;
      KD.store.set('prefs', p);
      this.apply();
    },
    reset: function () { KD.store.set('prefs', DEFAULTS); this.apply(); },
    apply: function () {
      var p = this.get(), d = document.documentElement;
      for (var k in p) d.setAttribute('data-' + k, p[k]);
      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', THEME_COLORS[p.theme]);
    }
  };
})(window);
