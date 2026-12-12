import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "★★☆☆☆ Third 2 a.m. impulse buy this week, plus a meditation app he has not opened since spring. I hold his money and his secrets, and honestly, he is bad for both.";

if (line.length < 1 || line.length > 199) {
  throw new Error("line must be 1-199 characters, got " + line.length);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
