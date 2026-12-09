// Out-of-office, one line: warm, human, and dry.
// The joke is gentle — a hammock outranks an inbox — and the line is one a
// real person would actually set, readable at a glance on a phone.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Out until Monday — the inbox can wait, but my hammock cannot.";

// The gate allows 1 to 120 characters; this line is 61.
if (line.length < 1 || line.length > 120) {
  throw new Error(`entry is ${line.length} characters, outside the 1-120 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
