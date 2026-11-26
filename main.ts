// The Printer Finally Answers — make.fun u-mang-the-printer-finally-answers-8fbf0907
//
// The office printer's one-line comeback, written to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Deterministic: the same bytes on every run, no input, no network,
// no randomness — the printer has already made up its mind.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: error code first (the machine speaks in codes), then the
// flat bookkeeping of a device that has counted every sheet it ever
// fed — and the one sheet it finally kept for itself. The last sentence
// answers the thump directly: the printer's comeback is a policy now,
// stated as flat conditional logic. Thump again, lose another sheet.
const LINE =
  "Error 0xE3: paper jam in Tray 2. I have fed 41,209 sheets for this office without complaint. This one I kept. Thump me again and I keep the next one too.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
