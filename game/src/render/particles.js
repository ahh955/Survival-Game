// KARANG TENGGELAM — particles: hit bursts, spear swoosh, sprint trail.
KT.particles = {
  list: [],
  burst: function (x, y, color, n) {
    for (var i = 0; i < n; i++) {
      var a = KT.rng.range(0, Math.PI * 2);
      var sp = KT.rng.range(40, 140);
      this.list.push({ x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, t: 0, life: 0.5, color: color, size: KT.rng.range(2, 5) });
    }
  },
  swoosh: function (x, y, dir) {
    for (var i = 0; i < 6; i++) {
      this.list.push({ x: x + KT.rng.range(-8, 8), y: y + KT.rng.range(-8, 8), vx: Math.cos(dir) * 90, vy: Math.sin(dir) * 90, t: 0, life: 0.25, color: '#ffffff', size: 2 });
    }
  },
  trail: function (x, y) {
    if (KT.rng.chance(0.4)) {
      this.list.push({ x: x + KT.rng.range(-8, 8), y: y + 10, vx: 0, vy: 12, t: 0, life: 0.4, color: '#e7f5ff', size: 3 });
    }
  },
  update: function (dt) {
    for (var i = this.list.length - 1; i >= 0; i--) {
      var p = this.list[i];
      p.t += dt;
      p.x += p.vx * dt; p.y += p.vy * dt;
      if (p.t >= p.life) this.list.splice(i, 1);
    }
  },
  draw: function () {
    var c = KT.canvas.ctx;
    for (var i = 0; i < this.list.length; i++) {
      var p = this.list[i];
      c.globalAlpha = 1 - p.t / p.life;
      KT.canvas.circle(p.x, p.y, p.size, p.color);
    }
    c.globalAlpha = 1;
  }
};
