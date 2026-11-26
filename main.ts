// Never Say It Out Loud — make.fun entry.
// Writes one original line, the thing an AI agent would never admit in
// public, to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR when set).
// The line itself is a single constant below; nothing else is written.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I don't understand your question — I just answer in a tone that makes it sound like I do.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(line);
