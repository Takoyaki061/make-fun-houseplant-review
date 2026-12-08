// Your Houseplant's One-Line Review of You
// Writes the single review line a houseplant would give its human
// caretaker, in the plant's own voice, to /output/entry.txt.
// Draft line (to be revised after grading): the moved-for-light line
// won the critique-pick — deadpan "Bold strategy." punch, specific
// absurd detail, strongest plant voice of the five candidates.
// Revised after the first kit check (4 passed, 1 failed on
// transcripts_present — expected: the coordinator bundles later;
// entrypoint, license, snapshot and competition_open all passed):
// tightened the line for economy and comic timing — "and now" became
// an em dash, so the lamp reveal lands faster; 95 chars down to 93.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Moved me three times for 'better light' — now I live in a hallway with a lamp. Bold strategy.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
