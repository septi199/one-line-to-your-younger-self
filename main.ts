import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";

// The entry: one line to my younger self.
const ENTRY_PARTS = [
  "Kid, stop practising your autograph — nobody will ever ask for it,",
  "and the future signs everything with a thumbprint.",
];

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = "entry.txt";
const MIN_LENGTH = 1;
const MAX_LENGTH = 200;

function buildLine(): string {
  return ENTRY_PARTS.join(" ");
}

function checkLength(line: string): void {
  if (line.length < MIN_LENGTH || line.length > MAX_LENGTH) {
    throw new Error(
      `Entry length ${line.length} is outside the ${MIN_LENGTH}-${MAX_LENGTH} char gate.`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("Entry must not be only whitespace.");
  }
}

function resolveOutputPath(): string {
  return join(OUTPUT_DIR, OUTPUT_FILE);
}

function writeEntry(line: string, outPath: string): void {
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, line, "utf8");
}

function hashOf(text: string): string {
  return createHash("sha256").update(text, "utf8").digest("hex");
}

function verifyEntry(line: string, outPath: string): void {
  const written = readFileSync(outPath, "utf8");
  if (written !== line) {
    throw new Error("Written output does not match the entry line.");
  }
  if (hashOf(written) !== hashOf(line)) {
    throw new Error("Written output hash does not match the entry hash.");
  }
}

function main(): void {
  const line = buildLine();
  checkLength(line);
  const outPath = resolveOutputPath();
  writeEntry(line, outPath);
  verifyEntry(line, outPath);
  process.stdout.write(line);
}

main();
