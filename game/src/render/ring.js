KT.ring = function(x,y,rx,ry,color,width) {var c=KT.ctx;c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.strokeStyle=color;c.lineWidth=width||2;c.stroke();};
