// KARANG TENGGELAM — the island: shape, land checks, world generation.
KT.island = {
  radiusFor: function (tideLevel) {
    var c = KT.config;
    return Math.max(90, c.ISLAND_R0 - tideLevel * c.SHRINK_PER_TIDE);
  },
  radiusNow: function () { return this.radiusFor(KT.state.tideLevel); },
  isOnLand: function (x, y) {
    var c = KT.config;
    return KT.utils.dist(x, y, c.ISLAND_CX, c.ISLAND_CY) <= this.radiusNow() - 4;
  },
  // Where the water edge is drawn right now (creeps in during the night).
  shoreRadius: function () {
    return this.radiusNow() - KT.state.tide * KT.config.SHRINK_PER_TIDE;
  },
  // Random point on land at a given radius band.
  pointOnLand: function (rMin, rMax) {
    var c = KT.config, a = KT.rng.range(0, Math.PI * 2);
    var r = KT.rng.range(rMin, rMax);
    return { x: c.ISLAND_CX + Math.cos(a) * r, y: c.ISLAND_CY + Math.sin(a) * r };
  },
  nearestNode: function (x, y, maxDist, types) {
    var best = null, bestD = maxDist;
    var nodes = KT.state.nodes;
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      if (n.amount <= 0) continue;
      if (types && types.indexOf(n.type) < 0) continue;
      var d = KT.utils.dist(x, y, n.x, n.y);
      if (d < bestD) { bestD = d; best = n; }
    }
    return best;
  },
  genWorld: function () {
    var s = KT.state;
    s.nodes = [];
    var id = 0;
    function add(type, x, y, amount) {
      s.nodes.push({ id: id++, type: type, x: x, y: y, amount: amount, max: amount });
    }
    var i, p;
    for (i = 0; i < 7; i++) { p = this.pointOnLand(40, 190); add('palm', p.x, p.y, 3); }
    for (i = 0; i < 4; i++) { p = this.pointOnLand(30, 150); add('rock', p.x, p.y, 4); }
    for (i = 0; i < 6; i++) { p = this.pointOnLand(60, 220); add('bush', p.x, p.y, 3); }
    for (i = 0; i < 3; i++) {
      var a = (i / 3) * Math.PI * 2 + 0.6;
      add('fishspot', KT.config.ISLAND_CX + Math.cos(a) * 268, KT.config.ISLAND_CY + Math.sin(a) * 268, 6);
    }
    for (i = 0; i < 2; i++) { p = this.pointOnLand(240, 285); add('drift', p.x, p.y, 1); }
    for (i = 0; i < 3; i++) { p = this.pointOnLand(120, 230); add('coconut', p.x, p.y, 1); }
    KT.crabs.spawn(5);
    KT.gulls.spawn(6);
    KT.fishes.spawn(7);
    KT.props.scatter();
  }
};
