KT.attackBoar = function() {
  var s=KT.s,b=s.boars.find(function(b){return KT.distance(b,s.player)<65;});
  if(!b||s.attack>0||!s.buildings.some(function(b){return b.id==='spear';})) return false;
  b.hp-=s.tools.includes('Tombak Baja')?30:15;s.attack=0.65;KT.sound(130);
  if(b.hp<=0) {s.boars.splice(s.boars.indexOf(b),1);KT.addItems({meat:2});KT.toast('Babi dikalahkan · +2 daging');}
  return true;
};
