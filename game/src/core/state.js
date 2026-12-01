// KARANG TENGGELAM — the one game state object. Everything else reads/writes this.
KT.state = {
  phase: 'title',      // title | playing | paused | won | lost
  day: 1, dayTime: 8,  // seconds into the current day (0..DAY_LENGTH)
  tide: 0,             // 0..1 water level inside the current night (visual)
  tideLevel: 0,        // permanent tides that have hit (0..6)
  time: 0,             // total seconds elapsed
  player: {
    x: 640, y: 470, dir: -Math.PI / 2, moving: false, sprinting: false,
    hp: 100, hunger: 100, stamina: 100, hasSpear: false,
    attackT: 0, gatherT: 0, gatherTarget: null, resting: false
  },
  inv: { wood: 0, stone: 0, fiber: 0, fish: 0, coconut: 0, meat: 0, cooked: 0 },
  built: { campfire: false, shelter: false, spear: false, raft: 0 },
  raft: 0,             // percent 0..100
  nodes: [],           // resource nodes {type,x,y,amount,max}
  boars: [], crabs: [], gulls: [], fishes: [],
  storm: { active: false, t: 0, severity: 0 },
  fire: { lit: false, t: 0 },
  score: 0,
  toasts: [],          // {text, t, color}
  stats: { gathered: 0, crafted: 0, boarsKilled: 0, fishCaught: 0, tides: 0 },
  menu: null,          // 'craft' | 'help' | null
  muted: false,
  lostReason: '',
  winT: 0,
  seed: KT.config.SEED
};
KT.newState = function () {
  var s = KT.state;
  s.phase = 'title'; s.day = 1; s.dayTime = 8; s.tide = 0; s.tideLevel = 0; s.time = 0;
  s.player.x = 640; s.player.y = 470; s.player.dir = -Math.PI / 2;
  s.player.hp = 100; s.player.hunger = 100; s.player.stamina = 100;
  s.player.hasSpear = false; s.player.attackT = 0; s.player.gatherT = 0;
  s.player.gatherTarget = null; s.player.resting = false;
  s.inv = { wood: 0, stone: 0, fiber: 0, fish: 0, coconut: 0, meat: 0, cooked: 0 };
  s.built = { campfire: false, shelter: false, spear: false, raft: 0 };
  s.raft = 0; s.nodes = []; s.boars = []; s.crabs = []; s.gulls = []; s.fishes = [];
  s.storm = { active: false, t: 0, severity: 0 };
  s.fire = { lit: false, t: 0 };
  s.score = 0; s.toasts = [];
  s.stats = { gathered: 0, crafted: 0, boarsKilled: 0, fishCaught: 0, tides: 0 };
  s.menu = null; s.lostReason = ''; s.winT = 0;
  KT.rng.reset(s.seed);
};
