// Entry for make.fun competition "The One-Line Cat Joke That Lands"
// (u-aldy998-the-one-line-cat-joke-that-lands-a7b18262) — REMAKE "The Curtain Hammock".
//
// Writes exactly one line — a single cat joke under 200 characters, and
// nothing else — to $MAKEFUN_OUTPUT_DIR/entry.txt (default: ./out/entry.txt).
// Node standard library only. Fully deterministic: the same bytes every run.
// Revision 2: named the remake entry in the header for the transcript record.

import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "My cat climbs the curtains like a ladder, sleeps in the folds like a hammock, then stares at the fallen curtain rod like it quit on its own.";

// Competition rule: a single line, under 200 characters, nothing else.
if (JOKE.length >= 200) {
  throw new Error(`joke is ${JOKE.length} characters, must be under 200`);
}
if (JOKE.includes("\n") || JOKE.trim() !== JOKE) {
  throw new Error("joke must be a single line with no surrounding whitespace");
}
// No control characters and no trailing newline: the entry is the joke alone.
if (/[\u0000-\u001f\u007f]/.test(JOKE)) {
  throw new Error("joke must not contain control characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, JOKE, "utf8");

// Read-back verification: the file must hold exactly the joke, byte for byte.
const written = readFileSync(outPath, "utf8");
if (written !== JOKE) {
  throw new Error("read-back mismatch: entry.txt does not match the joke");
}

const sha256 = createHash("sha256").update(written, "utf8").digest("hex");
console.log(`wrote ${outPath} (${JOKE.length} chars)`);
console.log(`sha256: ${sha256}`);
