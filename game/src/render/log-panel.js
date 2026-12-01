KT.drawLog = function() {
  var s=KT.s;KT.box(106,477,207,119,10,'#092d3bdc','#8abda633');KT.text('CATATAN FAJAR',121,494,10,KT.P.foam,800);
  if(!s.logs.length)KT.wrap('Belum ada catatan. Setiap fajar menilai usahamu.',121,517,178,10,KT.P.dim,15);
  else s.logs.slice(0,2).forEach(function(log,i){KT.wrap(log,121,515+i*39,178,9,KT.P.dim,12);});
  if(s.logs.length>2)KT.text('+'+(s.logs.length-2)+' catatan · buka C',121,582,9,KT.P.dim);
};
