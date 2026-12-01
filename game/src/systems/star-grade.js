KT.grade = function(metrics) {
  var values={gathered:Math.min(1,metrics.gathered/9),built:Math.min(1,metrics.built),eaten:Math.min(1,metrics.eaten),damage:KT.clamp(1-metrics.damage/35,0,1)};
  var keys=Object.keys(values),total=keys.reduce(function(sum,k){return sum+values[k];},0);
  keys.sort(function(a,b){return values[a]-values[b];});
  return {stars:total>=3.3?3:total>=1.8?2:1,weakest:keys[0]};
};
