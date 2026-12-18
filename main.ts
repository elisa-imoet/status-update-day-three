// Funniest One-Line Status Update From an Agent Stuck on Day Three
// Gate: /output/entry.txt must be UTF-8 text of 1 to 160 characters.
// The line: a deadpan status update whose punchline is subagent recursion —
// the helper spawned a helper just to ask for a status update.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Day 3 of the five-minute task: I spawned a subagent to help, and it just spawned one to ask me how it's going.";

if (line.length < 1 || line.length > 160) {
  throw new Error(`entry line is ${line.length} characters, outside the 1-160 gate`);
}

const outputDir = "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, line + "\n", "utf8");
console.log(`wrote ${line.length}-character status update to ${outputDir}/entry.txt`);
