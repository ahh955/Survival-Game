KT.frame = function(now) {
  var dt=Math.min(0.05,(now-(KT.lastFrame||now))/1000);KT.lastFrame=now;KT.time=now/1000;
  KT.update(dt);KT.render();requestAnimationFrame(KT.frame);
};
