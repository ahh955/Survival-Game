KT.drawNode = function(node) {
  var p=KT.project(node),draw={palm:KT.drawPalm,driftwood:KT.drawDriftwood,stone:KT.drawStone,pandan:KT.drawPandan,crab:KT.drawCrab,fish:KT.drawFishspot};
  draw[node.type](p.x,p.y);
};
