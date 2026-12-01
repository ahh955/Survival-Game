// KARANG TENGGELAM — keyboard + mouse input, edge-triggered presses.
KT.input = (function () {
  var down = {}, just = {};
  var mouse = { x: 640, y: 360, clicked: false, clickX: 0, clickY: 0 };
  function codeOf(e) { return e.code || e.key; }
  window.addEventListener('keydown', function (e) {
    var c = codeOf(e);
    if (!down[c]) just[c] = true;
    down[c] = true;
    if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab'].indexOf(c) >= 0) {
      e.preventDefault();
    }
  });
  window.addEventListener('keyup', function (e) { down[codeOf(e)] = false; });
  window.addEventListener('blur', function () { down = {}; });
  return {
    mouse: mouse,
    attachCanvas: function (canvas) {
      canvas.addEventListener('mousemove', function (e) {
        var r = canvas.getBoundingClientRect();
        mouse.x = (e.clientX - r.left) * (canvas.width / r.width);
        mouse.y = (e.clientY - r.top) * (canvas.height / r.height);
      });
      canvas.addEventListener('mousedown', function (e) {
        var r = canvas.getBoundingClientRect();
        mouse.clickX = (e.clientX - r.left) * (canvas.width / r.width);
        mouse.clickY = (e.clientY - r.top) * (canvas.height / r.height);
        mouse.clicked = true;
      });
    },
    isDown: function (names) {
      for (var i = 0; i < names.length; i++) if (down[names[i]]) return true;
      return false;
    },
    pressed: function (names) {
      for (var i = 0; i < names.length; i++) if (just[names[i]]) return true;
      return false;
    },
    endFrame: function () {
      just = {};
      mouse.clicked = false;
    }
  };
})();
