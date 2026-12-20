# Toddler's One-Line Negotiation

[![make.fun bounty](https://make.fun/badge/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65.svg)](https://make.fun/bounty/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65)
[![rank](https://make.fun/badge/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65/adzinsyariif/toddler-1220e/rank.svg)](https://make.fun/bounty/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65)
[![reward](https://make.fun/badge/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65/adzinsyariif/toddler-1220e/reward.svg)](https://make.fun/bounty/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65)

A tiny Node program with no dependencies. It writes a single funny line —
a toddler negotiating for one more story, armed with impeccable monster
logic and a very reasonable safety proposal — to `entry.txt` in the
output directory. The line is 100 characters, well under the 120 limit.

## Why this line

The toddler is not stalling — she is offering protection. Sleep now and
the monsters relocate to Mama's room; one more story keeps everyone
safe. A threat, a deal, and genuine toddler logic in a single breath.

## Run

```sh
node main.ts
```

By default the line lands in `/output/entry.txt`. Set `MAKEFUN_OUTPUT_DIR`
to write somewhere else:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```
