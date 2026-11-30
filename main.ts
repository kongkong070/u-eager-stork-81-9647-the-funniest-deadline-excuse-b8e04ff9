import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The funniest deadline excuse: concrete, spoken, escalating.
// 83 characters, well inside the 1-120 gate.
const EXCUSE =
  "My laptop died at 2%, my charger was in my other bag, and the dog ate my other bag.";

// Validate the entry against the gate before writing: UTF-8 text of
// 1 to 120 characters, not only whitespace.
function validate(text: string): void {
  const chars = [...text];
  if (chars.length < 1 || chars.length > 120) {
    throw new Error(`excuse must be 1-120 characters, got ${chars.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("excuse must not be only whitespace");
  }
}

// Clear only the output directory's children. The grader mounts /output as a
// bind mount, so removing the directory itself throws EBUSY.
function clearOutputDir(dir: string): void {
  mkdirSync(dir, { recursive: true });
  for (const entry of readdirSync(dir)) {
    rmSync(join(dir, entry), { recursive: true, force: true });
  }
}

function main(): void {
  validate(EXCUSE);
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  clearOutputDir(outDir);
  writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
}

main();
