KT.drawBubbles = function() {
  KT.s.bubbles.forEach(function(b) {
    var p=KT.project(b);KT.ring(p.x,p.y,13,8,'#ddf6dfbb',1);
    KT.ring(p.x-3,p.y-9,3,3,'#ddf6df',1);KT.ring(p.x+5,p.y-16,2,2,'#ddf6df',1);
  });
};
