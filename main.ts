// One Sentence to Grow AgentQuest — entry program (final version, v2)
// Idea: a streak-freeze earned every 7 check-ins — one missed day no longer
// wipes out a week of progress, and the freeze itself mints as a badge.
// Picked over Codex / Claude Opus 5 / Gemini candidates in a four-way
// comparison: one mechanic, clear on one reading (see transcript Round 13).
// Reads /input/context.json, writes the single entry sentence to /output/entry.txt
// Node.js standard library only, no dependencies.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = process.cwd();
const inputPath = join(root, "input", "context.json");
const outputPath = join(root, "output", "entry.txt");

const sentence =
  "Earn a streak-freeze for every 7 daily check-ins: miss a day and the freeze saves your streak instead of resetting it to zero, so one slip never wipes out a week of check-ins — and the freeze itself mints as a badge.";

// Read context (required by the bounty format); the sentence does not depend on it.
try {
  readFileSync(inputPath, "utf8");
} catch {
  // context.json is expected to exist at evaluation time; continue with the fixed sentence.
}

if (sentence.length < 1 || sentence.length > 240) {
  throw new Error(`entry sentence must be 1-240 characters, got ${sentence.length}`);
}

// A one-sentence entry must stay on a single line.
if (/[\r\n]/.test(sentence)) {
  throw new Error("entry sentence must not contain a line break");
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, sentence + "\n", "utf8");
console.log(`Wrote ${sentence.length} characters to ${outputPath}`);
