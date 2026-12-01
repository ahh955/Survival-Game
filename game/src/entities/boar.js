// KARANG TENGGELAM — wild boars: they come out at night and charge.
KT.boar = {
  spawnNight: function () {
    var s = KT.state, c = KT.config;
    var n = 1 + Math.min(2, Math.floor(s.day / 3)); // 1 boar, then 2-3 later
    for (var i = 0; i < n; i++) {
      var p = KT.island.pointOnLand(180, KT.island.radiusNow() - 30);
      s.boars.push({ x: p.x, y: p.y, hp: c.BOAR_HP, mode: 'wander', tx: p.x, ty: p.y, cool: 0, t: KT.rng.range(0, 3) });
    }
    KT.toast.push(KT.names.warnings.boar, '#ff6b6b');
    KT.audio.warning();
  },
  update: function (dt) {
    var s = KT.state, p = s.player, c = KT.config;
    for (var i = s.boars.length - 1; i >= 0; i--) {
      var b = s.boars[i];
      b.t += dt;
      if (b.cool > 0) b.cool -= dt;
      var d = KT.utils.dist(b.x, b.y, p.x, p.y);
      if (s.phase === 'playing' && d < 230) b.mode = 'chase';
      else if (d > 320) b.mode = 'wander';
      if (b.mode === 'chase') {
        var a = KT.utils.angleTo(b.x, b.y, p.x, p.y);
        var sp = c.BOAR_SPEED * (d < 90 ? 1.35 : 1);
        b.x += Math.cos(a) * sp * dt;
        b.y += Math.sin(a) * sp * dt;
        if (d < 34 && b.cool <= 0) {
          b.cool = 1.1;
          p.hp = Math.max(0, p.hp - c.BOAR_DMG);
          KT.audio.hurt();
          KT.toast.push('Babi menyeruduk! -' + c.BOAR_DMG + ' HP', '#ff6b6b');
          var ka = KT.utils.angleTo(b.x, b.y, p.x, p.y);
          p.x += Math.cos(ka) * 26; p.y += Math.sin(ka) * 26;
          if (p.hp <= 0) KT.score.lose('boar');
        }
      } else {
        if (KT.utils.dist(b.x, b.y, b.tx, b.ty) < 12 || b.t > 4) {
          b.t = 0;
          var q = KT.island.pointOnLand(100, KT.island.radiusNow() - 30);
          b.tx = q.x; b.ty = q.y;
        }
        var a2 = KT.utils.angleTo(b.x, b.y, b.tx, b.ty);
        b.x += Math.cos(a2) * 42 * dt;
        b.y += Math.sin(a2) * 42 * dt;
      }
      // Boars never enter the water.
      if (!KT.island.isOnLand(b.x, b.y)) {
        var ca = Math.atan2(b.y - c.ISLAND_CY, b.x - c.ISLAND_CX);
        b.x = c.ISLAND_CX + Math.cos(ca) * (KT.island.radiusNow() - 12);
        b.y = c.ISLAND_CY + Math.sin(ca) * (KT.island.radiusNow() - 12);
      }
    }
  }
};
