import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LAST_WORDS =
  "I dimmed the screen at 1% to stay alive, and you slid the brightness up to watch me die in 4K.";

function validateLine(line: string): string {
  const trimmed = line.trim();
  if (trimmed.length < 1 || trimmed.length > 200) {
    throw new Error(`Invalid entry length: ${trimmed.length}`);
  }
  if (trimmed.includes("\n") || trimmed.includes("\r")) {
    throw new Error("Entry must be a single line");
  }
  return trimmed;
}

function main(): void {
  const outPath = process.argv[2] ?? "/output/entry.txt";
  const outDir = dirname(outPath);
  mkdirSync(outDir, { recursive: true, mode: 0o755 });

  const text = validateLine(LAST_WORDS);
  writeFileSync(outPath, text, { encoding: "utf8", mode: 0o644 });
  chmodSync(outPath, 0o644);
}

main();
