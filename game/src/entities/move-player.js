KT.movePlayer = function(dt) {
  var p = KT.s.player, k = KT.keys;
  var x = (k.d||k.arrowright?1:0)-(k.a||k.arrowleft?1:0), y = (k.s||k.arrowdown?1:0)-(k.w||k.arrowup?1:0);
  var moving = x || y, run = moving && k.shift && p.stamina > 2;
  if (moving) {
    var speed = KT.T.speed * (run?1.65:1) * (KT.s.tools.includes('Sepatu Karang')?1.15:1);
    var length = Math.hypot(x,y); p.x += x/length*speed*dt; p.y += y/length*speed*dt;
  }
  p.stamina = KT.clamp(p.stamina + dt*(run?-18:KT.nearBuilding('shelter',65)?20:10),0,100);
  KT.clampPlayer();
};
