KT.drawBoar = function(b) {
  var p=KT.project(b);KT.ellipse(p.x,p.y+7,18,6,'#0b273755');KT.ellipse(p.x,p.y-3,17,11,'#634e4a');
  KT.circle(p.x-13,p.y-6,9,'#80625a');KT.ellipse(p.x-19,p.y-2,6,4,'#be9382');
  KT.line(p.x-8,p.y+3,p.x-10,p.y+10,'#423b3c',4);KT.line(p.x+10,p.y+3,p.x+12,p.y+10,'#423b3c',4);
  KT.line(p.x-15,p.y,p.x-19,p.y+5,'#eee3bd',2);KT.circle(p.x-15,p.y-8,2,'#ffbc78');
};
