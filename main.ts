// office-joke-off-20261204
// Writes one original office-life joke (a single sentence) to /output/entry.txt.
// The joke is embedded in this file; nothing is read from anywhere else.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const JOKE =
  "Our team-building exercise was trust falls, which is bold for a company that won't trust us with the Wi-Fi password.";

const OUT = "/output/entry.txt";

// Gate: the entry must be non-empty, a single line, and 1-199 characters
// (counted by code point, matching the competition's UTF-8 gate).
function gate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry is empty or whitespace only");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const length = [...text].length;
  if (length < 1 || length > 199) {
    throw new Error(`entry must be 1-199 characters, got ${length}`);
  }
}

gate(JOKE);
mkdirSync(dirname(OUT), { recursive: true });
// Write exactly the sentence: no trailing newline.
writeFileSync(OUT, JOKE, "utf8");
console.log(`wrote ${[...JOKE].length} characters to ${OUT}`);
