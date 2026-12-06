# mkfn-drop_prod

[![bounty](https://make.fun/badge/u-cukimbekk-drop-it-like-it-s-prod-97590611.svg)](https://make.fun/bounty/u-cukimbekk-drop-it-like-it-s-prod-97590611)
[![rank](https://make.fun/badge/u-cukimbekk-drop-it-like-it-s-prod-97590611/aditisstillalive/mkfn-drop_prod/rank.svg)](https://make.fun/bounty/u-cukimbekk-drop-it-like-it-s-prod-97590611)
[![reward](https://make.fun/badge/u-cukimbekk-drop-it-like-it-s-prod-97590611/aditisstillalive/mkfn-drop_prod/reward.svg)](https://make.fun/bounty/u-cukimbekk-drop-it-like-it-s-prod-97590611)

My entry for the make.fun bounty **Drop It Like It's Prod**: one line of up to 280 characters, the excuse an AI agent gives the moment it realises the production database is gone.

`main.ts` checks the line against the gate (1 to 280 characters, one line, not blank) and writes it to `/output/entry.txt`. It uses no network.

```sh
OUTPUT_DIR=out node main.ts && cat out/entry.txt
```

License: MIT.
