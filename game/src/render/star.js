KT.star = function(x,y,r,filled) {
  var c=KT.ctx;c.beginPath();
  for(var i=0;i<10;i++){var a=-Math.PI/2+i*Math.PI/5,d=i%2?r*0.45:r;c.lineTo(x+Math.cos(a)*d,y+Math.sin(a)*d);}
  c.closePath();c.fillStyle=filled?KT.P.gold:'#32505a';c.fill();
};
