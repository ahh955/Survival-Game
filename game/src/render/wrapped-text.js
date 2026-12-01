KT.wrap = function(text,x,y,width,size,color,lineHeight) {
  var words=text.split(' '),line='',row=0,c=KT.ctx;c.font='500 '+size+'px "Trebuchet MS", sans-serif';
  words.forEach(function(word) {
    if(c.measureText(line+word).width>width&&line) {KT.text(line.trim(),x,y+row*(lineHeight||size*1.5),size,color);line='';row++;}
    line+=word+' ';
  });
  KT.text(line.trim(),x,y+row*(lineHeight||size*1.5),size,color);
  return (row+1)*(lineHeight||size*1.5);
};
