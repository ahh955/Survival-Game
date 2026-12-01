KT.pay = function(cost) { Object.keys(cost).forEach(function(id) { KT.s.inv[id] -= cost[id]; }); };
