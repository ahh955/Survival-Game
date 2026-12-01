// KARANG TENGGELAM — spear combat: swing, hit boars in range and arc.
KT.combat = {
  update: function (dt) {
    var s = KT.state, p = s.player, c = KT.config;
    if (s.phase !== 'playing' || s.menu) return;
    if (!KT.input.pressed(c.KEYS.attack)) return;
    if (!p.hasSpear) {
      KT.toast.push('Butuh tombak! Buat di menu kerajinan (C).', '#ff9d5c');
      return;
    }
    if (p.attackT > 0) return;
    p.attackT = 0.35;
    KT.audio.hit();
    var hits = 0;
    for (var i = s.boars.length - 1; i >= 0; i--) {
      var b = s.boars[i];
      var d = KT.utils.dist(p.x, p.y, b.x, b.y);
      if (d > c.SPEAR_RANGE + 20) continue;
      var ang = KT.utils.angleTo(p.x, p.y, b.x, b.y);
      var diff = Math.abs(((ang - p.dir + Math.PI * 3) % (Math.PI * 2)) - Math.PI);
      if (diff > c.SPEAR_ARC) continue;
      b.hp -= c.SPEAR_DMG;
      hits++;
      var ka = KT.utils.angleTo(p.x, p.y, b.x, b.y);
      b.x += Math.cos(ka) * 18; b.y += Math.sin(ka) * 18;
      KT.particles.burst(b.x, b.y, '#ff5a5a', 8);
      if (b.hp <= 0) {
        s.boars.splice(i, 1);
        s.stats.boarsKilled++;
        KT.inventory.add('meat', 2);
        KT.toast.push('Babi dikalahkan! +2 Daging', '#ffd27d');
      }
    }
    if (hits === 0) KT.particles.swoosh(p.x + Math.cos(p.dir) * 40, p.y + Math.sin(p.dir) * 40, p.dir);
  }
};
