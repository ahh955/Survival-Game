KT.drawFishspot = function(x,y) {
  KT.ellipse(x,y,16,9,'#409e9380');KT.ring(x,y,17,10,'#b7ebcd99',1);
  KT.ellipse(x-2,y,7,3,'#dcf0d0');KT.line(x+3,y,x+9,y-4,'#dcf0d0',3);KT.line(x+3,y,x+9,y+4,'#dcf0d0',3);
};
