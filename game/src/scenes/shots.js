// KARANG TENGGELAM — screenshot scenes: ?shot=day|night|craft|raft&seed=1&still=1
KT.shots = {
  params: function () {
    try { return new URLSearchParams(window.location.search); }
    catch (e) { return { get: function () { return null; } }; }
  },
  seedFromUrl: function () {
    var q = this.params();
    var seed = parseInt(q.get('seed') || '', 10);
    if (!isNaN(seed)) {
      KT.state.seed = seed;
      KT.rng.reset(seed);
    }
    if (q.get('still') === '1') KT.loop.still = true;
  },
  applyScene: function () {
    var q = this.params();
    var shot = q.get('shot');
    if (!shot) return;
    var fn = { day: KT.sceneDay, night: KT.sceneNight, craft: KT.sceneCraft, raft: KT.sceneRaft }[shot];
    if (fn) fn();
  }
};
