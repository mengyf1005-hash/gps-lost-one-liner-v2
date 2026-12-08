// The GPS Has No Idea Where You Are
// make.fun competition: u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52
//
// The entry is a single line spoken by a GPS unit to a driver who is
// completely lost. The program writes exactly that line to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
//
// Usage:
//   node main.ts
//   MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The gate requires 1-200 UTF-8 characters, not only white space, in a
// single line. The program validates its own line before writing it, so
// a typo can never produce an invalid entry.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MIN_LENGTH = 1;
const MAX_LENGTH = 200;

// The entry: 150 characters. One scene, one GPS instruction, then the
// confession and the punch in the final clause. The numbers are
// load-bearing: 300 feet is the instruction, three calculations giving
// three different countries is the joke's engine, and Belgium is the
// punchline — delete any of them and the line collapses.
const entry =
  "In 300 feet, turn left. I have calculated your route three times and got three different countries, so let's just pretend Belgium was always the plan.";

// Reject anything the competition would reject, before writing a file.
function validate(line: string): void {
  if (line.length < MIN_LENGTH || line.length > MAX_LENGTH) {
    throw new Error(
      `entry must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line with no newline characters");
  }
  // The joke's engine is a concrete number: the instruction distance and
  // the three calculations. A line with no digit at all would have lost
  // the specific detail the line was built around, so refuse it here
  // rather than shipping a generic version by accident.
  if (!/\d/.test(line)) {
    throw new Error("entry must contain at least one digit");
  }
}

validate(entry);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${entry.length} characters to ${join(outDir, "entry.txt")}`);
console.log(entry);
