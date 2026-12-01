// KARANG TENGGELAM — fallen coconuts: quick pickups under the palms.
KT.coconuts = {
  name: 'Kelapa Jatuh', verb: 'Ambil', time: 0.6,
  yield: function () { return { coconut: 1 }; },
  drop: function (n) {
    var s = KT.state, id = 1000 + s.nodes.length;
    for (var i = 0; i < n; i++) {
      var p = KT.island.pointOnLand(60, 220);
      s.nodes.push({ id: id++, type: 'coconut', x: p.x, y: p.y, amount: 1, max: 1 });
    }
  }
};
