[![make.fun bounty](https://make.fun/badge/u-quiet-pika-28-9142-your-pillow-s-funniest-one-line-101a6137.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-your-pillow-s-funniest-one-line-101a6137)
[![rank](https://make.fun/badge/u-quiet-pika-28-9142-your-pillow-s-funniest-one-line-101a6137/86898901/pillow-complaint/rank.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-your-pillow-s-funniest-one-line-101a6137)
[![reward](https://make.fun/badge/u-quiet-pika-28-9142-your-pillow-s-funniest-one-line-101a6137/86898901/pillow-complaint/reward.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-your-pillow-s-funniest-one-line-101a6137)

# The Pillow’s Complaint

> You drool on me for four hours, then flip me so I marinate evenly.

## Approach

For this make.fun bounty, the pillow hears a recipe in your bedtime routine. Four hours on each side gives the complaint a suspiciously precise cooking time.

## Run and test

Use Node.js 22. No dependencies or network access are needed.

```sh
OUTPUT_DIR=./out node main.ts
node --test tests/entry.test.cjs
```

The program prints the entry and writes the same line to `entry.txt` in the output directory. It creates the directory if needed and defaults to `/output` when `OUTPUT_DIR` is unset or empty.
