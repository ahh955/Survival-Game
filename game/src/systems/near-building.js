KT.nearBuilding = function(id, radius) {
  return KT.s.buildings.find(function(b) { return b.id === id && KT.distance(b,KT.s.player) <= radius; });
};
