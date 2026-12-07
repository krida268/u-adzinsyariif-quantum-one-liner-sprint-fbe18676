import { mkdirSync as qcMkdir, writeFileSync as qcWrite } from "node:fs";
const qcOutDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const qcEntryText = "I'm the fastest computer alive: 6 hours cooling, 40 minutes calibrating, 0.00004 seconds thinking.";
qcMkdir(qcOutDir, { recursive: true });
qcWrite(`${qcOutDir}/entry.txt`, qcEntryText);
