KT.nearestNode = function() {
  return KT.s.nodes.filter(function(n) { return KT.distance(n,KT.s.player)<=42; }).sort(function(a,b) {return KT.distance(a,KT.s.player)-KT.distance(b,KT.s.player);})[0];
};
