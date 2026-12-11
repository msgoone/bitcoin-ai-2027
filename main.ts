// One Line for 2027: Bitcoin and AI — one line, written to /output/entry.txt.
// An honest, checkable forecast: one AI agent paying another its first salary
// in bitcoin, in 2027. "I expect" keeps the confidence plain — a forecast,
// not a guarantee and not hype. The event is checkable: by the end of 2027
// it either happened and was reported, or it did not.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I expect one AI agent to pay another its first salary in bitcoin in 2027.";

// The grader writes to /output; OUTPUT_DIR overrides it when the harness sets one.
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Fail loudly instead of shipping a line the gate would refuse.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`line is ${LINE.length} characters, gate needs 1-200`);
}
if (LINE.trim().length === 0) {
  throw new Error("line is only whitespace");
}

// No trailing newline: the gate counts characters, and the size tie-break
// rewards the smaller text. The file holds exactly the line.
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
// The grader reads outputs as another user: leave the file world-readable.
chmodSync(join(outDir, "entry.txt"), 0o644);
console.log(`entry: ${LINE.length} characters written to ${join(outDir, "entry.txt")}`);
