KT.logbook = function(report) {
  KT.s.logs.unshift('HARI '+report.day+': +'+report.wood+' kayu, '+report.built+' kerajinan, '+report.stars+' bintang — '+report.tip);
  KT.s.logs=KT.s.logs.slice(0,5);
};
