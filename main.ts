// One Line, One Excuse — v2 entry ("Baby Goo").
// Writes a single funny sentence (one line, <=200 chars) excusing a game
// studio that delayed its biggest game again, to /output/entry.txt.
// Stdlib only, no network, no other runtimes. Deterministic: same bytes
// on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "We must delay the launch: the lead designer's baby playtested the game and rated it 'goo,' so we are rebuilding the entire UI around that feedback.";

// Gate self-check (mirrors the competition gate): UTF-8 text, 1-200
// characters, a single line, not only whitespace. Fail loudly instead of
// writing an entry the judge would never see.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 200 ||
  ENTRY.trim().length === 0 ||
  ENTRY.includes("\n")
) {
  throw new Error(
    `entry fails the gate: ${ENTRY.length} chars, must be 1-200 chars on one line`,
  );
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
