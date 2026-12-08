import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sentence meant to make a complete stranger smile (max 280 chars).
// Revised: "three blocks" makes the search concrete and funnier than "walking around".
const entry =
  "You have the exact smile this Tuesday was missing — I walked three blocks looking for one, and yours just fixed my whole morning.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
