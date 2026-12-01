KT.drawPlayer = function() {
  var p=KT.project(KT.s.player),c=KT.ctx;
  KT.ellipse(p.x,p.y+7,11,5,'#163e4155');
  KT.line(p.x-4,p.y+2,p.x-6,p.y+8,'#203c48',4);KT.line(p.x+4,p.y+2,p.x+6,p.y+8,'#203c48',4);
  KT.box(p.x-8,p.y-17,16,20,5,'#e87752','#ffd59a');KT.circle(p.x,p.y-23,8,'#ddb37d');
  KT.ellipse(p.x,p.y-29,13,4,'#e9d39a');KT.ellipse(p.x,p.y-31,7,4,'#d8ba7e');
  KT.line(p.x-7,p.y-11,p.x-12,p.y-1,'#dbaf7b',4);KT.line(p.x+7,p.y-11,p.x+12,p.y-3,'#dbaf7b',4);
  if(KT.s.buildings.some(function(b){return b.id==='spear';})) {KT.line(p.x+13,p.y+5,p.x+17,p.y-32,'#624a35',2);KT.line(p.x+17,p.y-32,p.x+18,p.y-38,'#d7e0ce',3);}
  if(KT.s.buildings.some(function(b){return b.id==='torch';})) {KT.line(p.x-13,p.y-3,p.x-17,p.y-24,'#70543b',3);KT.ellipse(p.x-17,p.y-29,4,8,'#ffd478');}
  if(KT.s.attack>0) {c.save();c.globalAlpha=KT.s.attack;KT.ring(p.x,p.y,35,24,'#fff0b2',3);c.restore();}
};
