// KARANG TENGGELAM — readable text: bold, dark outline, high contrast.
KT.text = {
  draw: function (str, x, y, size, color, align, font) {
    var c = KT.canvas.ctx;
    c.font = 'bold ' + size + 'px ' + (font || '"Trebuchet MS", Verdana, sans-serif');
    c.textAlign = align || 'left';
    c.textBaseline = 'alphabetic';
    c.lineWidth = Math.max(3, size / 5);
    c.strokeStyle = 'rgba(0, 20, 30, 0.85)';
    c.strokeText(str, x, y);
    c.fillStyle = color || '#ffffff';
    c.fillText(str, x, y);
  },
  plain: function (str, x, y, size, color, align) {
    var c = KT.canvas.ctx;
    c.font = size + 'px "Trebuchet MS", Verdana, sans-serif';
    c.textAlign = align || 'left';
    c.textBaseline = 'alphabetic';
    c.fillStyle = color || '#ffffff';
    c.fillText(str, x, y);
  },
  width: function (str, size, bold) {
    var c = KT.canvas.ctx;
    c.font = (bold ? 'bold ' : '') + size + 'px "Trebuchet MS", Verdana, sans-serif';
    return c.measureText(str).width;
  }
};
