// KARANG TENGGELAM — bootstrap: wire update + render, start the loop.
(function () {
  KT.canvas.init();
  KT.newState();
  KT.shots.seedFromUrl();
  KT.island.genWorld();
  KT.shots.applyScene();

  function startGame() {
    KT.newState();
    KT.island.genWorld();
    KT.state.phase = 'playing';
    KT.audio.unlock();
    KT.audio.waves();
    KT.toast.push(KT.names.objective, '#ffe9a8');
    KT.toast.push('Kumpulkan kayu, batu, dan serat. Tekan C untuk kerajinan.', '#ffffff');
  }

  KT.update = function (dt) {
    var s = KT.state, c = KT.config;
    s.time += dt;
    if (s.phase === 'title') {
      if (KT.input.pressed(c.KEYS.start) || (KT.input.mouse.clicked && !s.menu)) { KT.audio.unlock(); startGame(); }
      if (KT.input.pressed(['KeyH'])) s.menu = s.menu === 'help' ? null : 'help';
      if (s.menu === 'help') KT.menu.update();
      KT.water.update(dt);
      KT.gulls.update(dt);
      return;
    }
    if (s.phase === 'won' || s.phase === 'lost') {
      if (KT.input.pressed(c.KEYS.start) || KT.input.mouse.clicked) startGame();
      KT.water.update(dt);
      return;
    }
    if (s.phase === 'paused') {
      if (KT.input.pressed(c.KEYS.pause) || KT.input.pressed(c.KEYS.start)) s.phase = 'playing';
      return;
    }
    // Playing.
    if (KT.input.pressed(c.KEYS.pause)) { s.phase = 'paused'; return; }
    if (KT.input.pressed(c.KEYS.mute)) {
      s.muted = !s.muted;
      KT.toast.push(s.muted ? 'Suara mati' : 'Suara hidup', '#ffffff');
    }
    if (KT.input.pressed(c.KEYS.craft)) s.menu = s.menu === 'craft' ? null : 'craft';
    if (KT.input.pressed(['KeyH'])) s.menu = s.menu === 'help' ? null : 'help';
    if (s.menu) {
      KT.menu.update();
      KT.toast.update(dt);
      return;
    }
    // Eating: 1-4 when no menu is open.
    var eatKeys = [c.KEYS.eatFish, c.KEYS.eatCooked, c.KEYS.eatCoconut, c.KEYS.eatMeat];
    var eatKinds = ['fish', 'cooked', 'coconut', 'meat'];
    for (var e = 0; e < eatKeys.length; e++) {
      if (KT.input.pressed(eatKeys[e])) KT.hunger.eat(eatKinds[e]);
    }
    KT.player.update(dt);
    KT.gather.update(dt);
    KT.combat.update(dt);
    KT.raft.update(dt);
    KT.daynight.update(dt);
    KT.hunger.update(dt);
    KT.health.update(dt);
    KT.stamina.update(dt);
    KT.boar.update(dt);
    KT.crabs.update(dt);
    KT.fishes.update(dt);
    KT.gulls.update(dt);
    KT.storm.update(dt);
    KT.water.update(dt);
    KT.particles.update(dt);
    KT.toast.update(dt);
  };

  KT.render = function () {
    KT.canvas.clear();
    KT.renderIsland.draw();
    KT.renderEntities.draw();
    KT.particles.draw();
    KT.renderNight.draw();
    KT.hud.draw();
    KT.toast.draw();
    KT.menu.draw();
    KT.screens.draw();
    if (!KT._shotReady) { KT._shotReady = true; window.__shotReady = true; }
  };

  KT.loop.start();
})();
