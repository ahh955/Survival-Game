// KARANG TENGGELAM — draw the living things: player, boars, crabs, fish, gulls.
KT.renderEntities = {
  draw: function () {
    var s = KT.state;
    for (var i = 0; i < s.fishes.length; i++) this.drawFish(s.fishes[i]);
    for (var j = 0; j < s.crabs.length; j++) this.drawCrab(s.crabs[j]);
    for (var k = 0; k < s.boars.length; k++) this.drawBoar(s.boars[k]);
    for (var m = 0; m < s.gulls.length; m++) this.drawGull(s.gulls[m]);
    this.drawPlayer();
  },
  drawFish: function (f) {
    var c = KT.canvas.ctx;
    var bob = Math.sin(f.phase) * 2;
    KT.canvas.circle(f.x, f.y + bob, 5, '#4dabf7');
    c.fillStyle = '#4dabf7';
    c.beginPath(); c.moveTo(f.x - 5, f.y + bob); c.lineTo(f.x - 11, f.y - 4 + bob); c.lineTo(f.x - 11, f.y + 4 + bob); c.closePath(); c.fill();
  },
  drawCrab: function (cr) {
    KT.canvas.circle(cr.x, cr.y, 7, '#e8590c');
    KT.canvas.circle(cr.x - 9, cr.y - 3, 3, '#e8590c');
    KT.canvas.circle(cr.x + 9, cr.y - 3, 3, '#e8590c');
    KT.canvas.circle(cr.x - 2, cr.y - 5, 1.5, '#222');
    KT.canvas.circle(cr.x + 2, cr.y - 5, 1.5, '#222');
  },
  drawBoar: function (b) {
    var c = KT.canvas.ctx;
    c.save(); c.translate(b.x, b.y);
    KT.canvas.circle(0, 0, 15, '#5c3d2e');
    KT.canvas.circle(-12, 6, 6, '#4a2f23');
    KT.canvas.circle(12, 6, 6, '#4a2f23');
    KT.canvas.circle(16, -2, 5, '#6b4a35');
    KT.canvas.circle(-14, -10, 4, '#6b4a35');
    KT.canvas.circle(14, -10, 4, '#6b4a35');
    KT.canvas.circle(10, -6, 2, '#ff0000');
    c.strokeStyle = '#fff'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(18, 2); c.lineTo(22, -3); c.stroke();
    c.restore();
    KT.text.draw('' + b.hp, b.x - 6, b.y - 22, 12, '#ff6b6b', 'left');
  },
  drawGull: function (g) {
    var c = KT.canvas.ctx;
    var p = KT.gulls.pos(g);
    var flap = Math.sin(KT.water.phase * 3 + g.a * 5) * 4;
    c.strokeStyle = 'rgba(255,255,255,0.9)'; c.lineWidth = 2;
    c.beginPath();
    c.moveTo(p.x - 10, p.y + flap); c.quadraticCurveTo(p.x, p.y - 4, p.x + 10, p.y + flap);
    c.stroke();
  },
  drawPlayer: function () {
    var c = KT.canvas.ctx, s = KT.state, p = s.player;
    var x = p.x, y = p.y;
    // Shadow.
    KT.canvas.circle(x, y + 10, 12, 'rgba(0,0,0,0.25)');
    // Spear behind the body when carried.
    if (p.hasSpear) {
      var sa = p.dir + (p.attackT > 0 ? -0.9 + (0.35 - p.attackT) * 3.2 : 0.35);
      c.strokeStyle = '#8b6b3d'; c.lineWidth = 4;
      c.beginPath();
      c.moveTo(x - Math.cos(sa) * 22, y - Math.sin(sa) * 22);
      c.lineTo(x + Math.cos(sa) * 26, y + Math.sin(sa) * 26);
      c.stroke();
      KT.canvas.circle(x + Math.cos(sa) * 28, y + Math.sin(sa) * 28, 3, '#adb5bd');
    }
    // Body: shirt, head, hat.
    KT.canvas.circle(x, y + 2, 12, '#1971c2');
    KT.canvas.circle(x, y - 8, 9, '#f2c89b');
    KT.canvas.circle(x, y - 12, 10, '#e8590c'); // sun hat
    KT.canvas.circle(x, y - 12, 6, '#f08c00');
    // Facing tick.
    KT.canvas.circle(x + Math.cos(p.dir) * 12, y + Math.sin(p.dir) * 12, 3, '#222');
    // Gather progress ring.
    if (p.gatherT > 0 && p.gatherTarget) {
      var mod = KT.gather.modFor(p.gatherTarget.type);
      var frac = 1 - (p.gatherT / mod.time);
      c.beginPath(); c.arc(x, y - 26, 12, -Math.PI / 2, -Math.PI / 2 + frac * Math.PI * 2);
      c.lineWidth = 4; c.strokeStyle = '#ffd43b'; c.stroke();
    }
    if (p.resting) KT.text.draw('Z z', x + 12, y - 22, 14, '#ffffff', 'left');
    if (p.sprinting) KT.particles.trail(x, y);
  }
};
