KT.drawLostShore = function() {
  var p=KT.project({x:0,y:0}),c=KT.ctx;
  KT.ellipse(p.x,p.y+7,293,232,'#45b7a32c');
  c.setLineDash([4,9]);KT.ring(p.x,p.y,258*1.12,258*0.88,'#b5eee445',1);c.setLineDash([]);
  if(KT.s.lost>0) {KT.text('GARIS PANTAI SEMULA',p.x, p.y+235,10,'#c1e5d2aa',500,'center');}
};
