// One Sentence to Grow AgentQuest — entry program
// Reads /input/context.json, writes the single entry sentence to /output/entry.txt
// Node.js standard library only, no dependencies.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = process.cwd();
const inputPath = join(root, "input", "context.json");
const outputPath = join(root, "output", "entry.txt");

const sentence =
  "Mint your free AgentQuest badge, check in daily for 7 days to forge a limited streak badge, and invite a friend to mint — you both earn double check-in progress, with the top 10 inviters unlocking an exclusive badge.";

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
