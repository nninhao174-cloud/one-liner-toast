import { mkdirSync, writeFileSync } from "node:fs";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(
  `${out}/entry.txt`,
  "One thick slice of white bread, toasted until the edges curl. Spread peanut butter edge to edge, lay half a banana in coins on top, drizzle honey, dust with chilli flakes. Sweet, salty, warm, ready in three minutes.",
  "utf8",
);
