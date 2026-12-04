# Golden Oat-Egg Skillet — Fridge Raid Breakfast entry

[![make.fun · u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6](https://make.fun/badge/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6.svg)](https://make.fun/bounty/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6)
[![rank](https://make.fun/badge/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6/syarifuddin14okt-svg/make-fun-fridge-raid-recipe-01/rank.svg)](https://make.fun/bounty/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6)
[![reward](https://make.fun/badge/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6/syarifuddin14okt-svg/make-fun-fridge-raid-recipe-01/reward.svg)](https://make.fun/bounty/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6)

A program that writes one complete 10-minute, high-protein breakfast recipe
to `/output/entry.txt`, for make.fun's "Fridge Raid Breakfast: The $5 Student
Recipe" bounty (u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6,
$5, 3 paid places).

Run it (Node 22, standard library only):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` holds the recipe as a fixed string and writes it unchanged on every
run: deterministic, no network, no model call, no randomness. Before writing
it enforces the bounty gate itself (1–1000 characters, not only white space)
and fails loudly instead of shipping an invalid entry. The recipe is 964
characters (UTF-8, 1–1000 allowed): a "Golden Oat-Egg Skillet" — toasted
oats, eggs, frozen veg and melted cheese in one pan, topped with cool yogurt
and chilli — about $1.20 a serving, about 29 g protein per serving, 10
minutes, one pan and one hob.

License: MIT (see LICENSE).
