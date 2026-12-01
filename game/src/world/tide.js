// KARANG TENGGELAM — the tide. Every dawn the island permanently shrinks.
KT.tide = {
  applyDawn: function () {
    var s = KT.state, c = KT.config;
    s.tideLevel++;
    s.stats.tides++;
    s.tide = 0;
    // Drown nodes outside the new shoreline.
    var r = KT.island.radiusNow();
    var lost = 0;
    for (var i = s.nodes.length - 1; i >= 0; i--) {
      var n = s.nodes[i];
      if (KT.utils.dist(n.x, n.y, c.ISLAND_CX, c.ISLAND_CY) > r - 6) {
        s.nodes.splice(i, 1);
        lost++;
      }
    }
    if (lost > 0) KT.toast.push(KT.names.warnings.drown + ' (' + lost + ' sumber hilang)', '#ffb14d');
    // Regrow: palms and bushes get one use back; fish spots refill.
    for (var j = 0; j < s.nodes.length; j++) {
      var n2 = s.nodes[j];
      if ((n2.type === 'palm' || n2.type === 'bush') && n2.amount < n2.max) n2.amount++;
      if (n2.type === 'fishspot') n2.amount = n2.max;
    }
    // Fresh driftwood washes up on the new beach.
    KT.driftwood.washUp(1);
    KT.coconuts.drop(2);
    KT.audio.tide();
  }
};
