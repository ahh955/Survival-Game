KT.boarMotion = function(dt) {
  var s = KT.s, p = s.player, torch = s.buildings.some(function(b){return b.id==='torch';});
  s.boars.forEach(function(b) {
    var d = KT.distance(b,p), dx = (p.x-b.x)/(d||1), dy = (p.y-b.y)/(d||1);
    var speed = torch && d < 150 ? -65 : d < 230 ? 48 : 12;
    b.x += dx*speed*dt; b.y += dy*speed*dt; b.cooldown -= dt;
    if (d < 21 && b.cooldown <= 0) { KT.damage(12); b.cooldown = 1.5; KT.sound(90); }
  });
};
