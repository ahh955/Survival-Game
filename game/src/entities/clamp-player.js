KT.clampPlayer = function() {
  var p = KT.s.player, r = Math.hypot(p.x,p.y), limit = KT.s.radius - 9;
  if (r > limit) { p.x *= limit/r; p.y *= limit/r; }
};
