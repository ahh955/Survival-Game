// KARANG TENGGELAM — seagulls: ambient birds circling the atoll.
KT.gulls = {
  spawn: function (n) {
    var c = KT.config;
    for (var i = 0; i < n; i++) {
      KT.state.gulls.push({
        a: KT.rng.range(0, Math.PI * 2),
        r: KT.rng.range(180, 420),
        speed: KT.rng.range(0.15, 0.4),
        yOff: KT.rng.range(-120, -40)
      });
    }
  },
  update: function (dt) {
    var s = KT.state;
    for (var i = 0; i < s.gulls.length; i++) s.gulls[i].a += s.gulls[i].speed * dt;
  },
  pos: function (g) {
    return {
      x: KT.config.ISLAND_CX + Math.cos(g.a) * g.r,
      y: KT.config.ISLAND_CY + g.yOff + Math.sin(g.a) * g.r * 0.55
    };
  }
};
