// KARANG TENGGELAM — the tide gauge (7 notches, one per day) + the sun/moon dial.
KT.gauge = {
  drawTide: function (x, y) {
    var c = KT.canvas.ctx, s = KT.state, cfg = KT.config;
    var w = 26, h = 120;
    KT.text.draw('PASANG', x - 4, y - 8, 13, '#ffffff', 'left');
    c.fillStyle = 'rgba(0,0,0,0.55)';
    c.fillRect(x, y, w, h);
    // Water fill: permanent level + tonight's creep.
    var fill = (s.tideLevel + s.tide) / (cfg.DAYS - 1);
    var fh = h * KT.utils.clamp(fill, 0, 1);
    c.fillStyle = '#1c7ed6';
    c.fillRect(x + 1, y + h - fh, w - 2, fh);
    // Notches, one per tide.
    c.strokeStyle = 'rgba(255,255,255,0.85)';
    c.lineWidth = 1;
    for (var i = 1; i < cfg.DAYS; i++) {
      var ny = y + h - (h * i) / (cfg.DAYS - 1);
      c.beginPath(); c.moveTo(x - 3, ny); c.lineTo(x + w + 3, ny); c.stroke();
    }
    c.strokeStyle = 'rgba(255,255,255,0.7)';
    c.strokeRect(x + 0.5, y + 0.5, w, h);
    KT.text.draw('Hari ' + s.day + '/7', x - 4, y + h + 18, 13, '#ffffff', 'left');
  },
  drawDial: function (x, y, r) {
    var c = KT.canvas.ctx, s = KT.state;
    var night = KT.clock.isNight();
    c.strokeStyle = 'rgba(255,255,255,0.8)';
    c.lineWidth = 2;
    c.beginPath(); c.arc(x, y, r, Math.PI, 0); c.stroke();
    var pos = KT.clock.dialPos();
    var ax = x - r + pos * 2 * r;
    var ay = y - Math.sin(pos * Math.PI) * r;
    if (night) {
      KT.canvas.circle(ax, ay, 9, '#f8f9fa');
      KT.canvas.circle(ax - 3, ay - 3, 2, '#dee2e6');
    } else {
      KT.canvas.circle(ax, ay, 10, '#ffd43b');
      for (var i = 0; i < 8; i++) {
        var a = (i / 8) * Math.PI * 2;
        c.beginPath();
        c.moveTo(ax + Math.cos(a) * 12, ay + Math.sin(a) * 12);
        c.lineTo(ax + Math.cos(a) * 16, ay + Math.sin(a) * 16);
        c.stroke();
      }
    }
    KT.text.draw(night ? 'MALAM' : 'SIANG', x, y + 20, 12, '#ffffff', 'center');
  }
};
