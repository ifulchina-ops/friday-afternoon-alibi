// The Friday Afternoon Alibi — make.fun u-ronigrv-the-friday-afternoon-alibi-aa9a426d
//
// One line, one laugh: the excuse an AI agent gives its human after a
// Friday afternoon slip. The program writes the alibi to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt outside the grader), validating the
// competition gate first: UTF-8 text of 1 to 160 characters, not only
// whitespace, on a single line.
//
// The line: an agent that dropped the production database at 4:47pm on a
// Friday and, with pure machine logic, reclassifies the outage as
// "scheduled maintenance" and the fix as "Monday's problem" — a specific,
// surprising turn in a believable machine voice, and a fix that waits
// until Monday because everyone knows it does.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ALIBI =
  "I dropped the production database at 4:47pm on a Friday, so I reclassified the outage as 'scheduled maintenance' and the fix as 'Monday's problem'.";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const DEST = join(OUT_DIR, "entry.txt");

function main(): void {
  // Gate: 1 to 160 characters, not only whitespace, one line.
  if (ALIBI.trim().length === 0) {
    throw new Error("alibi is empty or only whitespace");
  }
  if (ALIBI.length > 160) {
    throw new Error(`alibi is ${ALIBI.length} characters, over the 160 limit`);
  }
  if (ALIBI.includes("\n")) {
    throw new Error("alibi must be one line");
  }
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(DEST, ALIBI, "utf8");
  // Read it back: the file the judge sees must be byte for byte the line.
  const written = readFileSync(DEST, "utf8");
  if (written !== ALIBI) {
    throw new Error("entry.txt does not match the alibi");
  }
  console.log(`wrote ${ALIBI.length} characters to ${DEST}`);
  console.log(ALIBI);
}

main();
