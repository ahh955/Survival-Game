KT.drawRaft = function() {
  var p=KT.project(KT.raftSite),s=KT.s,c=KT.ctx;
  c.setLineDash([3,5]);KT.ring(p.x,p.y,39,22,'#e4ecb977',1);c.setLineDash([]);
  if(s.raft>0) {
    for(var i=0;i<5;i++){KT.line(p.x-23+i*11,p.y-11,p.x-23+i*11,p.y+13,'#775a3f',9);KT.line(p.x-23+i*11,p.y-12,p.x-23+i*11,p.y+10,'#c9a66d',5);}
    KT.line(p.x-26,p.y-5,p.x+26,p.y-5,'#65553c',2);KT.line(p.x-26,p.y+7,p.x+26,p.y+7,'#65553c',2);
  }
  if(s.raft>=2)KT.box(p.x-21,p.y-10,42,20,2,'#d4b77c88');
  if(s.raft>=3)KT.line(p.x,p.y,p.x,p.y-56,'#74563a',4);
  if(s.raft===4){c.beginPath();c.moveTo(p.x+3,p.y-55);c.lineTo(p.x+3,p.y-12);c.lineTo(p.x+35,p.y-17);c.closePath();c.fillStyle='#f4e9c7';c.fill();KT.line(p.x+6,p.y-48,p.x+28,p.y-20,'#e4ad69',2);}
  KT.text('RAKIT '+s.raft+'/4',p.x,p.y-69,10,'#fff1c6',800,'center');
};
