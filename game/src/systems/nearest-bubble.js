KT.nearestBubble = function() {
  return KT.s.bubbles.filter(function(n) {return KT.distance(n,KT.s.player)<=37;}).sort(function(a,b) {return KT.distance(a,KT.s.player)-KT.distance(b,KT.s.player);})[0];
};
