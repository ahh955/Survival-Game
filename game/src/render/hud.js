// KARANG TENGGELAM — the HUD: every system has a visible readout.
KT.hud = {
  draw: function () {
    var c = KT.canvas.ctx, s = KT.state, cfg = KT.config;
    if (s.phase === 'title') return;
    // Top strip.
    c.fillStyle = 'rgba(3, 25, 40, 0.72)';
    c.fillRect(0, 0, cfg.W, 58);
    // Day + dial + countdown.
    KT.text.draw('HARI ' + s.day + '/7', 16, 34, 26, '#ffffff', 'left');
    KT.gauge.drawDial(150, 40, 18);
    var evIn = Math.max(0, Math.ceil(KT.clock.nextEventIn()));
    KT.text.draw(KT.clock.nextEventLabel() + ' ' + KT.utils.fmtTime(evIn), 185, 32, 17, '#ffe9a8', 'left');
    // Objective + score, centered.
    KT.text.draw(KT.names.objective, 640, 24, 16, '#ffffff', 'center');
    KT.text.draw('SKOR ' + s.score, 640, 46, 15, '#ffd43b', 'center');
    // Tide gauge, top right.
    KT.gauge.drawTide(1210, 74);
    // Warnings.
    var wy = 66;
    if (s.boars.length > 0) {
      KT.text.draw(KT.names.warnings.boar, 640, wy, 20, '#ff6b6b', 'center');
      wy += 24;
    }
    if (s.storm.active) {
      KT.text.draw(KT.names.warnings.storm, 640, wy, 20, '#b8c8ff', 'center');
    }
    // Bottom-left bars.
    var bx = 16, by = 640;
    KT.bars.draw(bx, by, 220, 14, s.player.hp / cfg.HP_MAX, '#40c057', 'KESEHATAN', '' + Math.round(s.player.hp));
    KT.bars.draw(bx, by + 26, 220, 14, s.player.hunger / cfg.HUNGER_MAX, '#fd7e14', 'LAPAR', '' + Math.round(s.player.hunger));
    KT.bars.draw(bx, by + 52, 220, 14, s.player.stamina / cfg.STAM_MAX, '#339af0', 'STAMINA', '' + Math.round(s.player.stamina));
    // Bottom-right: raft progress + inventory chips.
    var rx = 1000, ry = 624;
    KT.text.draw('RAKIT ' + s.raft + '%', rx, ry - 6, 15, '#ffffff', 'left');
    c.fillStyle = 'rgba(0,0,0,0.55)';
    c.fillRect(rx, ry, 264, 14);
    c.fillStyle = s.raft >= 100 ? '#40c057' : '#fab005';
    c.fillRect(rx + 1, ry + 1, Math.max(0, 262 * s.raft / 100), 12);
    var items = ['wood', 'stone', 'fiber', 'fish', 'coconut', 'meat', 'cooked'];
    var colors = { wood: '#a98467', stone: '#adb5bd', fiber: '#69b7ff', fish: '#4dabf7', coconut: '#8b5a2b', meat: '#e8590c', cooked: '#ffd43b' };
    var ix = rx, iy = ry + 26;
    for (var i = 0; i < items.length; i++) {
      var k = items[i];
      var label = KT.names.items[k] + ' ' + (s.inv[k] || 0);
      var w = KT.text.width(label, 13, true) + 22;
      if (ix + w > 1264) { ix = rx; iy += 22; }
      c.fillStyle = 'rgba(0,0,0,0.55)';
      c.fillRect(ix, iy, w, 18);
      KT.canvas.circle(ix + 9, iy + 9, 4, colors[k]);
      KT.text.draw(label, ix + 16, iy + 13, 13, '#ffffff', 'left');
      ix += w + 6;
    }
    // Interact prompt + gather progress, bottom center.
    if (s.phase === 'playing' && !s.menu) {
      var near = KT.player.nearestInteract();
      if (near) {
        KT.text.draw(near.label, 640, 690, 18, '#ffffff', 'center');
        var p = s.player;
        if (p.gatherT > 0 && p.gatherTarget) {
          var mod = KT.gather.modFor(p.gatherTarget.type);
          var frac = 1 - (p.gatherT / mod.time);
          c.fillStyle = 'rgba(0,0,0,0.55)';
          c.fillRect(540, 664, 200, 10);
          c.fillStyle = '#ffd43b';
          c.fillRect(541, 665, 198 * frac, 8);
        }
      }
      if (s.player.resting) KT.text.draw('Istirahat... stamina pulih', 640, 664, 16, '#b8ff9d', 'center');
    }
  }
};
