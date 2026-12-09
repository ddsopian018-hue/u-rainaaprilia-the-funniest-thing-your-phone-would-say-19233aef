/* The Funniest Thing Your Phone Would Say — joke mechanics.
   Setup: the phone remembers being dropped face-down on concrete
   because its owner chose to save the latte instead.
   Swerve: the damage is not just a cracked screen — the phone now
   has trust issues and its front camera takes blurry revenge selfies.
   First-person phone voice, one sentence, concrete grievance. */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You dropped me face-down on concrete to save your latte, so now I have a cracked screen, trust issues, and a front camera that only takes blurry revenge selfies of your double chin.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line out of gate: ${LINE.length} chars`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
