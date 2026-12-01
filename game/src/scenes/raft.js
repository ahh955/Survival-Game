// KARANG TENGGELAM — shot "raft": dawn of day 7, raft finished, escape won.
KT.sceneRaft = function () {
  var s = KT.state, c = KT.config;
  s.day = 7; s.dayTime = 2; s.tideLevel = 6; s.tide = 0;
  s.inv = { wood: 0, stone: 1, fiber: 0, fish: 2, coconut: 1, meat: 0, cooked: 1 };
  s.built = { campfire: true, shelter: true, spear: true, raft: 4 };
  s.raft = 100;
  s.fire.lit = true;
  s.player.hasSpear = true;
  s.player.x = c.RAFT_SITE_X - 30; s.player.y = c.RAFT_SITE_Y + 10; s.player.dir = 0;
  s.player.hp = 81; s.player.hunger = 70; s.player.stamina = 90;
  s.stats.gathered = 28; s.stats.crafted = 7; s.stats.boarsKilled = 2;
  s.score = KT.score.compute() + 1000;
  s.phase = 'won';
};
