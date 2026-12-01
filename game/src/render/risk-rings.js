KT.drawRisk = function() {
  KT.riskNodes().forEach(function(n) {
    var p=KT.project(n),pulse=1+Math.sin(KT.time*3+n.id)*0.12;
    KT.ring(p.x,p.y,20*pulse,13*pulse,'#ffcf7688',1.5);
    KT.circle(p.x+13,p.y-18,7,'#e6b360');KT.text('!',p.x+13,p.y-17,11,'#4b4129',800,'center');
  });
};
