// KARANG TENGGELAM — WebAudio only. Every sound is synthesized, no files.
KT.audio = (function () {
  var ctx = null, master = null, waveNodes = null;
  function ensure() {
    if (ctx) return true;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0.5;
      master.connect(ctx.destination);
      return true;
    } catch (e) { return false; }
  }
  function tone(freq, dur, type, vol, slideTo) {
    if (!ensure() || KT.state.muted) return;
    try {
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.type = type || 'sine';
      o.frequency.setValueAtTime(freq, ctx.currentTime);
      if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, ctx.currentTime + dur);
      g.gain.setValueAtTime(vol || 0.2, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
      o.connect(g); g.connect(master);
      o.start(); o.stop(ctx.currentTime + dur);
    } catch (e) { /* audio is decoration, never fatal */ }
  }
  function noise(dur, vol, filterFreq) {
    if (!ensure() || KT.state.muted) return;
    try {
      var len = Math.floor(ctx.sampleRate * dur);
      var buf = ctx.createBuffer(1, len, ctx.sampleRate);
      var d = buf.getChannelData(0);
      for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
      var src = ctx.createBufferSource(); src.buffer = buf;
      var f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = filterFreq || 1200;
      var g = ctx.createGain(); g.gain.value = vol || 0.25;
      src.connect(f); f.connect(g); g.connect(master);
      src.start();
    } catch (e) { /* ignore */ }
  }
  return {
    unlock: function () { ensure(); if (ctx && ctx.state === 'suspended') ctx.resume(); },
    gather: function () { tone(520, 0.09, 'triangle', 0.22, 760); },
    chop: function () { noise(0.08, 0.3, 900); tone(180, 0.07, 'square', 0.12); },
    craft: function () { tone(440, 0.1, 'triangle', 0.22); setTimeout(function () { tone(660, 0.12, 'triangle', 0.22); }, 90); },
    hit: function () { noise(0.12, 0.35, 700); tone(140, 0.12, 'sawtooth', 0.2, 70); },
    hurt: function () { tone(220, 0.18, 'sawtooth', 0.25, 110); },
    eat: function () { tone(600, 0.07, 'sine', 0.2, 900); },
    warning: function () { tone(330, 0.16, 'square', 0.16, 330); setTimeout(function () { tone(330, 0.16, 'square', 0.16); }, 200); },
    splash: function () { noise(0.25, 0.2, 600); },
    tide: function () { noise(0.6, 0.22, 400); tone(98, 0.5, 'sine', 0.16, 65); },
    win: function () {
      var notes = [523, 659, 784, 1047];
      notes.forEach(function (f, i) { setTimeout(function () { tone(f, 0.22, 'triangle', 0.24); }, i * 130); });
    },
    lose: function () {
      var notes = [392, 330, 262, 196];
      notes.forEach(function (f, i) { setTimeout(function () { tone(f, 0.28, 'sine', 0.22); }, i * 170); });
    },
    waves: function () {
      // Quiet looping surf bed. Started once, after the first gesture.
      if (!ensure() || waveNodes || KT.state.muted) return;
      try {
        var len = ctx.sampleRate * 2;
        var buf = ctx.createBuffer(1, len, ctx.sampleRate);
        var d = buf.getChannelData(0);
        for (var i = 0; i < len; i++) d[i] = Math.sin(i / len * Math.PI * 2) * 0.4 + (Math.random() * 2 - 1) * 0.12;
        var src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
        var f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 500;
        var g = ctx.createGain(); g.gain.value = 0.05;
        src.connect(f); f.connect(g); g.connect(master);
        src.start();
        waveNodes = { src: src, gain: g };
      } catch (e) { /* ignore */ }
    }
  };
})();
