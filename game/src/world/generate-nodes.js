KT.generateNodes = function() {
  var types = ['palm','pandan','stone','driftwood','crab','fish'], nodes = [];
  for (var i = 0; i < 78; i++) {
    var a = i * 2.399963 + KT.random() * 0.3;
    var r = 62 + Math.sqrt(KT.random()) * 188;
    nodes.push({id:i,type:types[i % 6],x:Math.cos(a)*r,y:Math.sin(a)*r});
  }
  return nodes;
};
