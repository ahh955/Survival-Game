KT.drawCraftMenu = function() {
  KT.ctx.fillStyle='#031a25c9';KT.ctx.fillRect(0,143,1280,546);
  KT.box(86,151,1058,500,17,'#0c2e3a','#9cac80');KT.text('KERAJINAN / 10 CARA BERTAHAN',110,163,11,KT.P.gold,800);
  KT.recipes.forEach(KT.menuRow);KT.drawCookingMenu();
  KT.text('ALAT: '+(KT.s.tools.join(' · ')||'3 bintang sehari membuka alat baru'),110,576,11,KT.P.foam,700);
  KT.s.logs.forEach(function(log,i){KT.text(log,110,593+i*10,8,KT.P.dim);});
  KT.text('C / KLIK DI BAWAH UNTUK KEMBALI',1117,633,10,KT.P.gold,700,'right');
};
