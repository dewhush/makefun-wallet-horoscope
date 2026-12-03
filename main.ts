// Wallet Horoscopes: one degen horoscope, 19 words.
// Revised: sharper buy-top/sell-dip punchline for the tired-degen judge.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Mercury in retrograde: you will buy the top, sell the dip, and call it research. Diamond hands, paper gains.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
console.log(line.split(/\s+/).length, line.length);
