/* Клуб Дюма — общие утилиты, хранилище, прогресс и закладки */
(function (w) {
  'use strict';
  var KD = w.KD = w.KD || {};
  KD.PREFIX = 'kd:';

  /* Хранилище в браузере (localStorage с запасным вариантом «в памяти») */
  var memory = {};
  KD.store = {
    get: function (key, def) {
      try {
        var v = w.localStorage.getItem(KD.PREFIX + key);
        return v === null ? def : JSON.parse(v);
      } catch (e) {
        return Object.prototype.hasOwnProperty.call(memory, key) ? memory[key] : def;
      }
    },
    set: function (key, val) {
      memory[key] = val;
      try { w.localStorage.setItem(KD.PREFIX + key, JSON.stringify(val)); return true; } catch (e) { return false; }
    },
    del: function (key) {
      delete memory[key];
      try { w.localStorage.removeItem(KD.PREFIX + key); } catch (e) {}
    }
  };

  /* Переход на другую страницу (запасной режим может подменить этот вызов) */
  KD.navigate = function (href) { w.location.href = href; };

  KD.$ = function (sel, root) { return (root || document).querySelector(sel); };
  KD.$$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  KD.esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  KD.clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  KD.debounce = function (fn, ms) {
    var t;
    return function () {
      var args = arguments, ctx = this;
      clearTimeout(t);
      t = setTimeout(function () { fn.apply(ctx, args); }, ms);
    };
  };

  KD.book = {
    pages: [],
    page: function (id) {
      for (var i = 0; i < this.pages.length; i++) if (this.pages[i].id === id) return this.pages[i];
      return null;
    }
  };

  /* Прогресс чтения: { id: { pct: 0..1, read: bool, ts } } */
  KD.progress = {
    all: function () {
      var p = KD.store.get('progress', {});
      return p && typeof p === 'object' && !Array.isArray(p) ? p : {};
    },
    get: function (id) { return this.all()[id] || null; },
    set: function (id, pct) {
      var p = this.all(), cur = p[id] || { pct: 0, read: false };
      cur.pct = Math.round(pct * 1000) / 1000;
      cur.ts = Date.now();
      if (cur.pct >= 0.92) cur.read = true;
      p[id] = cur;
      KD.store.set('progress', p);
      return cur.read;
    },
    reset: function () { KD.store.del('progress'); KD.store.del('last'); }
  };

  /* Закладки: [{ id, pct, ts }] */
  KD.bookmarks = {
    all: function () {
      var b = KD.store.get('bookmarks', []);
      return Array.isArray(b) ? b : [];
    },
    has: function (id) {
      return this.all().some(function (b) { return b.id === id; });
    },
    toggle: function (id, pct) {
      var before = this.all();
      var list = before.filter(function (b) { return b.id !== id; });
      if (list.length === before.length) list.unshift({ id: id, pct: Math.round(pct * 1000) / 1000, ts: Date.now() });
      KD.store.set('bookmarks', list);
      return this.has(id);
    },
    remove: function (id) {
      KD.store.set('bookmarks', this.all().filter(function (b) { return b.id !== id; }));
    },
    clear: function () { KD.store.del('bookmarks'); }
  };
})(window);
