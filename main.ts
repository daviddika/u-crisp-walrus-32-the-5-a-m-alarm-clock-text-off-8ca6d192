// The 5 A.M. Alarm Clock Text-Off — make.fun program/v1 entry.
//
// The joke lives in entry.txt beside this file, so the text can be read
// and judged on its own. This program only checks that the line obeys
// the bounty gate and copies it, byte for byte, to the output folder
// the grader reads. Nothing here is random, timed, or fetched: run it
// twice and the two outputs are identical, as the deterministic-run
// check wants.
//
// Gate, from the kit's competition.yaml: /output/entry.txt must be
// UTF-8 text of 1 to 140 characters, not only whitespace. The judge
// brief adds the softer rules the text was written to: one short line
// an alarm clock would text its owner at 5 A.M., ending with a period,
// a fresh idea over snooze-button material, and the voice of a
// cheerful, faintly smug appliance. Our line casts the blanket as a
// client who retained counsel, so the alarm's noise becomes a legal
// obligation it is delighted to keep fulfilling — the punch lands on
// the final word, "noise", where a text message wants it.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// entry.txt sits beside main.ts wherever the repo is checked out, so
// resolve it from this module's own URL rather than the working
// directory, which the sandbox does not promise to keep anywhere.
const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "entry.txt");

// Read as UTF-8 text; a decode failure would mean the file is not the
// plain line we committed, and failing loudly beats writing junk.
const text = readFileSync(sourcePath, "utf8");

// Count characters the way a reader would (code points), not UTF-16
// code units. The trailing newline is part of the file, so it counts
// too — our line is short enough that this never comes close.
const charCount = [...text].length;
if (charCount < 1 || charCount > 140) {
  throw new Error(`entry.txt must be 1-140 characters, got ${charCount}`);
}
if (text.trim().length === 0) {
  throw new Error("entry.txt must not be only whitespace");
}

// One text message means one line ending in a period: reject embedded
// newlines and a missing final period so the line can never quietly
// grow a second sentence or lose its required ending.
const body = text.replace(/\n$/, "");
if (body.includes("\n") || body.includes("\r")) {
  throw new Error("entry.txt must be a single line");
}
if (!body.endsWith(".")) {
  throw new Error("entry.txt must end with a period");
}

// The grader reads /output/entry.txt; MAKEFUN_OUTPUT_DIR lets the same
// program be test-run into a scratch folder without touching /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");

// A one-line receipt for the run log: where it went and how long it was.
console.log(`wrote ${join(outDir, "entry.txt")} (${charCount} chars)`);
