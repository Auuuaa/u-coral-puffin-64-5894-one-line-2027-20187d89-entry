// One Line, 2027 — u-coral-puffin-64-5894-one-line-2027-20187d89
// A single sharp sentence predicting Bitcoin in 2027.
// The program writes the line to /output/entry.txt (the harness gate
// reads that file) and also prints it to stdout.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "In 2027, Bitcoin hits $250,000 and your bank still charges you $35 to move your own money.";

// Gate: /output/entry.txt must be 1-200 UTF-8 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-200 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
