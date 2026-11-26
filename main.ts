import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry is assembled from parts so each clause stays readable on its own.
// The final text is byte-identical to the v1 entry — do not change any word.
const ENTRY_PARTS = [
  "Competitive Queuing: athletes stand in line for six hours;",
  " the first to reach the front wins gold,",
  " but nobody can remember what they were queuing for.",
];
const ENTRY = ENTRY_PARTS.join("");

// Guard: the competition expects exactly 150 characters, no trailing newline.
if (ENTRY.length !== 150) {
  throw new Error(`entry must be exactly 150 characters, got ${ENTRY.length}`);
}
if (ENTRY.endsWith("\n")) {
  throw new Error("entry must not end with a newline");
}

// MAKEFUN_OUTPUT_DIR may point at a directory or directly at entry.txt;
// normalize it to the directory that will hold entry.txt.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output/entry.txt";
const dir = outDir.endsWith("entry.txt")
  ? outDir.slice(0, -"entry.txt".length) || "."
  : outDir;
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length}-character entry to ${join(dir, "entry.txt")}`);
