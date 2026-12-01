KT.box = function(x,y,w,h,r,color,stroke) {
  var c=KT.ctx;c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=color;c.fill();
  if(stroke){c.strokeStyle=stroke;c.lineWidth=1;c.stroke();}
};
