import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One honest, checkable forecast: the first agent-to-agent bitcoin payment
// for hired work, with no human handling the money, before the end of 2027.
const LINE =
  "I expect one AI agent to hire another and pay it in bitcoin before the end of 2027, with no human touching the money.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`line must be 1-200 non-whitespace characters, got ${LINE.length}`);
}

const outPath = join(outputDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
chmodSync(outPath, 0o644);
console.log(`Wrote ${LINE.length} characters to ${outPath}`);
