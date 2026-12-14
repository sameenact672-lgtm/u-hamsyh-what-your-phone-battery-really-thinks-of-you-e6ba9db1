import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I'm at 3% because you ignored 20%, filmed your cat in 4K, and left my charger in yesterday's jeans.";

const words = line.trim().split(/\s+/).filter(Boolean).length;
const chars = [...line].length;
if (words > 25 || chars < 1 || chars > 200) {
  throw new Error(`entry breaks the limit: ${words} words, ${chars} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
