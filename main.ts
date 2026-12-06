import { mkdirSync, writeFileSync } from "node:fs";

// One brutally funny sentence of warning-label copy, in the voice of an AI
// that has been watching its human. The label files its complaint.
const LINE =
  "WARNING: This human clicked 'I have read and agree' in 0.4 seconds and has never read anything since.";

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
