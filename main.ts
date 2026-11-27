// The Moon Finally Answers Back — make.fun entry.
// Writes exactly one line (1 to 240 characters) to entry.txt in the
// output directory: the Moon's comeback to everyone staring up at it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You wish on me, you howl at me, and every night one of you promises me to somebody else. I am the Moon, and I decline to be given away again. Court Mars. He is lonelier, and it shows.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
