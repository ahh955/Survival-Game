KT.hunger = function(dt) {
  var p=KT.s.player;
  p.hunger=Math.max(0,p.hunger-dt*(KT.isNight()?0.36:0.23));
  if(p.hunger<=0) KT.damage(dt*2.2);
  if(p.hunger>75 && !KT.s.storm) p.hp=Math.min(100,p.hp+dt*0.16);
};
