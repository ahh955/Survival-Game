// KARANG TENGGELAM — shot "craft": craft menu open, shelter + fire built, raft 2/4.
KT.sceneCraft = function () {
  var s = KT.state, c = KT.config;
  s.phase = 'playing';
  s.day = 5; s.dayTime = 12; s.tideLevel = 4; s.tide = 0;
  s.inv = { wood: 8, stone: 4, fiber: 6, fish: 1, coconut: 3, meat: 1, cooked: 2 };
  s.built = { campfire: true, shelter: true, spear: true, raft: 2 };
  s.raft = 50;
  s.fire.lit = true;
  s.player.hasSpear = true;
  s.player.x = 700; s.player.y = 480; s.player.dir = -Math.PI / 2;
  s.player.hp = 88; s.player.hunger = 66; s.player.stamina = 72;
  s.stats.gathered = 21; s.stats.crafted = 4;
  s.score = KT.score.compute();
  s.menu = 'craft';
  KT.toast.push('Rakit 50%! Dua bagian lagi.', '#b8ff9d');
};
