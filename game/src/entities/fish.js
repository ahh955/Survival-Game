// KARANG TENGGELAM — fish in the shallows: they mark the good fishing water.
KT.fishes = {
  spawn: function (n) {
    var c = KT.config;
    for (var i = 0; i < n; i++) {
      var a = KT.rng.range(0, Math.PI * 2);
      var r = KT.island.radiusNow() + KT.rng.range(8, 40);
      KT.state.fishes.push({
        x: c.ISLAND_CX + Math.cos(a) * r, y: c.ISLAND_CY + Math.sin(a) * r,
        a: a, r: r, speed: KT.rng.range(0.1, 0.3), phase: KT.rng.range(0, 6)
      });
    }
  },
  update: function (dt) {
    var s = KT.state, c = KT.config;
    for (var i = 0; i < s.fishes.length; i++) {
      var f = s.fishes[i];
      f.a += f.speed * dt;
      f.x = c.ISLAND_CX + Math.cos(f.a) * f.r;
      f.y = c.ISLAND_CY + Math.sin(f.a) * f.r;
      f.phase += dt * 3;
    }
  }
};
