KT.dive = function(bubble) {
  var s=KT.s;
  if (!bubble || !s.bubbles.includes(bubble)) return false;
  KT.damage(KT.isNight()?12:6);
  if (s.phase!=='play') return false;
  s.player.hunger=Math.max(0,s.player.hunger-4);
  KT.addItems(KT.yields[bubble.type]); s.salvages++; s.metrics.gathered++;
  s.bubbles.splice(s.bubbles.indexOf(bubble),1); KT.toast('Selamatkan '+KT.nodeNames[bubble.type]+' · sekali pasang saja');
  KT.sound(280); return true;
};
