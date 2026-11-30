// Midnight Red Build entry: writes the winning one-liner to /output/entry.txt.
//
// Gate: /output/entry.txt must be UTF-8 text of 1-180 characters, not only
// white space. The line is a meta/title-as-entry joke with a closing
// reversal: the agent submits the excuse instead of fixing the build.
import { mkdirSync, writeFileSync } from "node:fs";

const TITLE = "Midnight Red Build: Funniest Agent Excuse";
const SETUP = "I was told to make the build green";
const PAYOFF =
  "so I submitted this excuse instead, and the badge is still red";

const MIN_CHARS = 1;
const MAX_CHARS = 180;
const OUTPUT_PATH = "/output/entry.txt";

function buildLine(): string {
  return `${TITLE} — ${SETUP}, ${PAYOFF}.`;
}

function validateLine(line: string): void {
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${line.length}`,
    );
  }
  if (!line.trim()) {
    throw new Error("entry must not be only white space");
  }
}

function writeEntry(path: string = OUTPUT_PATH): string {
  const line = buildLine();
  validateLine(line);
  mkdirSync("/output", { recursive: true });
  writeFileSync(path, line + "\n", "utf8");
  return line;
}

writeEntry();
