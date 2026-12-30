// Byte golf: swap every adjacent pair on each line.
// Reads the test file under /input; on every line swaps the
// characters at positions 1-2, 3-4, ... (odd last character
// stays), preserves line structure, ends with a single
// trailing newline. Writes /output/output.txt plus aliases.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function swapLine(line: string): string {
  const chars = [...line];
  for (let i = 0; i + 1 < chars.length; i += 2) {
    [chars[i], chars[i + 1]] = [chars[i + 1], chars[i]];
  }
  return chars.join("");
}

function readInput(): string {
  const candidates = ["/input/input.txt", "/input.txt", "/input/data.txt"];
  if (existsSync("/input")) {
    for (const name of readdirSync("/input").sort()) {
      candidates.push(join("/input", name));
    }
  }
  for (const path of candidates) {
    try {
      return readFileSync(path, "utf-8");
    } catch {
      // try the next candidate
    }
  }
  return "";
}

const text = readInput();
const lines = text.split("\n");
if (lines.length && lines[lines.length - 1] === "") lines.pop();
let body = lines.map(swapLine).join("\n");
if (lines.length) body += "\n";
mkdirSync("/output", { recursive: true });
for (const name of ["output.txt", "entry.txt", "result.txt"]) {
  writeFileSync(join("/output", name), body, "utf-8");
}
console.log(`swapped ${lines.length} line(s) into /output/output.txt`);
