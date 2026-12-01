KT.menuRow = function(recipe,index) {
  var y=178+index*38,s=KT.s,built=index>=6?s.raft>index-6:s.buildings.some(function(b){return b.id===recipe.id;}),afford=KT.canPay(recipe.cost);
  KT.box(110,y,580,34,6,built?'#31594d':afford?'#224b50':'#173841','#436169');
  KT.text(built?'✓':String(index+1).padStart(2,'0'),126,y+17,12,built?KT.P.foam:KT.P.dim,800);
  KT.text(recipe.name,155,y+12,12,built?KT.P.foam:KT.P.white,800);
  KT.text(recipe.desc,155,y+26,9,KT.P.dim);
  var cost=Object.keys(recipe.cost).map(function(k){return recipe.cost[k]+' '+KT.itemNames[k];}).join(' + ');
  KT.text(built?'SELESAI':cost,675,y+17,10,afford?KT.P.gold:KT.P.dim,700,'right');
};
