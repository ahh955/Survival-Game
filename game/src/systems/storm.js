// KARANG TENGGELAM — storms: rolled at dusk, rage through the night.
KT.storm = {
  roll: function () {
    var s = KT.state;
    var chance = 0.10 + 0.08 * s.day; // day 1: 18%, day 6: 58%
    if (KT.rng.chance(chance)) {
      s.storm.active = true;
      s.storm.t = 0;
      s.storm.severity = KT.rng.range(0.7, 1.3);
      KT.toast.push(KT.names.warnings.storm, '#b8c8ff');
      KT.audio.warning();
    }
  },
  update: function (dt) {
    var s = KT.state;
    if (!s.storm.active) return;
    s.storm.t += dt;
    // A storm blows the campfire out.
    if (s.fire.lit && KT.rng.chance(dt * 0.12)) {
      s.fire.lit = false;
      KT.toast.push('Badai memadamkan api unggun!', '#b8c8ff');
    }
    // Storms end at dawn.
    if (!KT.clock.isNight()) {
      s.storm.active = false;
      s.storm.t = 0;
    }
  }
};
