// KARANG TENGGELAM — score, win, lose. Score = days + raft + work + kills.
KT.score = {
  compute: function () {
    var s = KT.state;
    return (s.day - 1) * 150 + s.raft * 5 + s.stats.gathered * 5 +
      s.stats.boarsKilled * 20 + s.stats.crafted * 15;
  },
  win: function () {
    var s = KT.state;
    s.score = this.compute() + 1000;
    s.phase = 'won';
    KT.audio.win();
  },
  lose: function (reason) {
    var s = KT.state;
    if (s.phase === 'lost' || s.phase === 'won') return;
    s.score = this.compute();
    s.phase = 'lost';
    s.lostReason = reason;
    KT.audio.lose();
  },
  loseText: function () {
    var r = KT.state.lostReason;
    if (r === 'drowned') return KT.names.loseDrowned;
    if (r === 'boar') return KT.names.loseBoar;
    return KT.names.loseHp;
  }
};
