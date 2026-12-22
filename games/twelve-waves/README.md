# Twelve Waves of Christmas

A 3D Christmas tower defence game. Static files only: no build step and no server.

- `index.html`: the page, its styles, and the settings (`window.GAME`)
- `v2/sim.js`: rules, costs, waves and balance
- `v2/models.js`, `v2/view.js`: characters and drawing (three.js)
- `v2/chain.js`: high scores on Nervos CKB (CCC)
- `v2/main.js`, `v2/sound.js`: controls, panels, sound effects and the music player
- `music/`: 26 instrumentals, 160 kbps MP3

## Settings

In `index.html`: `network` (`testnet` or `mainnet`), `boardId` (exactly 8 letters or digits; a new id starts an empty board), `coinImage` and `music`.

To add a track, put its MP3 in `music/` and add a line to the `music` list. Removing the line takes it out of the shuffle.

## Changing the game

The site's service worker keeps `.js` files forever. After editing anything in `v2/`, rename the folder (`v3`, `v4`...) and update the paths in `index.html`.

## How scores are stored

Each score is one cell. The player's lock owns it. Its type script is AlwaysSuccess with `boardId` as args, so one indexer search finds the whole board.

Data: version `01`, score (4 bytes, big-endian), wave (1 byte), name (up to 12 bytes of UTF-8).

A better score replaces the player's old cell. Removing a score returns its CKB. The chain proves which wallet posted a score, not that it was earned: the game runs in the browser, so a determined person can post a made-up one. Don't attach prizes without adding a check.

## Libraries

three.js 0.188.0 (MIT), @ckb-ccc/ccc 1.3.10 (MIT), Lilita One and Nunito (SIL Open Font License).
