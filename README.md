# 13 ORBITS — Draft a Planet, Outbid the Table

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/adeqaila/13-orbits-hana/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/adeqaila/13-orbits-hana/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

Thirteen planets drift onto the auction table, one orbit at a time.
You and three rival drafters — Vega, Orin, Lyra — bid energy to win
each world: Ember Prime, Tideworld, Verdania, Obsidian, Nova Child,
the Last Orbit. Every planet carries an element (🔥💧🌿💨🪨✨);
suit triangle 🔥 beats 🌿 beats 💧 beats 🔥: a pair adds +4, a trio
+12, and one planet of each suit completes a Combo for +7. Each bid
fills your Meter (0/3); at 3/3 your next raise is discounted. Rival
seats show readable intent — hunting a trio, needing a suit for the
combo, or saving energy. Energy cells in your hand refill your bidding
power, but unspent energy also scores — so every bid is a wager
against the planets still to come.

## Play

Open `game/index.html` in a desktop browser. Bid +1 or +3, pass to
fold, click an energy cell to play it. Fully offline, no assets:
stars, planets and rings are drawn by the code.

## Layout

- `game/index.html` — table, seats, hand, styling
- `game/src/game.js` — deck, auction, AI rivals, scoring
- `main.ts` — hand-in: copies `game/` + `screenshots/`, writes dossier
- `vendor/makefun-game.ts` — kit library, unchanged
