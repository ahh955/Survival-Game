KT.drawShelter = function(b) {
  var p=KT.project(b),x=p.x,y=p.y;
  KT.ellipse(x,y+12,31,10,'#23453140');
  [-20,20].forEach(function(dx){KT.line(x+dx,y-8,x+dx,y+13,'#614d36',5);});
  KT.box(x-25,y-16,50,25,2,'#c39c62');
  for(var i=0;i<5;i++)KT.line(x-20+i*10,y-15,x-20+i*10,y+8,'#8a714b',1);
  var c=KT.ctx;c.beginPath();c.moveTo(x-34,y-12);c.lineTo(x,y-44);c.lineTo(x+34,y-12);c.closePath();c.fillStyle='#e0bd75';c.fill();
  for(var j=-24;j<=24;j+=8)KT.line(x,y-40,x+j,y-13,'#aa8f55',1);
};
