KT.drawForecast = function() {
  var f=KT.forecast(),s=KT.s;KT.box(0,78,1280,65,0,'#153d46');
  KT.box(22,91,190,37,7,'#f3cd83');KT.text('PASANG NAIK '+KT.formatTime(110-s.clock),117,110,13,KT.P.ink,800,'center');
  KT.text('FAJAR  /  −'+f.loss+' m PANTAI',235,101,12,KT.P.white,800);
  KT.text(f.risk+' sumber daya terancam  ·  ikuti tanda !',235,122,11,KT.P.dim);
  KT.text('MALAM INI',570,100,9,KT.P.dim,700);KT.text('BADAI '+f.storm+'%',570,120,15,f.storm>=70?KT.P.gold:KT.P.white,800);
  KT.text(f.king?'⚠ PASANG BESAR BESOK':'TUJUAN · BERLAYAR SEBELUM FAJAR HARI 8',790,110,f.king?15:11,f.king?KT.P.gold:KT.P.foam,800);
};
