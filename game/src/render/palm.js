KT.drawPalm = function(x,y) {
  KT.ellipse(x,y+5,17,7,'#173d3430');KT.line(x,y,x+3,y-35,'#795634',7);KT.line(x-1,y-3,x+2,y-34,'#c19650',2);
  for(var i=0;i<7;i++) {
    var a=i*Math.PI*2/7,ex=x+Math.cos(a)*23,ey=y-37+Math.sin(a)*12;
    KT.line(x+3,y-35,ex,ey,'#1d6751',8);KT.line(x+3,y-37,ex-2,ey-2,'#449261',3);
  }
  KT.circle(x,y-30,4,'#dfb86c');KT.circle(x+7,y-32,3,'#9c743c');
};
