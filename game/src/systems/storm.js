KT.storm = function(dt) {
  var s=KT.s;
  s.storm=KT.isNight()&&KT.stormSchedule(s.day)&&s.clock>KT.T.nightAt+9;
  if(s.storm) {
    s.buildings.forEach(function(b){if(b.id==='fire') b.lit=false;});
    if(!KT.nearBuilding('shelter',65)) KT.damage(dt*0.65);
  }
};
