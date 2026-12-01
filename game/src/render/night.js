KT.drawNight = function() {
  if(!KT.isNight())return;
  KT.ctx.fillStyle='#061b4d80';KT.ctx.fillRect(0,145,942,545);
  var p=KT.project(KT.s.player),g=KT.ctx.createRadialGradient(p.x,p.y,5,p.x,p.y,120);g.addColorStop(0,'#ffe9ac22');g.addColorStop(1,'#ffe9ac00');KT.circle(p.x,p.y,120,g);
  KT.circle(810,211,19,'#e7ecd2');KT.circle(817,205,17,'#24475d');
  KT.text('MALAM · JANGAN JAUH DARI PONDOK',110,174,10,'#d0d9e8',700);
};
