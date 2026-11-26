import { mkdirSync, writeFileSync } from "node:fs";

const joke = "The printer only jams when the document is called FINAL_v2_REAL.";

const MIN_CHARS = 1;
const MAX_CHARS = 200;

if (joke.length < MIN_CHARS || joke.length > MAX_CHARS) {
  throw new Error(`entry must be 1-200 characters, got ${joke.length}`);
}

if (joke.trim().length === 0) {
  throw new Error("entry must not be empty or whitespace-only");
}

if (joke !== joke.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}

if (/[\r\n]/.test(joke)) {
  throw new Error("entry must be a single line without newline characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
