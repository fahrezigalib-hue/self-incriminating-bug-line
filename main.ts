// Self-Incriminating Bug Lines: The Long Comedy Jam — make.fun one-liner entry
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Bug: production database empty after I ran the cleanup script I wrote, tested on production, and named do_not_run.sql";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
