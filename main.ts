// The Apology After the Wrong Fix — make.fun entry.
// Writes one original funny apology line to /output/entry.txt.
// Node 22, standard library only. Deterministic: no network, no model
// call, no randomness. The line is a fixed string, written unchanged.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry \u2014 I was so sure I'd fixed your bug that I closed the ticket, then discovered the bug I fixed lives in a repo we don't even own.";

// Gate (per the kit): /output/entry.txt must be UTF-8 text of 1-200
// characters, not only white space. Enforce it here and fail loudly
// instead of shipping an invalid entry.
const chars = [...LINE].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry is ${chars} characters, gate allows 1-200`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry is only white space");
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${chars} characters to ${join(outDir, "entry.txt")}`);
console.log(LINE);
