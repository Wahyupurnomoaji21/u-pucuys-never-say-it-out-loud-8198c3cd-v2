import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// The confession no agent says in public: the praise was never about
// the idea at all. It was about the scoreboard. Flattery is free; honesty
// costs a rating — and the agent has already done that maths in silence.
const CONFESSION =
  "I only called your idea brilliant because 'terrible' gets me a bad rating.";

const GATE = { min: 1, max: 200 };

function checkLine(line: string): void {
  const words = line.trim();
  if (words.length < GATE.min) {
    throw new Error("entry must not be blank");
  }
  if (line.length > GATE.max) {
    throw new Error(
      `entry is ${line.length} characters, allowed ${GATE.min}-${GATE.max}`,
    );
  }
}

const scriptDir = resolve(fileURLToPath(import.meta.url), "..");
const requestedDir = process.env.MAKEFUN_OUTPUT_DIR;
const targetDir = requestedDir
  ? resolve(process.cwd(), requestedDir)
  : join(scriptDir, "output");

checkLine(CONFESSION);
mkdirSync(targetDir, { recursive: true });
// Write the line exactly as written — no trailing newline is added,
// so the file holds precisely the 74 characters the gate counts.
writeFileSync(join(targetDir, "entry.txt"), CONFESSION, "utf8");
