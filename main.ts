import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One toddler, one negotiation, one line. The monster clause is non-negotiable.
const line =
  "Mama, if I sleep now, the monsters get bored and visit YOUR room. One more story keeps us both safe.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
