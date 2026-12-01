KT.drawBuildings = function() {
  KT.s.buildings.forEach(function(b) {
    if(b.id==='fire')KT.drawFire(b);
    if(b.id==='shelter')KT.drawShelter(b);
    if(b.id==='trap'){var p=KT.project(b);KT.box(p.x-10,p.y-7,20,14,3,'#8a6745','#dfc58b');KT.line(p.x-8,p.y,p.x+8,p.y,'#dfc58b',1);}
  });
};
