KT.spawnBoar = function() {
  var a = KT.random()*Math.PI*2, r = KT.s.radius-15;
  KT.s.boars.push({x:Math.cos(a)*r,y:Math.sin(a)*r,hp:30,cooldown:0});
  KT.toast('Malam tiba · babi liar di pantai');
};
