KT.formatTime = function(seconds) {
  var n = Math.max(0, Math.ceil(seconds));
  return String(Math.floor(n / 60)).padStart(2, '0') + ':' + String(n % 60).padStart(2, '0');
};
