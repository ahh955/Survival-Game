KT.dawn = function() {
  var s=KT.s;
  if(s.day>=7) {s.day=8;KT.end('lost','TENGGELAM · Fajar hari 8.');return;}
  var grade=KT.grade(s.metrics),unlock=null;
  s.stars+=grade.stars;
  if(grade.stars===3&&s.tools.length<KT.unlocks.length) {unlock=KT.unlocks[s.tools.length];s.tools.push(unlock);}
  var report={day:s.day,stars:grade.stars,tip:KT.tips[grade.weakest],unlock:unlock,wood:s.metrics.wood,built:s.metrics.built};
  KT.logbook(report);KT.tide();s.day++;s.clock=0;s.boars=[];s.storm=false;
  s.buildings.forEach(function(b){if(b.id==='fire')b.lit=true;});
  s.metrics=KT.newMetrics();s.menu=false;s.progress=0;s.report=report;s.phase='dawn';KT.sound(880);
};
