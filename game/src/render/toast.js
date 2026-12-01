// KARANG TENGGELAM — toasts: short messages that fade, bottom-left.
KT.toast = {
  push: function (text, color) {
    var s = KT.state;
    s.toasts.push({ text: text, color: color || '#ffffff', t: 0 });
    if (s.toasts.length > 4) s.toasts.shift();
  },
  update: function (dt) {
    var s = KT.state;
    for (var i = s.toasts.length - 1; i >= 0; i--) {
      s.toasts[i].t += dt;
      if (s.toasts[i].t > 4.5) s.toasts.splice(i, 1);
    }
  },
  draw: function () {
    var s = KT.state;
    for (var i = 0; i < s.toasts.length; i++) {
      var t = s.toasts[i];
      var alpha = t.t > 3.5 ? Math.max(0, 1 - (t.t - 3.5)) : 1;
      var c = KT.canvas.ctx;
      c.globalAlpha = alpha;
      KT.text.draw(t.text, 16, 596 - (s.toasts.length - 1 - i) * 24, 16, t.color, 'left');
      c.globalAlpha = 1;
    }
  }
};
