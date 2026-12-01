KT.eat = function(index) {
  var ids=['fish','meat','coconut','grillFish','grillMeat','grillCoco'],foods=[12,14,18,42,45,26],id=ids[index];
  if(KT.s.phase!=='play'||!id||KT.s.inv[id]<1) return false;
  KT.s.inv[id]--;KT.s.player.hunger=KT.clamp(KT.s.player.hunger+foods[index],0,100);
  KT.s.metrics.eaten++;KT.toast(KT.itemNames[id]+' · +'+foods[index]);KT.sound(440);return true;
};
