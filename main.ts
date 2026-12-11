import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "We watched you type for forty minutes, waited for the last word, and logged you out.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
