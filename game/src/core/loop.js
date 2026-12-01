// KARANG TENGGELAM — fixed-timestep game loop. No wall-clock in gameplay.
KT.loop = {
  last: 0, acc: 0, STEP: 1 / 60, running: false, still: false,
  start: function () {
    var self = this;
    this.running = true;
    this.last = 0;
    function frame(ts) {
      if (!self.running) return;
      if (self.last === 0) self.last = ts;
      var dt = (ts - self.last) / 1000;
      self.last = ts;
      if (dt > 0.25) dt = 0.25;
      if (!self.still) {
        self.acc += dt;
        var n = 0;
        while (self.acc >= self.STEP && n < 5) {
          if (KT.update) KT.update(self.STEP);
          self.acc -= self.STEP;
          n++;
        }
      } else {
        if (KT.update) KT.update(0);
      }
      if (KT.render) KT.render();
      if (KT.input) KT.input.endFrame();
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  },
  stop: function () { this.running = false; }
};
