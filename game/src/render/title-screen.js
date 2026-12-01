KT.drawTitle = function() {
  KT.ctx.fillStyle='#082536dd';KT.ctx.fillRect(0,0,1280,720);
  KT.text('NUSA TENGGARA  /  SEBUAH CATATAN BERTAHAN',86,83,12,KT.P.foam,800);
  KT.text('KARANG',81,164,78,KT.P.white,800);KT.text('TENGGELAM',81,245,78,KT.P.gold,800);
  KT.wrap('7 hari, 6 pasang naik, 10 kerajinan, 4 masakan, 18 bintang, 1 rakit — selamat dari atol yang tenggelam',86,319,660,23,KT.P.white,34);
  KT.wrap('Setiap fajar, laut mengambil pantai untuk selamanya. Ambil yang terancam. Bangun ke tengah. Berlayar sebelum fajar hari 8.',86,431,620,17,KT.P.dim,26);
  KT.box(86,528,345,55,10,'#e6c27f');KT.text('ENTER / KLIK · MULAI BERTAHAN',258,555,13,KT.P.ink,800,'center');
  KT.text('WASD / PANAH · GERAK    SHIFT · LARI    TAHAN E · AMBIL / SELAM',86,620,12,KT.P.dim,600);
  KT.text('C · KERAJINAN    1–6 · MAKAN    E · SERANG / BERLAYAR    M · SUARA',86,646,12,KT.P.dim,600);
  KT.box(840,172,348,363,20,'#154451','#5d8e81');KT.text('LAUT TAK MENUNGGU.',1014,208,16,KT.P.gold,800,'center');
  for(var i=0;i<6;i++){var width=240-i*28;KT.box(1014-width/2,251+i*31,width,18,4,i===3?'#e9bd77':'#81b597');KT.text('FAJAR '+(i+2),1170,260+i*31,8,KT.P.dim,600,'right');}
  KT.text('HARI 5 · PASANG BESAR / −52 m',1014,467,11,KT.P.gold,800,'center');KT.text('1 RAKIT. SATU KESEMPATAN PULANG.',1014,501,10,KT.P.white,700,'center');
};
