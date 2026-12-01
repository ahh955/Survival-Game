KT.drawEndCard = function() {
  var s=KT.s,won=s.phase==='won';KT.ctx.fillStyle='#041c2bc9';KT.ctx.fillRect(0,143,1280,546);
  KT.box(345,187,590,442,22,'#103742','#bcbe8a');
  KT.text(won?'01 / PULANG DARI KARANG':'07 / DITELAN LAUT',640,225,12,KT.P.foam,800,'center');
  KT.text(won?'SELAMAT.':'TENGGELAM.',640,281,49,won?KT.P.gold:KT.P.red,800,'center');
  KT.wrap(s.reason||'',390,330,500,16,KT.P.white,25);
  KT.text(KT.score(),640,407,64,KT.P.white,800,'center');KT.text('SKOR BERTAHAN',640,451,11,KT.P.dim,800,'center');
  KT.text(s.raft+'/4 RAKIT     '+s.stars+'/18 BINTANG     '+s.salvages+' SELAM',640,494,14,KT.P.gold,800,'center');
  KT.text('HARI '+Math.min(7,s.day)+'  ·  '+s.lost+' m PANTAI HILANG',640,527,12,KT.P.dim,600,'center');
  KT.box(440,561,400,41,8,'#e1bf7c');KT.text('ENTER / KLIK · COBA LAGI',640,582,12,KT.P.ink,800,'center');
};
