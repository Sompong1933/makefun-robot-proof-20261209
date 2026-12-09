// Funniest "I'm Not a Robot" Proof Wins — make.fun entry
// A tiny program that writes exactly one sentence to /output/entry.txt.
// Node 22, no dependencies, fully deterministic: same bytes every run.
//
// The line: a childhood dare gone wrong, retold in one breath. A nine-volt
// battery on the tongue is a small, stupid, unmistakably human mistake —
// the kind of thing you only do once, unless your cousin is laughing, in
// which case you do it twice. No AI would volunteer that memory.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I once licked a nine-volt battery on a dare, cried, then did it again because my cousin laughed.";

// Gate: the entry must be one sentence, 1-250 chars, at most 25 words,
// not only whitespace. Check all of it before writing anything.
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}
if (LINE.length < 1 || LINE.length > 250) {
  throw new Error(`entry line must be 1-250 characters, got ${LINE.length}`);
}
const words = LINE.trim().split(/\s+/);
if (words.length > 25) {
  throw new Error(`entry line must be at most 25 words, got ${words.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be exactly one line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the validated line");
}
console.log(`wrote ${outPath} (${LINE.length} characters, ${LINE.split(" ").length} words)`);
