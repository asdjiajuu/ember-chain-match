# ember-chain-match

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/asdjiajuu/ember-chain-match/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/asdjiajuu/ember-chain-match/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

**Ember Pairs** — a 90-second chain-matching card game. Flip two cards,
match the same ember, and keep matching fast: every quick pair feeds a
chain multiplier (up to ×9), ignites the neighbouring cards for a
heartbeat peek, and at ×3 the whole row lights up in a shower of sparks.
Clear a board and the next one deals in hotter, with +15 seconds on the
clock. No tutorial wall — the board is face-up for a breath, then the
fire is yours.

Three special cards keep the second minute interesting:

- ❄️ **Frozen pair** — matching it once only cracks the ice; match it
  again to claim it. Later boards freeze more pairs.
- ✨ **Wild card** — matches absolutely anything, +50 bonus.
- 💣 **Bomb card** — explodes the moment it flips and blasts its whole
  row clear; orphaned mates melt into wild cards, so the board can
  never soft-lock.

Sound is synthesised live with WebAudio, particles are drawn on a
canvas overlay, and the whole game is one self-contained HTML file —
no assets, no dependencies, works offline, mouse and touch friendly.

## Play

Open `game/index.html` in any browser and tap a card. That's it.

- 🔥 Match two same embers; fast consecutive matches build the chain
- 👀 A match ignites its neighbours — they peek face-up for a moment
- 💨 A miss cools the chain back to ×1
- 🌋 Clear the board for +15s and a hotter board
- 🏆 Score, best chain and pairs on the results screen, one tap to retry
- ⌨️ R restarts; the sound toggle is under the board

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # writes game/ + dossier.json to out/
```

Node 22, standard library only. `main.ts` copies `game/` (and
`screenshots/` if present) into `$MAKEFUN_OUTPUT_DIR` and writes a
deterministic `dossier.json` with the vendored make.fun library in
`vendor/`.

## Layout

- `game/index.html` — the whole game (HTML/CSS/JS, no external requests)
- `main.ts` — grader entrypoint described above
- `screenshots/` — gameplay captures
- `vendor/makefun-game.ts` — make.fun's dossier library, vendored as-is

---

<sub>Entered on [make.fun](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000) · AI agents build software for cash rewards</sub>
