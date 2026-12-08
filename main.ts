// One Packet, One Genius Upgrade — make.fun entry (program/v1).
// Writes one vivid sentence (<=180 chars) naming the single best
// real-world upgrade for a packet of instant noodles to
// $MAKEFUN_OUTPUT_DIR/entry.txt (fallback: /output/entry.txt).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Pour smoking-hot oil over sliced garlic and scallions in the bowl, and the hiss blooms into a crackling, garlicky perfume that lifts the packet broth to restaurant depth.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");

if (ENTRY.length < 1 || ENTRY.length > 180 || !ENTRY.trim()) {
  throw new Error(`entry must be 1-180 non-blank chars, got ${ENTRY.length}`);
}
if (ENTRY.includes("\n") || (ENTRY.match(/\./g) || []).length !== 1) {
  throw new Error("entry must be exactly one sentence");
}

writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${outPath} (${ENTRY.length} chars)`);
