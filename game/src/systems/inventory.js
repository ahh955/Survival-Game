// KARANG TENGGELAM — inventory: add, remove, check. Visible counts in the HUD.
KT.inventory = {
  add: function (kind, n) {
    KT.state.inv[kind] = (KT.state.inv[kind] || 0) + n;
  },
  addMany: function (delta) {
    for (var k in delta) this.add(k, delta[k]);
  },
  remove: function (kind, n) {
    if ((KT.state.inv[kind] || 0) < n) return false;
    KT.state.inv[kind] -= n;
    return true;
  },
  has: function (cost) {
    for (var k in cost) if ((KT.state.inv[k] || 0) < cost[k]) return false;
    return true;
  },
  pay: function (cost) {
    if (!this.has(cost)) return false;
    for (var k in cost) KT.state.inv[k] -= cost[k];
    return true;
  },
  total: function () {
    var t = 0, inv = KT.state.inv;
    for (var k in inv) t += inv[k];
    return t;
  }
};
