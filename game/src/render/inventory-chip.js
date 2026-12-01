KT.inventoryChip = function(id,x,y,index) {
  var count=KT.s.inv[id];KT.box(x,y,127,34,6,'#173c45','#34545b');
  KT.circle(x+13,y+17,4,index<3?'#c7b181':index<6?'#9ac1b5':'#e7a867');
  KT.text(KT.itemNames[id],x+24,y+12,10,count?KT.P.white:KT.P.dim,600);KT.text(count,x+115,y+18,15,count?KT.P.gold:KT.P.dim,800,'right');
};
