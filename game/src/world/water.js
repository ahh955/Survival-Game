// KARANG TENGGELAM — water state: wave phase and the visible shoreline.
KT.water = {
  phase: 0,
  update: function (dt) { this.phase += dt * 1.4; },
  // How far the water has crept in, in px, during this night (0..SHRINK).
  creep: function () { return KT.state.tide * KT.config.SHRINK_PER_TIDE; },
  wave: function (i) {
    // Deterministic bob for wave line i.
    return Math.sin(this.phase * 0.9 + i * 1.7) * 3;
  }
};
