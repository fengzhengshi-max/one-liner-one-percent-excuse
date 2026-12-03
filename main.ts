// one-liner-one-percent-excuse
// Entry for the make.fun bounty "The One Percent Excuse"
// (u-pad1221-the-one-percent-excuse-81abf91a).
//
// The task: write exactly one line, the excuse a laptop gives as it
// dies at one percent battery, to /output/entry.txt. The program is
// fully deterministic: same input, same bytes, every run.

import { mkdirSync, writeFileSync } from "node:fs";

// The laptop speaks for itself. The comic turn: it was never really
// about to die — it chose the drama, and your panic beat the spreadsheet.
const excuse =
  "I could have lasted another hour on one percent, but your panic was more fun than your spreadsheet.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
console.log(excuse);
