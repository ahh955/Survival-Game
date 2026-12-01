KT.controls = function(key) {
  if(key==='m') {KT.muted=!KT.muted;return;}
  if(KT.s.phase!=='play') {if(key==='enter'||key==='e') KT.dismiss();return;}
  if(key==='e'&&KT.s.raft===4&&KT.distance(KT.s.player,KT.raftSite)<=70) {KT.end('won','Layar terangkat. Pulang sebelum atol hilang.');return;}
  if(key==='c') KT.s.menu=!KT.s.menu;
  if(/^[1-6]$/.test(key)) KT.eat(Number(key)-1);
};
