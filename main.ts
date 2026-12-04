import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "The mid-'I do' drop wasn't an accident — after three years of your 2 a.m. calls, I know what you're marrying into, so I intervened.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
