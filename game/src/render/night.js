// KARANG TENGGELAM — night darkness, moonlight, fire glow, storm rain.
KT.renderNight = {
  draw: function () {
    var c = KT.canvas.ctx, s = KT.state, cfg = KT.config;
    var dark = 0;
    if (s.dayTime >= cfg.DAY_PART) {
      var f = (s.dayTime - cfg.DAY_PART) / cfg.NIGHT_PART;
      dark = 0.55 * Math.min(1, f * 2);
    } else if (s.dayTime < 2) {
      dark = 0.55 * Math.max(0, 1 - s.dayTime / 2);
    }
    if (dark > 0) {
      c.fillStyle = 'rgba(4, 12, 40, ' + dark.toFixed(2) + ')';
      c.fillRect(0, 0, cfg.W, cfg.H);
      // Moon.
      KT.canvas.circle(1120, 90, 26, '#f8f9fa');
      KT.canvas.circle(1112, 84, 6, '#dee2e6');
      KT.canvas.circle(1128, 96, 4, '#dee2e6');
    }
    // Campfire glow at night.
    if (s.fire.lit && dark > 0.1) {
      var g = c.createRadialGradient(cfg.FIRE_X, cfg.FIRE_Y, 8, cfg.FIRE_X, cfg.FIRE_Y, 150);
      g.addColorStop(0, 'rgba(255, 170, 60, 0.5)');
      g.addColorStop(1, 'rgba(255, 170, 60, 0)');
      c.fillStyle = g;
      c.beginPath(); c.arc(cfg.FIRE_X, cfg.FIRE_Y, 150, 0, Math.PI * 2); c.fill();
    }
    // Storm rain.
    if (s.storm.active) {
      c.strokeStyle = 'rgba(180, 200, 255, 0.5)';
      c.lineWidth = 2;
      for (var i = 0; i < 60; i++) {
        var rx = (i * 97 + KT.water.phase * 300) % cfg.W;
        var ry = (i * 53 + KT.water.phase * 420) % cfg.H;
        c.beginPath(); c.moveTo(rx, ry); c.lineTo(rx - 8, ry + 18); c.stroke();
      }
    }
  }
};
