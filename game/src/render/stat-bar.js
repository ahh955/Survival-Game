KT.statBar = function(label,value,x,y,color) {
  KT.text(label,x,y,11,KT.P.dim,700);KT.text(Math.round(value)+'/100',1238,y,12,KT.P.white,800,'right');
  KT.box(x,y+13,264,7,4,'#2b4b51');KT.box(x,y+13,264*Math.max(0,value)/100,7,4,color);
};
