import { mkdirSync, writeFileSync } from "node:fs";

// One short toast recipe: one slice of bread, four pantry ingredients.
// The grader reads /output/entry.txt (1-600 chars).
const RECIPE =
  "One thick slice of white bread, toasted until the edges curl. Spread peanut butter edge to edge, lay half a banana in coins on top, drizzle honey, dust with chilli flakes. Sweet, salty, warm, ready in three minutes.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, RECIPE, "utf8");
