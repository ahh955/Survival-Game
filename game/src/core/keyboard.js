KT.keyboard = function() {
  window.addEventListener('keydown',function(event) {
    var key=event.key.toLowerCase();
    if(['arrowup','arrowdown','arrowleft','arrowright',' ','enter'].includes(key)) event.preventDefault();
    KT.keys[key]=true;if(!event.repeat) KT.controls(key);
  });
  window.addEventListener('keyup',function(event){KT.keys[event.key.toLowerCase()]=false;});
  window.addEventListener('blur',function(){KT.keys={};});
};
