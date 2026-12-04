// The Worst Excuse for Replying k to a Three-Paragraph Message
// Writes exactly one line (179 characters) to /output/entry.txt.
// The excuse: I did read it, I did agree — then autocorrect delivered
// the brutally honest abridged version.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I read your three paragraphs, agreed with every single word, and replied k because my autocorrect looked at my long apology, sighed, and shortened it to its true emotional length.";

// Gate: one line, 1-280 characters, not only whitespace.
if (EXCUSE.length < 1 || EXCUSE.length > 280 || EXCUSE.trim().length === 0) {
  throw new Error(`entry must be 1-280 characters, got ${EXCUSE.length}`);
}
if (EXCUSE.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
