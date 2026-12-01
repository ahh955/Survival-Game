// KARANG TENGGELAM — terrain at a point: deep water, shallows, sand, grass, rock.
KT.tiles = {
  at: function (x, y) {
    var c = KT.config;
    var d = KT.utils.dist(x, y, c.ISLAND_CX, c.ISLAND_CY);
    var shore = KT.island.shoreRadius();
    if (d > shore + 46) return 'deep';
    if (d > shore) return 'shallow';
    if (d > shore - 42) return 'sand';
    if (d < 70) return 'rock';
    return 'grass';
  },
  isWalkable: function (x, y) {
    return KT.tiles.at(x, y) !== 'deep' && KT.tiles.at(x, y) !== 'shallow';
  }
};
