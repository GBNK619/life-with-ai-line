// life-with-ai-line — writes the entry line to entry.txt.
// Node-only: no dependencies, no network, no extra output files.

import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY_LINE: string =
  "My AI assistant knows my coffee order, my deadlines and my excuses, so now I lie to a machine that has receipts.";

function resolveOutputDirectory(): string {
  const fromEnvironment = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  if (fromEnvironment) {
    return path.resolve(fromEnvironment);
  }
  // Fall back to the directory containing this file.
  return path.dirname(fileURLToPath(import.meta.url));
}

function main(): void {
  if (ENTRY_LINE.length !== 112) {
    throw new Error(`Entry line must be 112 characters, got ${ENTRY_LINE.length}.`);
  }

  const outputDirectory = resolveOutputDirectory();
  mkdirSync(outputDirectory, { recursive: true });

  const outputPath = path.join(outputDirectory, "entry.txt");
  // Exact text, UTF-8, with no trailing newline added.
  writeFileSync(outputPath, ENTRY_LINE, { encoding: "utf8" });
}

main();
