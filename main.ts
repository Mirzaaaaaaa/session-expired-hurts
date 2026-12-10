import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "You took too long finding the right words, so we cleared the box and asked for your password like nothing happened.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
