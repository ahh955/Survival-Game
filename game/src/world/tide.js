KT.tide = function() {
  var s = KT.s, radius = KT.nextRadius(), drowned = KT.riskNodes();
  s.bubbles = drowned.map(function(n) {
    var a = Math.atan2(n.y,n.x);
    return {x:Math.cos(a)*(radius-8),y:Math.sin(a)*(radius-8),type:n.type,id:n.id};
  });
  s.nodes = s.nodes.filter(function(n) { return Math.hypot(n.x,n.y) <= radius; });
  s.drowned += drowned.length; s.lost += s.radius-radius; s.radius = radius;
  s.buildings = s.buildings.filter(function(b) { return Math.hypot(b.x,b.y) < radius; });
  KT.clampPlayer();
};
