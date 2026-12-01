// KARANG TENGGELAM — draw the island: water, sand, grass, nodes, buildings, raft.
KT.renderIsland = {
  draw: function () {
    var c = KT.canvas.ctx, s = KT.state, cfg = KT.config;
    var cx = cfg.ISLAND_CX, cy = cfg.ISLAND_CY;
    var shore = KT.island.shoreRadius();
    // Deep water.
    var g = c.createRadialGradient(cx, cy, shore * 0.4, cx, cy, 720);
    g.addColorStop(0, '#0e6d94'); g.addColorStop(1, '#073a56');
    c.fillStyle = g;
    c.fillRect(0, 0, cfg.W, cfg.H);
    // Shallows.
    KT.canvas.circle(cx, cy, shore + 46, '#2fa8c9');
    KT.canvas.circle(cx, cy, shore + 30, '#5cc4d8');
    // Sand, then grass, then the rock heart.
    KT.canvas.circle(cx, cy, shore, '#ecd49a');
    KT.canvas.circle(cx, cy, Math.max(40, shore - 42), '#7cb95c');
    KT.canvas.circle(cx, cy, 70, '#8a8f96');
    KT.canvas.circle(cx, cy, 52, '#9aa0a8');
    // Wave lines on the shore.
    c.strokeStyle = 'rgba(255,255,255,0.55)';
    c.lineWidth = 3;
    for (var w = 0; w < 3; w++) {
      c.beginPath();
      c.arc(cx, cy, shore + 8 + w * 14 + KT.water.wave(w), 0, Math.PI * 2);
      c.stroke();
    }
    // Resource nodes.
    for (var i = 0; i < s.nodes.length; i++) this.drawNode(s.nodes[i]);
    // Buildings.
    if (s.built.campfire) this.drawFire(cfg.FIRE_X, cfg.FIRE_Y);
    if (s.built.shelter) this.drawShelter(cfg.SHELTER_X, cfg.SHELTER_Y);
    this.drawRaftSite();
    // Beach props.
    for (var j = 0; j < KT.props.list.length; j++) {
      var pr = KT.props.list[j];
      if (pr.kind === 'shell') KT.canvas.circle(pr.x, pr.y, 4, '#ffffff');
      else if (pr.kind === 'star') KT.canvas.circle(pr.x, pr.y, 5, '#ff9d5c');
      else KT.canvas.circle(pr.x, pr.y, 3, '#6b7280');
    }
  },
  drawNode: function (n) {
    var c = KT.canvas.ctx;
    var dim = n.amount <= 0;
    if (n.type === 'palm') {
      c.strokeStyle = '#7a5230'; c.lineWidth = 6;
      c.beginPath(); c.moveTo(n.x, n.y + 14); c.lineTo(n.x, n.y - 16); c.stroke();
      var fr = dim ? '#5d8a4a' : '#2f9e44';
      KT.canvas.circle(n.x - 12, n.y - 20, 10, fr);
      KT.canvas.circle(n.x + 12, n.y - 20, 10, fr);
      KT.canvas.circle(n.x, n.y - 28, 11, fr);
      if (n.amount > 0) { KT.canvas.circle(n.x + 8, n.y - 8, 5, '#8b5a2b'); KT.canvas.circle(n.x - 6, n.y - 6, 5, '#8b5a2b'); }
    } else if (n.type === 'rock') {
      KT.canvas.circle(n.x, n.y, 16, dim ? '#7d838c' : '#9aa0a8');
      KT.canvas.circle(n.x - 9, n.y + 6, 9, '#848b94');
      KT.canvas.circle(n.x + 10, n.y + 5, 8, '#b9bfc7');
    } else if (n.type === 'bush') {
      var b = dim ? '#4c7a3d' : '#3d8b40';
      KT.canvas.circle(n.x - 8, n.y, 9, b); KT.canvas.circle(n.x + 8, n.y, 9, b);
      KT.canvas.circle(n.x, n.y - 8, 10, b);
      if (n.amount > 0) { KT.canvas.circle(n.x - 4, n.y - 4, 3, '#ffd27d'); KT.canvas.circle(n.x + 5, n.y - 2, 3, '#ffd27d'); }
    } else if (n.type === 'fishspot') {
      KT.canvas.ring(n.x, n.y, 16 + Math.sin(KT.water.phase * 2) * 3, 2, 'rgba(255,255,255,0.8)');
      KT.canvas.circle(n.x, n.y, 5, '#1c7ed6');
      KT.text.draw('~', n.x - 4, n.y + 4, 12, '#ffffff', 'left');
    } else if (n.type === 'drift') {
      c.save(); c.translate(n.x, n.y); c.rotate(0.5);
      c.fillStyle = '#8b6b3d'; c.fillRect(-18, -5, 36, 10);
      c.fillStyle = '#6b4e26'; c.fillRect(-18, -5, 36, 3);
      c.restore();
    } else if (n.type === 'coconut') {
      KT.canvas.circle(n.x, n.y, 7, '#8b5a2b');
      KT.canvas.circle(n.x - 3, n.y - 2, 2, '#5d3a17');
    }
  },
  drawFire: function (x, y) {
    var c = KT.canvas.ctx, s = KT.state;
    KT.canvas.circle(x, y, 14, '#6b7280');
    KT.canvas.circle(x - 8, y + 6, 5, '#4b5563');
    KT.canvas.circle(x + 9, y + 5, 5, '#4b5563');
    if (s.fire.lit) {
      var fl = 12 + Math.sin(KT.water.phase * 6) * 3;
      KT.canvas.circle(x, y - 4, fl, '#ff922b');
      KT.canvas.circle(x, y - 6, fl * 0.6, '#ffd43b');
    } else {
      KT.text.draw('x', x - 4, y + 4, 12, '#333', 'left');
    }
  },
  drawShelter: function (x, y) {
    var c = KT.canvas.ctx;
    c.fillStyle = '#8b6b3d';
    c.beginPath(); c.moveTo(x - 26, y + 14); c.lineTo(x, y - 22); c.lineTo(x + 26, y + 14); c.closePath(); c.fill();
    c.fillStyle = '#5d4220';
    c.beginPath(); c.moveTo(x - 10, y + 14); c.lineTo(x, y - 4); c.lineTo(x + 10, y + 14); c.closePath(); c.fill();
    c.fillStyle = '#a98467'; c.fillRect(x - 26, y + 12, 52, 4);
  },
  drawRaftSite: function () {
    var c = KT.canvas.ctx, s = KT.state, cfg = KT.config;
    var x = cfg.RAFT_SITE_X, y = cfg.RAFT_SITE_Y;
    KT.canvas.ring(x, y, 34, 2, 'rgba(255,255,255,0.5)');
    KT.text.draw('RAKIT', x, y - 40, 13, '#ffffff', 'center');
    // Logs appear as parts are built.
    for (var i = 0; i < s.built.raft; i++) {
      c.fillStyle = i % 2 ? '#a98467' : '#8b6b3d';
      c.fillRect(x - 26 + i * 4, y - 12 + i * 7, 52 - i * 8, 6);
    }
    if (s.built.raft >= cfg.RAFT_PARTS) {
      // Mast + leaf sail on the finished raft.
      c.strokeStyle = '#5d4220'; c.lineWidth = 4;
      c.beginPath(); c.moveTo(x, y - 8); c.lineTo(x, y - 42); c.stroke();
      c.fillStyle = '#2f9e44';
      c.beginPath(); c.moveTo(x, y - 42); c.lineTo(x + 22, y - 24); c.lineTo(x, y - 20); c.closePath(); c.fill();
    } else {
      KT.text.draw(s.built.raft + '/' + cfg.RAFT_PARTS, x, y + 30, 14, '#ffffff', 'center');
    }
  }
};
