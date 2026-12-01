KT.drawInventory = function() {
  KT.text('PERBEKALAN',974,320,11,KT.P.dim,800);KT.text('1–6 MAKAN',1238,320,9,KT.P.dim,600,'right');
  KT.items.forEach(function(id,i){KT.inventoryChip(id,974+(i%2)*137,337+Math.floor(i/2)*41,i);});
};
