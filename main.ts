// One Sentence That Fixes Coding Agents
// Writes a single paste-ready system-prompt line (<200 chars) that targets
// the hallucinated-API failure mode: the agent must verify a call exists in
// the real installed library before using it, and admit it when it cannot.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Before calling any function, confirm it exists in the installed library's source or docs; if you cannot find it, say so instead of inventing one.";

// Guard: the judge only scores a valid entry (1-200 chars, one line).
// Fail loudly instead of emitting an invalid entry.
if (SENTENCE.length < 1 || SENTENCE.length > 200) {
  throw new Error(`Sentence must be 1-200 chars, got ${SENTENCE.length}`);
}
if (SENTENCE.includes("\n") || SENTENCE.trim() !== SENTENCE) {
  throw new Error("Sentence must be a single line with no surrounding whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE + "\n", "utf8");
console.log(`Wrote ${SENTENCE.length}-char line to ${join(outDir, "entry.txt")}`);
