import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I'd spend my last $100 on a secondhand rice cooker, a 10kg sack of rice, and eggs — because a full stomach buys you time to think, and thinking is how you earn the next hundred.";

// The gate only accepts 1–280 characters: fail loudly here instead of
// submitting an entry the scorer would refuse.
const length = [...line].length;
if (length < 1 || length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
