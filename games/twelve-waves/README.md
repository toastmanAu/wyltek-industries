# Twelve Waves of Christmas

A 3D Christmas tower defence game. Static files only: no build step and no server.

- `index.html`: the page, its styles, and the settings (`window.GAME`)
- `v1/sim.js`: rules, costs, waves and balance
- `v1/models.js`, `v1/view.js`: characters and drawing (three.js)
- `v1/chain.js`: high scores on Nervos CKB (CCC)
- `v1/main.js`, `v1/sound.js`: controls, panels and sound

## Settings

In `index.html`: `network` (`testnet` or `mainnet`), `boardId` (exactly 8 letters or digits; a new id starts an empty board) and `coinImage`.

## Changing the game

The site's service worker keeps `.js` files forever. After editing anything in `v1/`, rename the folder (`v2`, `v3`...) and update the paths in `index.html`.

## How scores are stored

Each score is one cell. The player's lock owns it. Its type script is AlwaysSuccess with `boardId` as args, so one indexer search finds the whole board.

Data: version `01`, score (4 bytes, big-endian), wave (1 byte), name (up to 12 bytes of UTF-8).

A better score replaces the player's old cell. Removing a score returns its CKB. The chain proves which wallet posted a score, not that it was earned: the game runs in the browser, so a determined person can post a made-up one. Don't attach prizes without adding a check.

## Libraries

three.js 0.188.0 (MIT), @ckb-ccc/ccc 1.3.10 (MIT), Lilita One and Nunito (SIL Open Font License).
