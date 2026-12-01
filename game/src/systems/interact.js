KT.interact = function(dt) {
  var s=KT.s;
  if(!KT.keys.e) {s.progress=0;s.target=null;return;}
  if(s.raft===4&&KT.distance(s.player,KT.raftSite)<=70) {KT.end('won','Layar terangkat. Pulang sebelum atol hilang.');return;}
  if(KT.attackBoar()) return;
  var fire=KT.nearBuilding('fire',65);
  if(fire&&!fire.lit&&!s.storm) {fire.lit=true;KT.toast('Api dinyalakan kembali');return;}
  var target=KT.nearestNode()||KT.nearestBubble();
  if(!target) {s.progress=0;return;}
  if(s.target!==target) {s.target=target;s.progress=0;}
  if(s.player.stamina<1) {KT.toast('Istirahat sebentar');return;}
  s.player.stamina=Math.max(0,s.player.stamina-dt*13);
  s.progress+=dt*(s.tools.includes('Kapak Tajam')?1.35:1);
  if(s.progress>=1) {
    if(s.nodes.includes(target)) KT.gather(target);else KT.dive(target);
    s.progress=0;s.target=null;
  }
};
