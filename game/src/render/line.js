KT.line = function(x1,y1,x2,y2,color,width) {
  var c=KT.ctx;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.strokeStyle=color;c.lineWidth=width||1;c.lineCap='round';c.stroke();
};
