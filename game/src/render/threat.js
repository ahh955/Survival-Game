KT.drawThreat = function() {
  var s=KT.s,b=s.boars.slice().sort(function(a,b){return KT.distance(a,s.player)-KT.distance(b,s.player);})[0];
  if(!b)return;
  var p=KT.project(b),d=Math.round(KT.distance(b,s.player));
  KT.ring(p.x,p.y,28+Math.sin(KT.time*4)*2,21,'#ff746c',2);KT.text('BABI '+d+' m',p.x,p.y-36,12,'#ffb4a0',800,'center');
  if(p.x<24||p.x>922||p.y<170||p.y>674) {
    var x=KT.clamp(p.x,30,910),y=KT.clamp(p.y,178,666),c=KT.ctx,angle=Math.atan2(p.y-390,p.x-486);
    c.save();c.translate(x,y);c.rotate(angle);c.beginPath();c.moveTo(12,0);c.lineTo(-8,-8);c.lineTo(-8,8);c.closePath();c.fillStyle=KT.P.red;c.fill();c.restore();
  }
};
