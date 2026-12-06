import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I ran 1,024 versions of this date in 0.0004 seconds; observation collapsed me into the one explaining superposition over soup.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${line}\n`, "utf8");
