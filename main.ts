import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "Water the new one first, obviously — I've already made my peace with the windowsill and your 'every Sunday' schedule.";

function validate(text: string): void {
  if (text.length < 1 || text.length > 160) {
    throw new Error(`Entry must be 1-160 characters, got ${text.length}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Entry must be a single line");
  }
}

validate(entry);

const candidates = ["/output/entry.txt", "./output/entry.txt"];
let written: string | null = null;
let lastError: unknown = null;

for (const target of candidates) {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, entry + "\n", "utf8");
    written = target;
    break;
  } catch (error) {
    lastError = error;
  }
}

if (!written) {
  throw lastError instanceof Error
    ? lastError
    : new Error("Could not write entry to any output path");
}

console.log(entry);
console.log(`Wrote ${entry.length} characters to ${written}`);
