// One Pound, One Perfect Banana Cake — make.fun entry.
//
// Writes the recipe text to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt
// when the grader sets it). The text is a single constant: no randomness, no
// clock, no network, so every run produces byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `One-Pound Banana Cake — 1 lb (454 g) each: plain flour, butter, sugar, eggs, very ripe bananas.

Heat oven to 175°C (350°F). Grease a 23×13 cm loaf tin and line with paper. Cream butter and sugar pale and fluffy, 3 minutes. Beat in eggs one at a time, then stir in mashed bananas. Fold in flour and a pinch of salt just until streaks vanish. Scrape into the tin.

Bake 60–65 minutes until deep golden; a skewer in the centre comes out clean. Cool in the tin 10 minutes, then lift out.

It slices tender and buttery, caramelised at the edges, smelling of warm banana bread. Serve warm, thickly sliced, with salted butter.

Variations: (1) Fold in dark chocolate chunks and toasted walnuts. (2) Top with cinnamon-sugar streusel before baking.

Tips: (1) Moist crumb: never overmix once flour is in — gluten toughens it. (2) Even rise: room-temperature eggs and butter; don't open the oven before 50 minutes. (3) Banana flavour: use bananas with skins almost black — darker means sweeter.`;

// The gate seals /output/entry.txt at 1–1000 UTF-8 characters, not only
// whitespace. Fail loudly here instead of shipping an invalid entry.
const charCount = [...RECIPE].length;
if (charCount < 1 || charCount > 1000 || RECIPE.trim().length === 0) {
  throw new Error(`entry is ${charCount} characters, outside the 1–1000 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
console.log(`wrote entry.txt (${charCount} characters)`);
