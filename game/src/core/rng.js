// KARANG TENGGELAM — seeded RNG (mulberry32). No Math.random in gameplay.
KT.rng = (function () {
  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  var rand = mulberry32(KT.config.SEED);
  return {
    reset: function (seed) { rand = mulberry32(seed); },
    next: function () { return rand(); },
    range: function (lo, hi) { return lo + rand() * (hi - lo); },
    int: function (lo, hi) { return Math.floor(lo + rand() * (hi - lo + 1)); },
    pick: function (arr) { return arr[Math.floor(rand() * arr.length)]; },
    chance: function (p) { return rand() < p; }
  };
})();
