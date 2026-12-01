// KARANG TENGGELAM — stamina: spent on work and sprinting, regained by rest.
KT.stamina = {
  update: function (dt) {
    var s = KT.state, p = s.player, c = KT.config;
    if (s.phase !== 'playing') return;
    if (p.resting) return; // resting restores stamina in player.js
    if (!p.moving && p.gatherT <= 0) {
      p.stamina = Math.min(c.STAM_MAX, p.stamina + c.STAM_REGEN * dt);
    }
  },
  spend: function (n) {
    var p = KT.state.player;
    p.stamina = Math.max(0, p.stamina - n);
    return p.stamina > 0;
  }
};
