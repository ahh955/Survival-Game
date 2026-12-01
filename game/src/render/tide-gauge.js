KT.drawTideGauge = function() {
  var s=KT.s;KT.box(22,159,66,302,16,'#092e3bcf','#97cbb044');
  KT.text('PASANG',55,182,9,KT.P.foam,800,'center');
  for(var i=0;i<6;i++) {
    var y=417-i*36,active=s.day-1>i;
    KT.box(39,y,31,17,4,active?'#f4c77b':'#335c61');
    KT.text(i+2,30,y+9,9,KT.P.dim,600,'center');
    if(i===3)KT.text('◆',77,y+8,10,KT.P.gold,700,'center');
  }
  KT.text('6 × NAIK',55,442,8,KT.P.dim,600,'center');
};
