KT.ellipse = function(x,y,rx,ry,color) {var c=KT.ctx;c.beginPath();c.ellipse(x,y,Math.max(0,rx),Math.max(0,ry),0,0,Math.PI*2);c.fillStyle=color;c.fill();};
