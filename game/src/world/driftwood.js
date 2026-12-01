// KARANG TENGGELAM — driftwood: washes up on the beach each dawn.
KT.driftwood = {
  name: 'Kayu Hanyut', verb: 'Angkut', time: 1.0,
  yield: function () { return { wood: 3 }; },
  washUp: function (n) {
    var s = KT.state, id = 2000 + s.nodes.length;
    for (var i = 0; i < n; i++) {
      var p = KT.island.pointOnLand(235, 285);
      s.nodes.push({ id: id++, type: 'drift', x: p.x, y: p.y, amount: 1, max: 1 });
    }
  }
};
