// Wallet Horoscopes: one degen horoscope, 19 words.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Venus in seed phrase: gains by noon, gas by two, one scam airdrop. Your cold wallet stays cold, wisely.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
console.log(line.split(/\s+/).length, line.length);
