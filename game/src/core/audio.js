KT.sound = function(frequency) {
  if (KT.muted) return;
  try {
    KT.audio = KT.audio || new (window.AudioContext || window.webkitAudioContext)();
    var o = KT.audio.createOscillator(), g = KT.audio.createGain(), now = KT.audio.currentTime;
    o.type = 'sine'; o.frequency.setValueAtTime(frequency, now);
    g.gain.setValueAtTime(0.055, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    o.connect(g); g.connect(KT.audio.destination); o.start(); o.stop(now + 0.2);
  } catch (_) { /* Audio is optional when unavailable. */ }
};
