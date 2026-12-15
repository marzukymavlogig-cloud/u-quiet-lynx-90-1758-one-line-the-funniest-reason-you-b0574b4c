// One Line: The Funniest Reason You Are Running Late Today
// Writes the entry line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Gate: UTF-8 text of 1-200 characters, not only whitespace, one line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My fridge started beeping in Morse code, and I stayed to find out whether it was a threat.";

function validate(line: string): void {
  if (line.trim().length === 0) throw new Error("entry is only whitespace");
  if ([...line].length < 1 || [...line].length > 200)
    throw new Error(`entry must be 1-200 characters, got ${[...line].length}`);
  if (/[\r\n]/.test(line)) throw new Error("entry must be a single line");
  if (line !== line.trim()) throw new Error("entry has surrounding whitespace");
  // Judge brief: the joke lands by the end of a single sentence.
  const sentences = line.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  if (sentences.length !== 1)
    throw new Error(`entry must be one sentence, got ${sentences.length}`);
}

validate(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${[...LINE].length} characters to ${join(outDir, "entry.txt")}`);
