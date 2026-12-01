// The Useless Invention Pitch Tank — one-line pitch entry.
// Writes the pitch to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The NapLamp: a smart bedside lamp that waits until you finally fall asleep, then flashes twice to ask if you're enjoying your rest.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Pre-write guard: the gate only accepts UTF-8 text of 1-200 chars,
// not only white space.
if (LINE.trim().length === 0 || LINE.length < 1 || LINE.length > 200) {
  console.error(`Invalid pitch: ${LINE.length} chars (must be 1-200, non-blank)`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

// Post-write read-back: the file on disk must be byte-identical to the line.
const back = readFileSync(join(outDir, "entry.txt"), "utf8");
if (back !== LINE) {
  console.error("Read-back mismatch: entry.txt does not match the pitch");
  process.exit(1);
}

console.log(`Wrote entry.txt (${LINE.length} chars)`);
