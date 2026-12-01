KT.text = function(value,x,y,size,color,weight,align) {
  var c=KT.ctx;c.font=(weight||500)+' '+(size||14)+'px "Trebuchet MS", sans-serif';
  c.textAlign=align||'left';c.textBaseline='middle';c.fillStyle=color||KT.P.white;c.fillText(value,x,y);
};
