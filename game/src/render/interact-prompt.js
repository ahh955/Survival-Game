KT.drawPrompt = function() {
  var s=KT.s,n=KT.nearestNode(),b=KT.nearestBubble(),message='';
  if(s.raft===4&&KT.distance(s.player,KT.raftSite)<=70)message='E · BERLAYAR / SELAMATKAN DIRI';
  else if(s.boars.some(function(b){return KT.distance(b,s.player)<65;}))message='E · TUSUK DENGAN TOMBAK';
  else if(n)message='TAHAN E · '+KT.nodeNames[n.type].toUpperCase();
  else if(b)message='TAHAN E · MENYELAM / -'+(KT.isNight()?12:6)+' HP';
  else if(KT.nearBuilding('fire',65)&&!KT.nearBuilding('fire',65).lit&&!s.storm)message='E · NYALAKAN API';
  else if(KT.distance(s.player,KT.raftSite)<76)message='C · RAKIT / BANGUN 4 BAGIAN';
  if(!message)return;
  KT.box(300,609,372,41,12,'#092c3be8','#a0c7b54d');KT.text(message,486,628,12,KT.P.white,800,'center');
  if(s.progress>0)KT.box(310,645,352*Math.min(1,s.progress),3,1,KT.P.gold);
};
