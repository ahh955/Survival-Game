// KARANG TENGGELAM — labeled stat bars (health, hunger, stamina).
KT.bars = {
  draw: function (x, y, w, h, frac, color, label, valueText) {
    var c = KT.canvas.ctx;
    KT.text.draw(label, x, y - 4, 13, '#ffffff', 'left');
    c.fillStyle = 'rgba(0,0,0,0.55)';
    c.fillRect(x, y, w, h);
    c.fillStyle = color;
    c.fillRect(x + 1, y + 1, Math.max(0, (w - 2) * KT.utils.clamp(frac, 0, 1)), h - 2);
    c.strokeStyle = 'rgba(255,255,255,0.7)';
    c.lineWidth = 1;
    c.strokeRect(x + 0.5, y + 0.5, w, h);
    if (valueText) KT.text.draw(valueText, x + w + 8, y + h - 2, 13, '#ffffff', 'left');
  }
};
