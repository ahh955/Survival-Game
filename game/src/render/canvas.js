// KARANG TENGGELAM — canvas setup + tiny drawing helpers.
KT.canvas = {
  el: null, ctx: null,
  init: function () {
    this.el = document.getElementById('game');
    this.ctx = this.el.getContext('2d');
    KT.input.attachCanvas(this.el);
  },
  clear: function () {
    this.ctx.fillStyle = '#0b4d6e';
    this.ctx.fillRect(0, 0, KT.config.W, KT.config.H);
  },
  circle: function (x, y, r, fill) {
    var c = this.ctx;
    c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fillStyle = fill; c.fill();
  },
  rect: function (x, y, w, h, fill) {
    this.ctx.fillStyle = fill;
    this.ctx.fillRect(x, y, w, h);
  },
  ring: function (x, y, r, w, stroke) {
    var c = this.ctx;
    c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
    c.lineWidth = w; c.strokeStyle = stroke; c.stroke();
  }
};
