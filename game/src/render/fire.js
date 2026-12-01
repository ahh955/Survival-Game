KT.drawFire = function(b) {
  var p=KT.project(b);KT.ring(p.x,p.y,16,9,'#c5c2a2',4);
  KT.line(p.x-9,p.y+3,p.x+8,p.y-3,'#72533e',4);KT.line(p.x+7,p.y+4,p.x-7,p.y-4,'#72533e',4);
  if(b.lit) {
    var c=KT.ctx,g=c.createRadialGradient(p.x,p.y,1,p.x,p.y,55);g.addColorStop(0,'#ffd88a44');g.addColorStop(1,'#ffd88a00');KT.circle(p.x,p.y,55,g);
    KT.ellipse(p.x,p.y-10,8,14,'#ef8d44');KT.ellipse(p.x+1,p.y-8,4,10,'#ffe298');
  }else KT.text('×',p.x,p.y-12,18,'#ced6c7',600,'center');
};
