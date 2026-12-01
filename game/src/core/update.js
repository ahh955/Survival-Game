KT.update = function(dt) {
  if(KT.shot||KT.s.phase!=='play') return;
  var s=KT.s;
  if(s.toast) {s.toast.life-=dt;if(s.toast.life<=0)s.toast=null;}
  if(s.menu) return;
  s.attack=Math.max(0,s.attack-dt);
  KT.movePlayer(dt);KT.interact(dt);
  if(s.phase!=='play')return;
  KT.hunger(dt);KT.storm(dt);KT.trap(dt);KT.boarMotion(dt);
  if(s.phase==='play') KT.daynight(dt);
};
