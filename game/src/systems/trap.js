KT.trap = function(dt) {
  if(!KT.s.buildings.some(function(b){return b.id==='trap';})) return;
  KT.s.trapClock+=dt;
  if(KT.s.trapClock>=28) {KT.s.trapClock-=28;KT.addItems({meat:1});KT.toast('Perangkap · +1 daging');}
};
