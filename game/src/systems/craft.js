KT.craft = function(index) {
  var s=KT.s, r=KT.recipes[index];
  if (s.phase!=='play' || !r) return false;
  if (index>=6 && (KT.distance(s.player,KT.raftSite)>76 || s.raft!==index-6)) {
    KT.toast('Dekati lokasi rakit · pasang bagian secara berurutan'); return false;
  }
  if (index<6 && s.buildings.some(function(b){return b.id===r.id;})) {KT.toast('Sudah dibuat');return false;}
  if (!KT.canPay(r.cost)) {KT.toast('Bahan belum cukup');return false;}
  KT.pay(r.cost);
  if(index>=6) s.raft++;
  else s.buildings.push({id:r.id,x:s.player.x,y:s.player.y,lit:!s.storm});
  s.metrics.built++; KT.toast(r.name+' selesai'); KT.sound(660); return true;
};
