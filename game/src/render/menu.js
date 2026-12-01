// KARANG TENGGELAM — craft menu + help overlay (canvas-drawn, mouse + keys).
KT.menu = {
  rects: [],
  draw: function () {
    var c = KT.canvas.ctx, s = KT.state;
    if (!s.menu) return;
    c.fillStyle = 'rgba(3, 20, 35, 0.82)';
    c.fillRect(0, 0, KT.config.W, KT.config.H);
    if (s.menu === 'craft') this.drawCraft();
    else if (s.menu === 'help') this.drawHelp();
  },
  drawCraft: function () {
    var c = KT.canvas.ctx, s = KT.state;
    var px = 320, py = 110, pw = 640, ph = 460;
    c.fillStyle = '#0b2c44';
    c.fillRect(px, py, pw, ph);
    c.strokeStyle = '#ffd43b'; c.lineWidth = 2;
    c.strokeRect(px, py, pw, ph);
    KT.text.draw('KERAJINAN  (C untuk tutup)', px + 24, py + 40, 24, '#ffffff', 'left');
    KT.text.draw('Klik atau tekan 1-4 untuk membuat', px + 24, py + 66, 15, '#ffe9a8', 'left');
    this.rects = [];
    var rows = KT.craft.list();
    for (var i = 0; i < rows.length; i++) {
      var r = rows[i];
      var y = py + 92 + i * 88;
      var chk = KT.craft.canMake(r);
      var done = r.built();
      c.fillStyle = done ? 'rgba(64,192,87,0.18)' : (chk.ok ? 'rgba(255,255,255,0.07)' : 'rgba(255,107,107,0.10)');
      c.fillRect(px + 16, y, pw - 32, 76);
      this.rects.push({ x: px + 16, y: y, w: pw - 32, h: 76, key: r.key });
      KT.text.draw((i + 1) + '. ' + r.name + (r.key === 'raft' ? '  (' + s.built.raft + '/' + KT.config.RAFT_PARTS + ')' : ''), px + 30, y + 28, 20, done ? '#b8ff9d' : '#ffffff', 'left');
      KT.text.draw(r.desc, px + 30, y + 52, 14, '#cfe8ff', 'left');
      var costBits = [];
      for (var k in r.cost) {
        var have = s.inv[k] || 0, need = r.cost[k];
        costBits.push(KT.names.items[k] + ' ' + have + '/' + need);
      }
      KT.text.draw(costBits.join('   '), px + 30, y + 70, 14, chk.ok || done ? '#b8ff9d' : '#ff9d5c', 'left');
      KT.text.draw(done ? 'SELESAI' : (chk.ok ? 'BUAT' : chk.why), px + pw - 30, y + 30, 16, done ? '#b8ff9d' : (chk.ok ? '#ffd43b' : '#ff9d5c'), 'right');
    }
    KT.text.draw('Rakit: ' + s.raft + '%  ·  Kayu ' + s.inv.wood + '  ·  Serat ' + s.inv.fiber, px + 24, py + ph - 18, 15, '#ffffff', 'left');
  },
  drawHelp: function () {
    var c = KT.canvas.ctx;
    var px = 380, py = 130, pw = 520, ph = 420;
    c.fillStyle = '#0b2c44';
    c.fillRect(px, py, pw, ph);
    c.strokeStyle = '#ffd43b'; c.lineWidth = 2;
    c.strokeRect(px, py, pw, ph);
    KT.text.draw('CARA MAIN  (H untuk tutup)', px + 24, py + 40, 22, '#ffffff', 'left');
    for (var i = 0; i < KT.help.length; i++) {
      var row = KT.help[i];
      KT.text.draw(row[0], px + 28, py + 84 + i * 32, 17, '#ffd43b', 'left');
      KT.text.draw(row[1], px + 210, py + 84 + i * 32, 17, '#ffffff', 'left');
    }
    KT.text.draw('Tujuan: selesaikan rakit sebelum fajar hari ke-7.', px + 28, py + ph - 24, 15, '#ffe9a8', 'left');
  },
  update: function () {
    var s = KT.state;
    if (!s.menu) return;
    if (KT.input.mouse.clicked) {
      var m = KT.input.mouse;
      for (var i = 0; i < this.rects.length; i++) {
        var r = this.rects[i];
        if (m.clickX >= r.x && m.clickX <= r.x + r.w && m.clickY >= r.y && m.clickY <= r.y + r.h) {
          KT.craft.tryMake(r.key);
          return;
        }
      }
    }
    if (s.menu === 'craft') {
      var keys = ['Digit1', 'Digit2', 'Digit3', 'Digit4'];
      var rows = KT.craft.list();
      for (var j = 0; j < keys.length; j++) {
        if (KT.input.pressed([keys[j]])) KT.craft.tryMake(rows[j].key);
      }
    }
  }
};
