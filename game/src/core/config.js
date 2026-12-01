// KARANG TENGGELAM — tuning constants. Single source of truth for numbers.
var KT = KT || {};
KT.config = {
  W: 1280, H: 720,
  SEED: 20261130,
  DAYS: 7,
  DAY_LENGTH: 45,      // seconds per full day
  DAY_PART: 30,        // seconds of daylight inside a day
  NIGHT_PART: 15,      // seconds of night inside a day
  ISLAND_CX: 640, ISLAND_CY: 380,
  ISLAND_R0: 300,      // radius on day 1 (px)
  SHRINK_PER_TIDE: 26, // px lost at every dawn
  PLAYER_SPEED: 155,
  SPRINT_MULT: 1.6,
  HP_MAX: 100, HUNGER_MAX: 100, STAM_MAX: 100,
  HUNGER_DRAIN: 1.05,      // per second
  HUNGER_NIGHT_MULT: 1.4,  // cold nights burn more
  HUNGER_STORM_MULT: 1.6,
  STAM_GATHER: 8, STAM_CHOP: 10, STAM_SPRINT: 9, STAM_REGEN: 7,
  STAM_REST: 22,           // per second while resting at shelter
  HP_STARVE: 2.5,          // per second while hunger is 0
  HP_STORM: 1.5,           // per second outside shelter during a storm
  HP_REST: 2.0,            // per second while resting at shelter
  EAT_FISH: 18, EAT_COOKED: 42, EAT_COCONUT: 15, EAT_MEAT: 30,
  BOAR_HP: 30, BOAR_DMG: 12, BOAR_SPEED: 105,
  SPEAR_DMG: 15, SPEAR_RANGE: 64, SPEAR_ARC: 1.1,
  GATHER_TIME: 1.2,        // seconds per gather action
  FISH_TIME: 1.6,
  RAFT_PARTS: 4, RAFT_WOOD: 3, RAFT_FIBER: 2,
  RAFT_SITE_X: 905, RAFT_SITE_Y: 520,
  FIRE_X: 640, FIRE_Y: 430,   // campfire spot (set when built)
  SHELTER_X: 585, SHELTER_Y: 470,
  KEYS: {
    up: ['KeyW', 'ArrowUp'], down: ['KeyS', 'ArrowDown'],
    left: ['KeyA', 'ArrowLeft'], right: ['KeyD', 'ArrowRight'],
    sprint: ['ShiftLeft', 'ShiftRight'],
    interact: ['KeyE'], attack: ['Space', 'KeyJ'],
    craft: ['KeyC', 'Tab'], pause: ['KeyP', 'Escape'],
    mute: ['KeyM'], start: ['Enter'],
    eatFish: ['Digit1'], eatCooked: ['Digit2'], eatCoconut: ['Digit3'], eatMeat: ['Digit4']
  }
};
