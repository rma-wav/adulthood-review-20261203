// Adulthood, Reviewed in One Sentence — a single funny, painfully honest
// line in the voice of an online store review of being an adult.
//
// Deterministic: the same line, byte for byte, on every run. No input, no
// network, no randomness — the line is a constant, authored in-session and
// judged against the judge's five criteria (a real product-review voice, a
// joke rooted in a recognizable adult truth, a specific adult experience,
// would-not-recommend energy, as few words as possible).
//
// The line: the buyer paid for freedom and received bills, back pain, and a
// Sunday-night dread subscription that cannot be cancelled — three specific
// adult truths stacked into one complaint, with the review framing ("Zero
// stars", "I bought") doing the store-review work.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Zero stars: I bought adulthood for the freedom and got bills, back pain, and a Sunday-night dread subscription I can't cancel.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 160 characters,
// and the task caps the sentence at 25 words. Enforce both here so a bad
// line fails loudly instead of silently scoring zero.
const wordCount = LINE.trim().split(/\s+/).length;
if (wordCount > 25) {
  throw new Error(`entry must be at most 25 words, got ${wordCount}`);
}
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry must be 1-160 characters, got ${LINE.length}`);
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}
// Plain text only: no links, no images, no line breaks.
if (/https?:\/\/|www\./i.test(LINE)) {
  throw new Error("entry must contain no links");
}

// The grader runs the program with /output as its output directory. For
// local verification on a machine where /output is not writable, OUTPUT_DIR
// may point elsewhere; the grader path is unchanged by default.
const outDir = process.env.OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
