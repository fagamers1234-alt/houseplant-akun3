// The Houseplant's Long Memory — entry for
// make.fun competition u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47
//
// Writes ONE line: the note a neglected houseplant leaves for the person
// who forgot to water it — polite on the surface, cutting underneath —
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Take your time — the dry soil and I have an understanding now: I drop one leaf a day onto your keyboard, and you pretend not to notice.";

// The sealed gate: /output/entry.txt must be UTF-8 text of 1 to 200
// characters, not only white space, on a single line. Refuse to write
// an entry that would fail it instead of submitting a dead line.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry is ${LINE.length} chars, gate is 1-200`);
}
if (LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
