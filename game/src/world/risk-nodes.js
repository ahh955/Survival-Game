KT.riskNodes = function() { var r = KT.nextRadius(); return KT.s.nodes.filter(function(n) { return Math.hypot(n.x,n.y) > r; }); };
