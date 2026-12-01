KT.dismiss = function() {
  if(KT.s.phase==='dawn') {KT.s.phase='play';KT.keys={};}
  else if(KT.s.phase==='title'||KT.s.phase==='won'||KT.s.phase==='lost') KT.start();
};
