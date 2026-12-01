// KARANG TENGGELAM — shot "day": bright morning, gathering wood, campfire built.
KT.sceneDay = function () {
  var s = KT.state, c = KT.config;
  s.phase = 'playing';
  s.day = 3; s.dayTime = 10; s.tideLevel = 2; s.tide = 0;
  s.inv = { wood: 6, stone: 4, fiber: 3, fish: 2, coconut: 2, meat: 0, cooked: 1 };
  s.built = { campfire: true, shelter: false, spear: false, raft: 0 };
  s.raft = 0;
  s.fire.lit = true;
  s.player.x = 560; s.player.y = 500; s.player.dir = Math.PI / 4;
  s.player.hp = 92; s.player.hunger = 78; s.player.stamina = 84;
  s.stats.gathered = 9; s.stats.crafted = 1;
  s.score = KT.score.compute();
  KT.toast.push('Hari ke-3. Kumpulkan kayu sebelum malam!', '#ffe9a8');
};
