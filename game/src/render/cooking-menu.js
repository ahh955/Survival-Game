KT.drawCookingMenu = function() {
  var fire=KT.nearBuilding('fire',100),ready=fire&&fire.lit&&!KT.s.storm;
  KT.text('DAPUR PANTAI',706,185,15,KT.P.gold,800);KT.text(ready?'API MENYALA · KLIK UNTUK MEMASAK':'PERLU API MENYALA DEKATMU',706,209,10,ready?KT.P.foam:KT.P.red,700);
  KT.dishes.forEach(function(d,i){var y=228+i*60;KT.box(706,y,414,54,7,'#20434a','#436169');KT.text(d.name,721,y+17,14,KT.P.white,800);KT.text('+'+d.food+' LAPAR',1105,y+17,11,KT.P.gold,800,'right');KT.text(Object.keys(d.cost).map(function(k){return d.cost[k]+' '+KT.itemNames[k];}).join(' + ')+'  →  simpan di tas',721,y+38,10,KT.P.dim);});
  KT.box(706,492,414,46,8,'#d6b476');KT.text('MAKAN SUP IKAN ('+KT.s.inv.soup+')  ·  +55 LAPAR',913,515,12,KT.P.ink,800,'center');
};
