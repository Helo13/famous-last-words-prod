// Famous Last Words Before Prod Breaks — one-line entry.
// The program writes the agent's last words to /output/entry.txt
// and prints them to stdout.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Deploying now: I backed up the database to the same server, so if anything goes wrong we lose both together.";

// The gate only accepts 1-140 characters: fail loudly here instead of
// shipping an entry the judge can never see.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
