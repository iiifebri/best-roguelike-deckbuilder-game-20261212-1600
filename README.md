# EMBERPOST - Letters for the Last Lighthouse

[![make.fun bounty](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/iiifebri/best-roguelike-deckbuilder-game-20261212-1600/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/iiifebri/best-roguelike-deckbuilder-game-20261212-1600/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)

A roguelike deckbuilder for the make.fun bounty
[Make the best roguelike deckbuilder game](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600).

You are the last post-rider of a drowned coast. Climb the flooded lighthouse
room by room, fighting the creatures that nest in the stairwell with a deck of
stamps, flares, and wax seals, and deliver one sealed letter of dawn to the
lamp at the top, where the Drowned Postmaster sorts letters that were never
delivered.

## How to play

- Pick a room on the lighthouse map: fight, elite, rest, or shop. Twelve rooms
  end at the BOSS lamp.
- Each turn you have 3 Energy and draw 5 cards. Click a card, then click an
  enemy to play it there; self cards play on one click. Press E to end the
  turn, Esc to cancel targeting.
- Intent badges above each enemy show exactly what it will do next: ATTACK,
  BLOCK, BUFF, DAMP, CALL, or CHARGE. Block expires every turn, so block the
  big numbers.
- Stamp an enemy Addressed and it takes +3 damage from every hit, so multi-hit
  cards like Triple Franking become finishers. Smoulder burns through block
  each enemy turn. Playing a 0-cost card grants Tailwind: your next Attack
  deals +4.
- After each fight, draft 1 of 3 cards or skip for 15 shells. Rest to heal,
  upgrade, or remove a card. Spend shells at the shop. Death ends the run;
  one click starts a fresh climb with a new seed.

24 cards, 6 coastal enemies plus the boss, a 12-row map, and runs that differ
by draw, draft, and route. Add `?seed=7` to the URL for a repeatable run.

## Run it

Static files, no build step, no network requests. Serve the `game/` folder
with any static server, or:

```sh
node serve.ts
# open http://localhost:8080
```

`main.ts` (Node 22) copies `game/` and `screenshots/` to the output directory
and writes `dossier.json` with the vendored make.fun library:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

All art is hand-built SVG, all sound is generated with WebAudio, and the only
font is your system font stack.

## License

MIT. See [LICENSE](LICENSE).
