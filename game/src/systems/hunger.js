// KARANG TENGGELAM — hunger: drains over time, restored by eating.
KT.hunger = {
  update: function (dt) {
    var s = KT.state, p = s.player, c = KT.config;
    if (s.phase !== 'playing') return;
    var mult = 1;
    if (KT.clock.isNight()) mult *= c.HUNGER_NIGHT_MULT;
    if (s.storm.active) mult *= c.HUNGER_STORM_MULT;
    if (s.fire.lit && KT.utils.dist(p.x, p.y, c.FIRE_X, c.FIRE_Y) < 90) mult *= 0.7;
    p.hunger = Math.max(0, p.hunger - c.HUNGER_DRAIN * mult * dt);
    if (p.hunger <= 0) {
      p.hp = Math.max(0, p.hp - c.HP_STARVE * dt);
      if (p.hp <= 0) KT.score.lose('hp');
    }
    if (p.hunger < 25 && !this.warned) {
      this.warned = true;
      KT.toast.push(KT.names.warnings.hunger, '#ff9d5c');
    }
    if (p.hunger > 40) this.warned = false;
  },
  warned: false,
  eat: function (kind) {
    var s = KT.state, p = s.player, c = KT.config;
    var gain = { fish: c.EAT_FISH, cooked: c.EAT_COOKED, coconut: c.EAT_COCONUT, meat: c.EAT_MEAT }[kind];
    if (!gain) return;
    if (s.inv[kind] <= 0) { KT.toast.push('Tidak ada ' + KT.names.items[kind] + '!', '#ff9d5c'); return; }
    s.inv[kind]--;
    p.hunger = Math.min(c.HUNGER_MAX, p.hunger + gain);
    KT.audio.eat();
    KT.toast.push('Makan ' + KT.names.items[kind] + ' (+' + gain + ' lapar)', '#b8ff9d');
  }
};
