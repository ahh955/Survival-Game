KT.drawCrab = function(x,y) {
  for(var i=-1;i<=1;i++){KT.line(x-4,y,x-12,y+i*5,'#9f613d',2);KT.line(x+4,y,x+12,y+i*5,'#9f613d',2);}
  KT.ellipse(x,y,7,5,'#d68250');KT.circle(x-4,y-5,2,'#f3b777');KT.circle(x+4,y-5,2,'#f3b777');
};
