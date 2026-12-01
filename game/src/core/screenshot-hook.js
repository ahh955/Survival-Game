KT.setupShot = function(shot) {
  KT.start();var s=KT.s;s.day=shot==='night'?4:shot==='win'?7:3;
  var tides=s.day-1+(s.day>=5?1:0);s.radius=258-tides*26;s.lost=258-s.radius;
  s.nodes=s.nodes.filter(function(n){return Math.hypot(n.x,n.y)<s.radius;});s.drowned=78-s.nodes.length;
  s.clock=shot==='night'?88:37;s.stars=shot==='win'?18:6;s.raft=shot==='win'?4:2;
  s.inv={wood:18,fiber:12,stone:8,coconut:6,fish:4,meat:3,grillFish:2,grillMeat:1,grillCoco:2,soup:1};
  s.buildings=[{id:'fire',x:-42,y:15,lit:true},{id:'shelter',x:35,y:24},{id:'spear',x:0,y:0}];
  s.player.x=-12;s.player.y=-3;s.player.hunger=73;s.player.hp=94;s.player.stamina=82;
  s.tools=['Kapak Tajam'];s.salvages=3;
  s.logs=['HARI 2: +14 kayu, 2 kerajinan, 3 bintang — bangun rakit sebelum pasang besar','HARI 1: +12 kayu, 2 kerajinan, 3 bintang — kumpulkan pantai bertanda !'];
  if(shot==='night') {s.buildings.push({id:'torch',x:-12,y:-3});s.boars=[{x:140,y:-65,hp:30,cooldown:0}];s.storm=false;}
  if(shot==='craft') s.menu=true;
  if(shot==='win') KT.end('won','Layar terangkat. Pulang sebelum atol hilang.');
  s.toast=null;KT.shot=true;
};
