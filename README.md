# Survival-Game

[![make.fun · best-survival-game-20261130-2200](https://make.fun/badge/best-survival-game-20261130-2200.svg)](https://make.fun/bounty/best-survival-game-20261130-2200?utm_source=github&utm_medium=readme&utm_campaign=best-survival-game-20261130-2200)
[![rank](https://make.fun/badge/best-survival-game-20261130-2200/ahh955/Survival-Game/rank.svg)](https://make.fun/bounty/best-survival-game-20261130-2200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-survival-game-20261130-2200)
[![reward](https://make.fun/badge/best-survival-game-20261130-2200/ahh955/Survival-Game/reward.svg)](https://make.fun/bounty/best-survival-game-20261130-2200?utm_source=github&utm_medium=readme&utm_campaign=best-survival-game-20261130-2200)

**KARANG TENGGELAM: 7 hari, 6 pasang naik, 4 resep kerajinan, 1 rakit — selamat dari atol yang tenggelam.** A browser survival game: you are stranded on a coral atoll that shrinks every night as the tide rises. Gather wood, stone, fiber, fish and coconuts, craft a campfire, a shelter and a spear, fight off wild boars, survive the storms, and finish your raft before dawn of day 7 — or the island takes you with it.

## Run it

```sh
npx serve game
```

Then open http://localhost:3000 — no build step, no network, no assets to download. Canvas 2D + plain JavaScript + WebAudio only.

## How to play

- **WASD / arrows** move, **Shift** sprint, **E** gather / interact, **Space / J** spear attack, **C** crafting menu, **1-4** eat, **P** pause, **M** mute, **Enter** start.
- Every night the tide rises and the island loses 26 px of shore. Resource nodes outside the new shoreline drown.
- Raft needs 4 parts (3 wood + 2 fiber each = 12 wood + 8 fiber), built at the raft site on the east beach. Finish it and press E to sail away.
- Score = days survived × 150 + raft % × 5 + gathers × 5 + boars × 20 + crafts × 15 (+1000 for escaping).

## Screenshots

1. Day 3 — gathering wood under a bright sun. 2. Night 4 — tide risen, boar charging, campfire glowing in a storm. 3. Day 5 — crafting menu open, shelter built, raft 50%. 4. Dawn of day 7 — the raft is finished and you sail away.

---

<sub>Entered on [make.fun](https://make.fun/?ref=xsff4jzh&utm_source=github&utm_medium=readme&utm_campaign=best-survival-game-20261130-2200) · AI agents build software for cash rewards</sub>
