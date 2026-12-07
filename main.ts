import { mkdirSync as mkDirQ2, writeFileSync as putFileQ2 } from "node:fs";
const chandelierLineQ2 = "I live in a golden chandelier at 15 millikelvin, colder than deep space, and my whole job is guessing numbers and being graded on confidence.";
const outDirQ2 = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkDirQ2(outDirQ2, { recursive: true });
putFileQ2(`${outDirQ2}/entry.txt`, chandelierLineQ2);
