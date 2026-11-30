// The Solana One-Liner Open — entry program.
//
// Writes exactly one line of copy pitching Solana to /output/entry.txt.
// The line is a fixed, deterministic string: no input, no randomness,
// no network, no environment reads. The grader runs this with Node 22+.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Solana settles a payment from Dubai to Manila in about a second — the money arrives before the 'sent' text does.";

// The gate requires /output/entry.txt to hold 1-200 UTF-8 characters of
// text, not only whitespace. The line below is 112 characters.
const OUTPUT_PATH = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, "utf8");
