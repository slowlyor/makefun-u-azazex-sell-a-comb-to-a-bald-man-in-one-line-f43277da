// Sell a Comb to a Bald Man in One Line — make.fun entry.
// Writes a single sales line to /output/entry.txt.
//
// Judge brief strategy: conviction first (a real offer: named product,
// price, and a nudge), then comic timing (dead straight, laugh lands in
// the last few words), then originality (an unexpected pair — NOT the
// comb/bald man retold), then economy (no warm-up, no filler).
// Pair chosen: a mirror sold to a vampire — the one buyer who can never
// see himself in it. The punch ("Reflection sold separately") lands last.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Mirror for vampires, $19.99 \u2014 see yourself the way everyone else can't. Reflection sold separately.";

// Gate self-check: the sealed scorer requires 1–199 chars, non-blank,
// a single line. Fail loudly instead of writing an invalid entry.
if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`entry is ${LINE.length} chars, must be 1-199`);
}
if (/\n/.test(LINE) || LINE.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
