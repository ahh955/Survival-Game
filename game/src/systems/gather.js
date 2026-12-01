KT.gather = function(node) {
  var s=KT.s;
  if (!node || !s.nodes.includes(node)) return false;
  var loot=Object.assign({},KT.yields[node.type]);
  if (node.type==='palm' && s.tools.includes('Kapak Tajam')) loot.wood++;
  if (node.type==='fish' && s.buildings.some(function(b){return b.id==='net';})) loot.fish*=2;
  KT.addItems(loot); s.metrics.gathered++; s.nodes.splice(s.nodes.indexOf(node),1);
  KT.toast(KT.nodeNames[node.type]+' · '+Object.keys(loot).map(function(k){return '+'+loot[k]+' '+KT.itemNames[k];}).join(' / '));
  KT.sound(520); return true;
};
