KT.drawWorld = function() {
  KT.drawSea();KT.drawLostShore();KT.drawIsland();KT.drawRisk();KT.drawBubbles();KT.drawRaft();
  KT.s.nodes.slice().sort(function(a,b){return a.y-b.y;}).forEach(KT.drawNode);
  KT.drawBuildings();KT.drawPlayer();KT.s.boars.forEach(KT.drawBoar);KT.drawNight();KT.drawWeather();KT.drawThreat();KT.drawPrompt();KT.drawLocation();
};
