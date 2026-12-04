// The One-Sentence Office Joke-Off — entry program.
// Writes exactly one original office-life joke (a single sentence,
// under 200 characters) to /output/entry.txt for the judge.

import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "Our team stand-up was supposed to take fifteen minutes, but it's now in its third fiscal quarter and has its own onboarding buddy.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
console.log(JOKE);
