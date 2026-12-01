KT.drawHeader = function() {
  var s=KT.s;KT.box(0,0,1280,78,0,'#08232e');
  KT.text('KARANG',28,28,22,KT.P.white,800);KT.text('TENGGELAM',135,28,22,KT.P.gold,800);
  KT.text('ATOL TERAKHIR  /  INDONESIA',29,56,10,KT.P.dim,600);
  KT.text('HARI '+Math.min(7,s.day)+'/7',415,30,23,KT.P.white,800);
  KT.text(KT.isNight()?'MALAM':'SIANG',416,55,10,KT.P.gold,700);
  KT.text('HILANG '+s.lost+' m',576,29,18,KT.P.white,800);
  KT.text(s.drowned+' SUMBER DAYA TENGGELAM',576,53,10,KT.P.dim,600);
  KT.star(837,29,11,true);KT.text(s.stars+'/18',858,29,20,KT.P.gold,800);
  KT.text('BINTANG BERTAHAN',824,53,9,KT.P.dim,600);
  KT.box(1148,16,108,43,10,s.menu?'#d3ad69':'#183f48','#52716b');KT.text('C  KERAJINAN',1202,38,11,s.menu?KT.P.ink:KT.P.white,800,'center');
  KT.text(KT.muted?'M · SENYAP':'M · SUARA',1019,38,10,KT.P.dim,600,'center');
};
