KT.render = function() {
  KT.ctx.clearRect(0,0,1280,720);KT.drawWorld();KT.drawHud();
  if(KT.s.phase==='title')KT.drawTitle();
  else if(KT.s.phase==='dawn')KT.drawDawnCard();
  else if(KT.s.phase==='won'||KT.s.phase==='lost')KT.drawEndCard();
  else if(KT.s.menu)KT.drawCraftMenu();
};
