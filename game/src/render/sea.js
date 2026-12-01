KT.drawSea = function() {
  var c=KT.ctx,g=c.createLinearGradient(0,100,0,720);g.addColorStop(0,'#124c61');g.addColorStop(1,'#087a81');c.fillStyle=g;c.fillRect(0,0,1280,720);
  for(var i=0;i<45;i++) {
    var x=(i*173+31)%930,y=145+(i*97)%530,drift=Math.sin(KT.time*0.6+i)*7;
    KT.line(x+drift,y,x+22+drift,y,'#ffffff12',1);
    if(i%4===0)KT.line(x+8+drift,y+4,x+35+drift,y+4,'#ffffff0b',1);
  }
  KT.text('L A U T   F L O R E S',120,646,12,'#9fd9d280',600);
  KT.text('08° 36′ S  /  119° 45′ E',120,667,10,'#8ccdc180');
};
