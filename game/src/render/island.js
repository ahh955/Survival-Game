KT.drawIsland = function() {
  var p=KT.project({x:0,y:0}),r=KT.s.radius;
  KT.ellipse(p.x,p.y+9,r*1.12+20,r*0.88+15,'#90dec773');
  KT.ring(p.x,p.y,r*1.12+10,r*0.88+8,'#dbf6d6a0',2);
  KT.ellipse(p.x,p.y+5,r*1.12,r*0.88, '#b58e55');
  KT.ellipse(p.x,p.y,r*1.12,r*0.88,KT.P.sand);
  KT.ellipse(p.x-3,p.y-3,Math.max(15,r-24)*1.12,Math.max(15,r-24)*0.88,'#92a568');
  KT.ellipse(p.x-7,p.y-4,Math.max(10,r-39)*1.12,Math.max(10,r-39)*0.88,'#77965f');
  for(var i=0;i<48;i++) {
    var a=i*2.39996,d=(0.2+(i%9)/12)*Math.max(10,r-18);
    var q=KT.project({x:Math.cos(a)*d,y:Math.sin(a)*d});
    KT.line(q.x,q.y,q.x+3,q.y-2,i%3?'#bdc17b66':'#4c795866',1);
  }
};
