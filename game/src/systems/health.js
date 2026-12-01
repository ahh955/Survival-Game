// KARANG TENGGELAM — health: damage, healing, and the lose check.
KT.health = {
  damage: function (n, why) {
    var s = KT.state, p = s.player;
    p.hp = Math.max(0, p.hp - n);
    KT.audio.hurt();
    if (why) KT.toast.push(why + ' -' + n + ' HP', '#ff6b6b');
    if (p.hp <= 0) KT.score.lose('hp');
  },
  heal: function (n) {
    var s = KT.state, p = s.player, c = KT.config;
    p.hp = Math.min(c.HP_MAX, p.hp + n);
  },
  update: function (dt) {
    var s = KT.state, p = s.player, c = KT.config;
    if (s.phase !== 'playing') return;
    // Storm hurts you outside the shelter.
    if (s.storm.active && !s.built.shelter) {
      p.hp = Math.max(0, p.hp - c.HP_STORM * dt);
      if (p.hp <= 0) KT.score.lose('hp');
    } else if (s.storm.active && s.built.shelter &&
      KT.utils.dist(p.x, p.y, c.SHELTER_X, c.SHELTER_Y) > 70) {
      p.hp = Math.max(0, p.hp - c.HP_STORM * dt);
      if (p.hp <= 0) KT.score.lose('hp');
    }
  }
};
