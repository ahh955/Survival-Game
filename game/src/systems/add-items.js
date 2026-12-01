KT.addItems = function(items) {
  Object.keys(items).forEach(function(id) { KT.s.inv[id] += items[id]; });
  KT.s.metrics.wood += items.wood || 0;
};
