// KARANG TENGGELAM — crabs on the beach: quick meat, caught by hand.
KT.crabs = {
  spawn: function (n) {
    for (var i = 0; i < n; i++) {
      var p = KT.island.pointOnLand(210, 275);
      KT.state.crabs.push({ x: p.x, y: p.y, dir: KT.rng.range(0, Math.PI * 2), t: KT.rng.range(0, 2) });
    }
  },
  update: function (dt) {
    var s = KT.state;
    for (var i = 0; i < s.crabs.length; i++) {
      var cr = s.crabs[i];
      cr.t += dt;
      if (cr.t > 2.5) {
        cr.t = 0;
        cr.dir = KT.rng.range(0, Math.PI * 2);
      }
      cr.x += Math.cos(cr.dir) * 16 * dt;
      cr.y += Math.sin(cr.dir) * 16 * dt;
      if (!KT.island.isOnLand(cr.x, cr.y)) cr.dir += Math.PI;
    }
  },
  catchOne: function (cr) {
    var s = KT.state;
    var idx = s.crabs.indexOf(cr);
    if (idx >= 0) s.crabs.splice(idx, 1);
    KT.inventory.add('meat', 1);
    KT.audio.gather();
    KT.toast.push('Kepiting ditangkap! +1 Daging', '#ffd27d');
  }
};
