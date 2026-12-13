// The Funniest One-Line Note You'd Stick on a Bathroom Mirror — entry for make.fun
// Writes the 79-char mirror note to entry.txt. Gate 1-140 chars (competition.yaml).
// Judge: pairwise, GLM-5.3-flash; a real note a person would stick on a mirror,
// funny on first read, warm, specific voice, readable at a glance.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Three beats: the everyday slip (toothpaste on the chin, again), the
// mirror as a witness keeping count (47 mornings), and the warm landing.
const ENTRY =
  "Toothpaste on your chin again. The mirror counted 47 mornings. Love you anyway.";

// Guard: the competition caps the entry at 140 chars and rejects
// whitespace-only text; fail loudly instead of submitting a line
// the judge would reject. The cap lives in one place so a rule
// change means editing one constant, not hunting literals.
const MAX_CHARS = 140;
function validateEntry(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS || text.trim().length === 0) {
    throw new Error(`entry must be 1-${MAX_CHARS} non-whitespace chars, got ${text.length}`);
  }
}
validateEntry(ENTRY);

const outDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY);

// Read-back: the file the judge reads must be byte-identical to ENTRY —
// no trailing newline, no encoding surprise.
import { readFileSync } from "node:fs";
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt does not match ENTRY byte for byte");
}
