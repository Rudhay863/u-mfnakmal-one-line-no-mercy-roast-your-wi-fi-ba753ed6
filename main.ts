// One Line, No Mercy: Roast Your Wi-Fi
// Writes a single brutal line roasting my own Wi-Fi to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Full bars, one corner, zero shame: my Wi-Fi is a landlord who takes the rent, fixes nothing, and blames me for the leak.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(`Wrote ${line.length} characters to /output/entry.txt`);
