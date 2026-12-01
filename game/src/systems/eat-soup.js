KT.eatSoup = function() {
  if(KT.s.phase!=='play'||KT.s.inv.soup<1) return false;
  KT.s.inv.soup--;KT.s.player.hunger=KT.clamp(KT.s.player.hunger+55,0,100);KT.s.metrics.eaten++;
  KT.toast('Sup Ikan · +55 lapar');return true;
};
