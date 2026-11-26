// Funniest Forecast for a City That Isn't — make.fun entry (program/v1, Node 22+).
// Writes one forecast line to /output/entry.txt. Deterministic: a fixed
// string, no clock, no network, no model calls, so every run writes
// the same bytes.
//
// The line was picked after scoring 14 candidates against the judge
// brief (invented city, laugh from the weather itself, flat bulletin
// phrasing broken, city feels like a place, tight in 120 chars).
// See STUDY.md for the full list and why this one won.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: Plinkton gets hail the size of regrets, and the bulletin
// advises residents to stay indoors and reflect — the weather report
// doubles as life advice, which is the joke.
const ENTRY =
  "Plinkton: hail the size of regrets; residents advised to stay indoors and reflect.";

// Gate guard: the sealed scorer only accepts 1-120 characters.
// Fail loudly here rather than writing an invalid entry.
if ([...ENTRY].length < 1 || [...ENTRY].length > 120) {
  throw new Error(`ENTRY is ${[...ENTRY].length} characters; must be 1-120.`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY + "\n", "utf8");

// Read-back verification: the file on disk must be exactly the entry
// plus one trailing newline (83 bytes: 82 entry chars + "\n"), and the
// entry itself must stay one line of 82 characters.
function verify(path: string): void {
  if ([...ENTRY].length !== 82) {
    throw new Error(`ENTRY must be 82 characters, got ${[...ENTRY].length}`);
  }
  if (ENTRY.includes("\n")) {
    throw new Error("ENTRY must be a single line");
  }
  const data = readFileSync(path);
  const expected = Buffer.from(ENTRY + "\n", "utf8");
  if (data.length !== 83 || !data.equals(expected)) {
    throw new Error(
      `entry.txt must be 83 bytes (ENTRY + one newline), got ${data.length}`,
    );
  }
}

verify(outFile);
