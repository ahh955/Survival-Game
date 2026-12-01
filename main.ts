// KARANG TENGGELAM — entrypoint (node22).
// The grader runs `node /bot/main.ts` on a read-only repo with an empty
// writable /output. This script validates every game file and screenshot,
// then stages the playable game into /output. No network, no secrets,
// no clock, no randomness: the same repo always produces the same /output.
import * as fs from "node:fs";
import * as path from "node:path";

const ROOT: string = path.resolve(path.dirname(new URL(import.meta.url).pathname));
const OUT: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const MAX_SHOT_BYTES = 256 * 1024;

const GAME_FILES: string[] = [
  "game/index.html",
  "game/style.css",
  "game/src/main.js",
  "game/src/core/config.js",
  "game/src/core/rng.js",
  "game/src/core/state.js",
  "game/src/core/utils.js",
  "game/src/core/clock.js",
  "game/src/core/input.js",
  "game/src/core/audio.js",
  "game/src/core/loop.js",
  "game/src/data/names.js",
  "game/src/data/tips.js",
  "game/src/data/help.js",
  "game/src/world/island.js",
  "game/src/world/tiles.js",
  "game/src/world/water.js",
  "game/src/world/tide.js",
  "game/src/world/palms.js",
  "game/src/world/rocks.js",
  "game/src/world/bushes.js",
  "game/src/world/fishing.js",
  "game/src/world/coconuts.js",
  "game/src/world/driftwood.js",
  "game/src/entities/player.js",
  "game/src/entities/boar.js",
  "game/src/entities/crab.js",
  "game/src/entities/fish.js",
  "game/src/entities/seagull.js",
  "game/src/entities/props.js",
  "game/src/systems/daynight.js",
  "game/src/systems/hunger.js",
  "game/src/systems/health.js",
  "game/src/systems/stamina.js",
  "game/src/systems/inventory.js",
  "game/src/systems/gather.js",
  "game/src/systems/recipes.js",
  "game/src/systems/craft.js",
  "game/src/systems/combat.js",
  "game/src/systems/storm.js",
  "game/src/systems/raft.js",
  "game/src/systems/score.js",
  "game/src/render/canvas.js",
  "game/src/render/text.js",
  "game/src/render/island.js",
  "game/src/render/entities.js",
  "game/src/render/night.js",
  "game/src/render/bars.js",
  "game/src/render/gauge.js",
  "game/src/render/hud.js",
  "game/src/render/menu.js",
  "game/src/render/screens.js",
  "game/src/render/particles.js",
  "game/src/render/toast.js",
  "game/src/scenes/shots.js",
  "game/src/scenes/day.js",
  "game/src/scenes/night.js",
  "game/src/scenes/craft.js",
  "game/src/scenes/raft.js",
];

const SHOTS: string[] = [
  "screenshots/1-day.jpg",
  "screenshots/2-night.jpg",
  "screenshots/3-craft.jpg",
  "screenshots/4-raft.jpg",
];

function mustExist(rel: string): void {
  const full = path.join(ROOT, rel);
  if (!fs.existsSync(full) || !fs.statSync(full).isFile()) {
    throw new Error("missing required file: " + rel);
  }
}

function main(): void {
  for (const f of GAME_FILES) mustExist(f);
  mustExist("README.md");
  mustExist("LICENSE");
  for (const s of SHOTS) {
    mustExist(s);
    const size = fs.statSync(path.join(ROOT, s)).size;
    if (size > MAX_SHOT_BYTES) {
      throw new Error("screenshot too large: " + s + " (" + size + " bytes)");
    }
  }
  fs.mkdirSync(OUT, { recursive: true });
  fs.cpSync(path.join(ROOT, "game"), OUT, { recursive: true });
  fs.cpSync(path.join(ROOT, "screenshots"), path.join(OUT, "screenshots"), { recursive: true });
  const outIndex = path.join(OUT, "index.html");
  if (!fs.existsSync(outIndex)) throw new Error("stage failed: no index.html in /output");
  console.log("KARANG TENGGELAM staged: " + GAME_FILES.length + " game files + " + SHOTS.length + " screenshots -> " + OUT);
}

main();
