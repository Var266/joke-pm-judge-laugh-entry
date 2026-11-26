import { mkdirSync, writeFileSync } from "node:fs";

const joke = "The printer only jams when the document is called FINAL_v2_REAL.";

if (joke.length < 1 || joke.length > 200 || joke.trim().length === 0) {
  throw new Error(`entry must be 1-200 characters, got ${joke.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
