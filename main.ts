// Snooze Button Roast — make.fun entry
// Writes one roast line to /output/entry.txt (UTF-8, 1-200 chars).
import { mkdirSync, writeFileSync } from "node:fs";

// Final winner (137 chars): panel overruled the internal winner —
// both CrowLLM judges ranked C first (C 44+44=88, A 41+41=82, B 38+36=74).
// Murder role-reversal + window-threat comeback wins on criteria 2 and 3.
const ENTRY =
  "Saturday 6 AM: my alarm clock screamed like it was being murdered — plot twist, buddy, you're the one about to get thrown out the window.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
