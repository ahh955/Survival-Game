// KARANG TENGGELAM — beach props: shells, starfish, pebbles. Decoration only.
KT.props = {
  list: [],
  scatter: function () {
    this.list = [];
    for (var i = 0; i < 26; i++) {
      var p = KT.island.pointOnLand(200, 290);
      this.list.push({ x: p.x, y: p.y, kind: KT.rng.pick(['shell', 'star', 'pebble']) });
    }
  }
};
