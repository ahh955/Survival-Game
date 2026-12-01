KT.nextRadius = function() { return Math.max(50, KT.s.radius - KT.T.tide * (KT.kingTide(KT.s.day + 1) ? 2 : 1)); };
