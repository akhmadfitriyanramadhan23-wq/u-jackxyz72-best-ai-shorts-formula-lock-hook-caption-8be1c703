// Best AI Shorts Formula — Lock Hook, Caption & Retention
// make.fun bounty: u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703
// A compact, repeatable formula for AI Shorts of 60 seconds or under,
// applied beat by beat to "I Let My AI Farm a Testnet While I Slept"
// (30-second faceless Short). Writes the formula to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const formula = "0:00 alarm 06:00, +$41.20: 'My AI farmed overnight — then it broke.' 0:02 swap 02:00, 0:08 bridge 03:30, 0:14 stake 05:00. 0:19 'wrong token!' 0:20 2-cut fix, 0:28 $41.20, 'tomorrow $100?' Word-by-word Anton 72pt low-third, $/times yellow. ChatGPT, ElevenLabs Adam, CapCut, 9:16";

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), formula, "utf8");
