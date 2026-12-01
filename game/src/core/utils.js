// KARANG TENGGELAM — small shared helpers (math, strings, DOM-free).
KT.utils = {
  clamp: function (v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); },
  lerp: function (a, b, t) { return a + (b - a) * t; },
  dist: function (ax, ay, bx, by) {
    var dx = bx - ax, dy = by - ay;
    return Math.sqrt(dx * dx + dy * dy);
  },
  angleTo: function (ax, ay, bx, by) { return Math.atan2(by - ay, bx - ax); },
  fmtTime: function (secs) {
    var m = Math.floor(secs / 60), s = Math.floor(secs % 60);
    return (m < 10 ? '0' + m : '' + m) + ':' + (s < 10 ? '0' + s : '' + s);
  },
  pad2: function (n) { return (n < 10 ? '0' : '') + n; },
  // Indonesian number words for small counts, used in toasts.
  word: function (n) {
    var w = ['nol', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh'];
    return (n >= 0 && n < w.length) ? w[n] : '' + n;
  }
};
