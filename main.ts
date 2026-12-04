// Fridge Raid Breakfast: The $5 Student Recipe
// Writes one complete 10-minute, high-protein breakfast recipe to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node 22, standard library only. Deterministic: same output every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `Golden Oat-Egg Skillet — the Fridge-Raid Breakfast

A crispy-edged, one-pan skillet of toasted oats, eggs, frozen veg and melted cheese, topped with cool yogurt and chilli. About $1.20 a serving, 10 minutes, one pan.

Ingredients (1 serving):
- 2 eggs
- 40 g rolled oats
- 100 g plain yogurt
- 30 g grated cheese
- 1 handful frozen mixed veg (about 80 g)
- 1 tsp oil, 1/2 tsp smoked paprika, chilli flakes, salt and pepper

Steps:
1. Heat the oil in a pan over medium heat. Tip in the oats and veg, stir 2 minutes until the oats smell toasty.
2. Beat the eggs with the paprika, chilli, salt and pepper, pour over the oats and swirl once.
3. Cook 3 minutes on low heat until the edges set, scatter the cheese on top, lid on 1 minute until melted. If the pan looks dry, add a spoon of water.
4. Slide onto a plate, spoon the yogurt on top, eat straight away.

Protein: about 29 g per serving (eggs 12 g, oats 5 g, yogurt 5 g, cheese 7 g). One pan, one hob, no fuss.
`;

function main(): void {
  // Gate (from the bounty rules): entry.txt must be UTF-8 text of
  // 1 to 1000 characters, not only white space.
  const chars = [...RECIPE].length;
  if (chars < 1 || chars > 1000) {
    throw new Error(`gate: entry is ${chars} characters, must be 1-1000`);
  }
  if (RECIPE.trim().length === 0) {
    throw new Error("gate: entry is only white space");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
  console.log(`wrote entry.txt (${chars} chars) to ${outDir}`);
}

main();
