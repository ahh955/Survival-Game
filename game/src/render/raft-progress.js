KT.drawRaftProgress = function() {
  KT.text('JALAN PULANG',974,564,11,KT.P.dim,800);KT.text(KT.s.raft+'/4 RAKIT',1238,564,14,KT.P.gold,800,'right');
  ['LUNAS','DEK','TIANG','LAYAR'].forEach(function(label,i){KT.box(974+i*68,584,59,29,5,i<KT.s.raft?'#d7b578':'#294951');KT.text(label,1003+i*68,599,8,i<KT.s.raft?KT.P.ink:KT.P.dim,800,'center');});
  KT.wrap(KT.s.raft===4?'Rakit siap. Dekati lokasi & tekan E.':'12 kayu + 8 serat. Bangun di pusat atol.',974,632,264,11,KT.P.dim,16);
};
