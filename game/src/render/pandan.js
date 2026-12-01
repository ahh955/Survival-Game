KT.drawPandan = function(x,y) {
  for(var i=-2;i<=2;i++){KT.line(x,y+3,x+i*6,y-17+Math.abs(i)*3,'#235e49',4);KT.line(x,y+2,x+i*6+1,y-19+Math.abs(i)*3,'#9ab96b',1);}
};
