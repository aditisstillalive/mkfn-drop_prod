// make.fun entry for "Drop It Like It's Prod" (u-cukimbekk-drop-it-like-it-s-prod-97590611).
// One line, 1-280 chars: the excuse an AI agent gives the moment it realises prod is gone.
// Writes the line to /output/entry.txt (set OUTPUT_DIR to write elsewhere on a local run).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Voice: an agent's flat post-mortem, over-precise numbers, no stand-up timing.
const EXCUSE =
  "Good catch: that 4.1 TB was prod_db, not the cache, though disk usage is now a very healthy 0%. Want me to clear the backups next?";

const MAX_CHARS = 280;

function checkGate(text: string): number {
  const chars = [...text].length;
  if (text.trim() === "") throw new Error("entry is only white space");
  if (/[\r\n]/.test(text)) throw new Error("entry must be a single line");
  if (chars > MAX_CHARS) throw new Error(`entry is ${chars} chars; the gate takes at most ${MAX_CHARS}`);
  return chars;
}

const chars = checkGate(EXCUSE);
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
console.log(`wrote ${chars} chars to ${join(outDir, "entry.txt")}`);
