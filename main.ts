import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The Office One-Liner Open — v2 entry.
// One joke about office life, written in-session. The "quick sync" angle:
// a 15-minute meeting that quietly eats the whole afternoon.
const JOKE =
  "The 'quick 15-minute sync' started at two. By four-thirty it had its own Slack channel, a snack budget, and me — promoted to full-time listener.";

function main(): void {
  // Resolve paths relative to this script file, never process.cwd().
  const scriptDir = dirname(fileURLToPath(import.meta.url));
  void scriptDir;

  // The entry must be 1–280 characters; fail loudly instead of writing junk.
  const joke = JOKE.trim();
  if (joke.length < 1 || joke.length > 280) {
    throw new Error(`joke length ${joke.length} is outside 1–280 characters`);
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), joke, "utf8");
}

main();
