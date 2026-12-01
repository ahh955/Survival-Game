KT.daynight = function(dt) {
  var old=KT.s.clock;KT.s.clock+=dt;
  if(old<KT.T.nightAt&&KT.isNight()) KT.spawnBoar();
  if(KT.s.clock>=KT.T.dayLength) KT.dawn();
};
