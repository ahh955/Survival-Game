KT.drawWeather = function() {
  if(!KT.s.storm)return;
  KT.ctx.fillStyle='#112e4266';KT.ctx.fillRect(0,145,942,545);
  for(var i=0;i<110;i++){var x=(i*127+KT.time*160)%950,y=145+(i*89+KT.time*330)%540;KT.line(x,y,x-7,y+17,'#a9d1de77',1);}
  KT.text('BADAI · CARI PONDOK PANGGUNG',46,194,11,KT.P.gold,800);
};
