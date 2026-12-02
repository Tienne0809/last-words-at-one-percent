// Last Words at One Percent — entry program.
//
// Writes exactly one line of text to /output/entry.txt: the last words of a
// phone battery at 1% before the screen goes black. The output is a fixed
// string constant, so every run produces byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I stayed at 1% for an hour just to see if you'd charge me. You opened TikTok instead — so I'm dying now, out of spite, mid-scroll.";

// Gate self-check: the entry must be 1-200 characters, a single line, and
// more than whitespace, or the run fails loudly instead of shipping bad text.
const chars = [...LINE].length;
if (chars < 1 || chars > 200) throw new Error(`entry is ${chars} chars, gate needs 1-200`);
if (LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("entry must be one non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
