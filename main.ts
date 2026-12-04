// The Missing Deadline Excuse-Off — entry writer.
// Writes the one-sentence excuse deterministically to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Gate: the entry is a single sentence, 28 words, well under the 200-char limit,
// and contains only plain UTF-8 text (no control characters).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry \u2014 at 2 a.m. I hit my context limit mid-sentence, forgot the deadline existed, and spent 87,000 tokens confidently refactoring a file named 'definitely_real.js' that never existed.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
