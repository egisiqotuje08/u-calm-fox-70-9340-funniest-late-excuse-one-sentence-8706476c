// Funniest Late Excuse: One Sentence, Judged — entry program (Node 22, standard library only).
// Writes the single-sentence late excuse to /output/entry.txt as UTF-8 with no
// trailing newline, where the gate checks 1-199 characters and the judge
// (z-ai/glm-5.3-flash) compares it pairwise. For a local run,
// MAKEFUN_OUTPUT_DIR stands in for /output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Sorry I'm late, my reflection got stuck halfway out of the bathroom mirror, and I wasn't showing up to a meeting without my face.";

// Hold the line to the gate before writing: 1-199 Unicode code points and
// not only whitespace. The entry text itself is final and must not change.
const charCount = [...entry].length;
if (charCount < 1 || charCount > 199 || entry.trim().length === 0) {
  throw new Error(`entry.txt would fail the gate: ${charCount} characters`);
}

// The brief judges ONE sentence: exactly one terminal period, no line breaks,
// so the excuse can never drift into a second sentence the judge would punish.
const sentenceEndings = (entry.match(/[.!?]/g) ?? []).length;
if (sentenceEndings !== 1 || !entry.endsWith(".") || /[\r\n]/.test(entry)) {
  throw new Error(`entry.txt must be exactly one sentence, found ${sentenceEndings} endings`);
}
const byteCount = new TextEncoder().encode(entry).length;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, { encoding: "utf8" });
console.log(`entry.txt written: ${charCount} characters, ${byteCount} bytes, one sentence`);
