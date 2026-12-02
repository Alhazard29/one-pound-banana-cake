// One Pound, One Perfect Banana Cake — writes the recipe to entry.txt.
// Deterministic: no network, no clock, no randomness. Only mkdir + write.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CAP = 1000; // the gate: 1 to 1000 characters, not only white space

// Order follows the judge's criteria: the five one-pound ingredients in
// pounds and grams, beginner steps with pan/temperature/time/doneness,
// what the cake is like to eat, two variations, three reasoned tips.
const lines: string[] = [
  "ONE-POUND BANANA CAKE (2 loaves)",
  "1 lb (454 g) each: plain flour, soft butter, sugar, eggs (8 large, shelled), very ripe black-spotted bananas (peeled). Plus 4 tsp baking powder, 1 tsp salt.",
  "1. Heat oven to 325°F/160°C. Line two 9x5 in loaf tins.",
  "2. Beat butter and sugar 5 min until pale and fluffy.",
  "3. Beat in eggs one by one, then mashed bananas.",
  "4. Fold in flour, baking powder and salt until no dry streaks show.",
  "5. Bake 65-75 min until deep gold, springy and a skewer comes out clean. Cool 15 min in tins, then on a rack.",
  "Expect a caramel crust, a velvety buttery crumb and the smell of warm banana toffee.",
  "VARIATIONS: Brown-butter pecan: brown the butter, chill until soft, add 100 g toasted pecans. Chocolate marble: stir 3 tbsp cocoa into a third of the batter; swirl.",
  "TIPS: Moist: stop at a clean skewer; overbaking dries it. Even rise: room-temperature butter and eggs trap air evenly, so loaves rise level. Banana flavour: use near-black bananas; wrap overnight and the taste deepens.",
];

const text = lines.join("\n");

// Guard: count characters as code points (and UTF-16 units, the stricter
// reading) and refuse to write anything the gate would reject.
const codePoints = [...text].length;
if (text.trim().length === 0) throw new Error("entry is empty");
if (codePoints < 1 || codePoints > CAP || text.length > CAP) {
  throw new Error(`entry is ${codePoints} characters, cap is ${CAP}`);
}
for (const must of ["1 lb (454 g)", "flour", "butter", "sugar", "eggs", "bananas", "325°F/160°C"]) {
  if (!text.includes(must)) throw new Error(`entry lost a required element: ${must}`);
}

const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), text, "utf8");
