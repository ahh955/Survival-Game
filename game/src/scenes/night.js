// KARANG TENGGELAM — shot "night": tide risen, boar near, campfire glowing, storm.
KT.sceneNight = function () {
  var s = KT.state, c = KT.config;
  s.phase = 'playing';
  s.day = 4; s.dayTime = 38; s.tideLevel = 3; s.tide = 0.6;
  s.inv = { wood: 8, stone: 3, fiber: 5, fish: 1, coconut: 1, meat: 2, cooked: 0 };
  s.built = { campfire: true, shelter: true, spear: true, raft: 1 };
  s.raft = 25;
  s.fire.lit = true;
  s.player.hasSpear = true;
  s.player.x = 640; s.player.y = 460; s.player.dir = Math.PI / 2;
  s.player.hp = 76; s.player.hunger = 54; s.player.stamina = 61;
  s.boars = [{ x: 700, y: 520, hp: 30, mode: 'chase', tx: 700, ty: 520, cool: 0, t: 0 }];
  s.storm.active = true; s.storm.t = 4; s.storm.severity = 1;
  s.stats.gathered = 16; s.stats.crafted = 3; s.stats.boarsKilled = 1;
  s.score = KT.score.compute();
  KT.toast.push(KT.names.warnings.boar, '#ff6b6b');
  KT.toast.push(KT.names.warnings.storm, '#b8c8ff');
};
