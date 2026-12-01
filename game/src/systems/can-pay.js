KT.canPay = function(cost) { return Object.keys(cost).every(function(id) { return KT.s.inv[id] >= cost[id]; }); };
