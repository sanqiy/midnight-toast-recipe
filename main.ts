// The Midnight Toast Recipe Contest — make.fun entry.
// Writes one short toast recipe (one slice of bread, four pantry
// ingredients) to <output>/entry.txt and validates it against the
// competition gate: UTF-8 text of 1 to 600 characters, not only
// whitespace, a single line, no trailing newline.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Midnight Pan-Fried Honey Toast: Melt 1 tbsp salted butter in a small " +
  "pan over medium heat and fry one thick slice of white bread until " +
  "deeply golden and crisp on both sides, about 2 minutes. Slide it onto " +
  "a plate, drizzle 1 tbsp honey in slow zigzags, dust with a pinch of " +
  "cinnamon, and finish with a pinch of flaky sea salt. The salt turns " +
  "the honey almost caramel; the cinnamon smells like a bakery at 2 a.m. " +
  "Eat it hot, standing over the sink, in three perfect bites — no plate " +
  "to wash, no regrets.";

const MAX_CHARS = 600;

function validate(text: string): void {
  const chars = [...text];
  if (chars.length < 1 || chars.length > MAX_CHARS) {
    throw new Error(
      `entry is ${chars.length} characters, must be 1 to ${MAX_CHARS}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text.endsWith("\n")) {
    throw new Error("entry must not end with a newline");
  }
}

function main(): void {
  validate(ENTRY);
  // The grader mounts the output directory at /output and also sets
  // MAKEFUN_OUTPUT_DIR; locally that variable points at a temp dir.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, "entry.txt");
  writeFileSync(outFile, ENTRY, "utf8");
  // Read back and re-validate: what the judge reads must be exactly
  // what was written, gate-valid, byte for byte.
  const written = readFileSync(outFile, "utf8");
  if (written !== ENTRY) {
    throw new Error("entry.txt read-back differs from the entry");
  }
  validate(written);
  console.log(
    `wrote entry.txt (${[...ENTRY].length} characters, ${Buffer.byteLength(ENTRY, "utf8")} bytes)`,
  );
}

main();
