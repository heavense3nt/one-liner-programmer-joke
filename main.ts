import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One original programmer one-liner. Deterministic: the program always
// writes exactly this text.
const JOKE =
  "I deployed on Friday and spent the weekend refreshing the dashboard like it owed me money.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
