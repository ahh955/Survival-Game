KT.pointer = function() {
  KT.canvas.addEventListener('pointerdown',function(event) {
    var rect=KT.canvas.getBoundingClientRect(),x=(event.clientX-rect.left)*1280/rect.width,y=(event.clientY-rect.top)*720/rect.height;
    if(KT.s.phase!=='play') {KT.dismiss();return;}
    if(x>1140&&y<60) {KT.s.menu=!KT.s.menu;return;}
    if(!KT.s.menu) return;
    if(y>580) {KT.s.menu=false;return;}
    if(x>=110&&x<=690&&y>=178&&y<558) KT.craft(Math.floor((y-178)/38));
    if(x>=706&&x<=1120&&y>=228&&y<468) KT.cook(Math.floor((y-228)/60));
    if(x>=706&&y>=492&&y<=538) KT.eatSoup();
  });
};
