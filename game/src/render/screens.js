// KARANG TENGGELAM — title, pause, win, lose screens.
KT.screens = {
  draw: function () {
    var s = KT.state;
    if (s.phase === 'title') this.drawTitle();
    else if (s.phase === 'paused') this.drawPaused();
    else if (s.phase === 'won') this.drawWon();
    else if (s.phase === 'lost') this.drawLost();
  },
  drawTitle: function () {
    var c = KT.canvas.ctx, s = KT.state;
    c.fillStyle = 'rgba(3, 20, 35, 0.78)';
    c.fillRect(0, 0, KT.config.W, KT.config.H);
    KT.text.draw(KT.names.title, 640, 130, 72, '#ffd43b', 'center');
    KT.text.draw(KT.names.subtitle, 640, 172, 24, '#ffffff', 'center');
    // The twist, in a box.
    c.fillStyle = 'rgba(255, 180, 77, 0.16)';
    c.fillRect(290, 200, 700, 86);
    c.strokeStyle = '#ffb14d'; c.lineWidth = 2;
    c.strokeRect(290, 200, 700, 86);
    KT.text.draw('SETIAP MALAM PASANG NAIK. PULAU MENYUSUT.', 640, 232, 20, '#ffb14d', 'center');
    KT.text.draw('Kumpulkan kayu, bangun rakit, dan kabur sebelum fajar hari ke-7!', 640, 264, 18, '#ffffff', 'center');
    // Controls, two columns.
    for (var i = 0; i < KT.help.length; i++) {
      var row = KT.help[i];
      var col = i < 5 ? 0 : 1;
      var yy = 320 + (i % 5) * 30;
      var xx = col === 0 ? 330 : 700;
      KT.text.draw(row[0], xx, yy, 16, '#ffd43b', 'left');
      KT.text.draw(row[1], xx + 130, yy, 16, '#ffffff', 'left');
    }
    var tip = KT.tips[Math.floor(s.time / 6) % KT.tips.length];
    KT.text.draw('TIP: ' + tip, 640, 520, 16, '#b8ff9d', 'center');
    if (Math.floor(s.time * 1.4) % 2 === 0) {
      KT.text.draw('TEKAN ENTER UNTUK MULAI', 640, 590, 26, '#ffffff', 'center');
    }
    KT.text.draw('7 hari  ·  6 pasang naik  ·  4 resep kerajinan  ·  1 rakit', 640, 640, 16, '#ffe9a8', 'center');
  },
  drawPaused: function () {
    var c = KT.canvas.ctx;
    c.fillStyle = 'rgba(3, 20, 35, 0.7)';
    c.fillRect(0, 0, KT.config.W, KT.config.H);
    KT.text.draw('JEDA', 640, 330, 56, '#ffffff', 'center');
    KT.text.draw('Tekan P untuk lanjut  ·  H untuk bantuan', 640, 380, 18, '#ffe9a8', 'center');
  },
  breakdown: function () {
    var s = KT.state;
    return [
      'Hari bertahan: ' + s.day + ' / 7',
      'Rakit: ' + s.raft + '%  (' + s.built.raft + '/' + KT.config.RAFT_PARTS + ' bagian)',
      'Sumber dikumpulkan: ' + s.stats.gathered,
      'Babi dikalahkan: ' + s.stats.boarsKilled,
      'Kerajinan dibuat: ' + s.stats.crafted
    ];
  },
  drawWon: function () {
    var c = KT.canvas.ctx, s = KT.state;
    c.fillStyle = 'rgba(3, 40, 25, 0.82)';
    c.fillRect(0, 0, KT.config.W, KT.config.H);
    KT.text.draw(KT.names.win, 640, 150, 34, '#b8ff9d', 'center');
    KT.text.draw('Kamu berlayar meninggalkan atol sebelum ia tenggelam.', 640, 196, 20, '#ffffff', 'center');
    var lines = this.breakdown();
    for (var i = 0; i < lines.length; i++) {
      KT.text.draw(lines[i], 640, 260 + i * 34, 20, '#ffffff', 'center');
    }
    KT.text.draw('SKOR AKHIR: ' + s.score, 640, 480, 32, '#ffd43b', 'center');
    if (Math.floor(s.time * 1.4) % 2 === 0) {
      KT.text.draw('TEKAN ENTER UNTUK MAIN LAGI', 640, 550, 22, '#ffffff', 'center');
    }
  },
  drawLost: function () {
    var c = KT.canvas.ctx, s = KT.state;
    c.fillStyle = 'rgba(40, 8, 8, 0.82)';
    c.fillRect(0, 0, KT.config.W, KT.config.H);
    KT.text.draw('GAME OVER', 640, 150, 56, '#ff6b6b', 'center');
    KT.text.draw(KT.score.loseText(), 640, 210, 22, '#ffffff', 'center');
    var lines = this.breakdown();
    for (var i = 0; i < lines.length; i++) {
      KT.text.draw(lines[i], 640, 280 + i * 34, 20, '#ffffff', 'center');
    }
    KT.text.draw('SKOR: ' + s.score, 640, 500, 30, '#ffd43b', 'center');
    if (Math.floor(s.time * 1.4) % 2 === 0) {
      KT.text.draw('TEKAN ENTER UNTUK COBA LAGI', 640, 560, 22, '#ffffff', 'center');
    }
  }
};
