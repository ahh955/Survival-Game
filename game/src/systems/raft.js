// KARANG TENGGELAM — the raft: build 4 parts at the shore site, then sail away.
KT.raft = {
  update: function (dt) {
    var s = KT.state, c = KT.config;
    if (s.phase !== 'playing' || s.menu) return;
    var near = KT.utils.dist(s.player.x, s.player.y, c.RAFT_SITE_X, c.RAFT_SITE_Y) < 64;
    if (!near) return;
    // Crafting a raft part is done from the craft menu; sailing is E.
    if (s.built.raft >= c.RAFT_PARTS && KT.input.pressed(c.KEYS.interact)) {
      this.sail();
    }
  },
  sail: function () {
    var s = KT.state;
    s.phase = 'won';
    s.winT = 0;
    KT.score.win();
  }
};
