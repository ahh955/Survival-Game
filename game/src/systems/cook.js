KT.cook = function(index) {
  var s=KT.s,d=KT.dishes[index],fire=KT.nearBuilding('fire',100);
  if(s.phase!=='play'||!d) return false;
  if(s.storm||!fire||!fire.lit) {KT.toast('Perlu api menyala dalam 100 m · tunggu hujan reda');return false;}
  if(!KT.canPay(d.cost)) {KT.toast('Bahan masakan belum cukup');return false;}
  KT.pay(d.cost); s.inv[d.id]++; KT.toast(d.name+' siap · +'+d.food+' lapar');KT.sound(720);return true;
};
