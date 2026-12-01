KT.boot = function() {
  KT.canvas=document.getElementById('game');KT.ctx=KT.canvas.getContext('2d');
  KT.seed(20261130);KT.s=KT.newState();KT.s.nodes=KT.generateNodes();
  KT.keyboard();KT.pointer();
  var shot=new URLSearchParams(window.location.search).get('shot');
  if(['day','night','craft','win'].includes(shot)) KT.setupShot(shot);
  requestAnimationFrame(KT.frame);
};
window.addEventListener('load',KT.boot);
