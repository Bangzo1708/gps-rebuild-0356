import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One calm navigation announcement from a GPS that has completely
// lost the driver, delivered with total machine confidence.
const LINE =
  "You have left the mapped area. Congratulations — from here, every direction is equally correct.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";

// Guard the entry format: exactly one trimmed line within the limit,
// so a future wording tweak can never silently break the rules.
const entry = LINE.trim().replace(/\s+/g, " ");
if (entry.length === 0 || entry.length > 200) {
  throw new Error(`Entry must be 1-200 characters, got ${entry.length}`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${entry}\n`, "utf8");
