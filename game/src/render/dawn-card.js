KT.drawDawnCard = function() {
  var r=KT.s.report;KT.ctx.fillStyle='#061c2bd9';KT.ctx.fillRect(0,143,1280,546);
  KT.box(335,189,610,440,22,'#123a44','#a8b98a');KT.text('CATATAN FAJAR / HARI '+r.day,640,227,13,KT.P.foam,800,'center');
  KT.text('Pantai mundur. Kamu bertahan.',640,270,27,KT.P.white,800,'center');
  for(var i=0;i<3;i++)KT.star(578+i*62,327,23,i<r.stars);
  KT.text('+'+r.wood+' KAYU     '+r.built+' KERAJINAN     '+r.stars+' BINTANG',640,379,13,KT.P.gold,800,'center');
  KT.wrap(r.tip,389,418,502,16,KT.P.white,24);
  KT.text(r.unlock?'ALAT BARU · '+r.unlock:'Besok: kumpulkan, bangun, makan, hindari luka.',640,488,13,KT.P.foam,700,'center');
  KT.text('HARI '+KT.s.day+' · HILANG '+KT.s.lost+' m · '+KT.s.drowned+' SUMBER TENGGELAM',640,530,11,KT.P.dim,600,'center');
  KT.box(433,557,414,43,9,'#e1bf7c');KT.text('ENTER / E / KLIK · LANJUTKAN',640,579,12,KT.P.ink,800,'center');
};
