KT.stormSchedule = function(day) {
  var chance = KT.stormForecast(day);
  return chance === 100 || ((Math.imul(day, 1664525) + 20261130) >>> 0) % 100 < chance;
};
