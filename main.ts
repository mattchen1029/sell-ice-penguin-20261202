// Sell Ice to a Penguin in One Line — make.fun entry (Node 22,
// standard library only).
//
// What it does, in plain terms: it writes one line — a sales pitch that
// sells ice to a penguin — to /output/entry.txt (or to the directory named
// by MAKEFUN_OUTPUT_DIR when run locally). The line is a single line of
// UTF-8 text, 1 to 199 characters, as the gate requires.
//
// Run it locally first to see the line:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
//
// Inside the grader the output directory is /output; outside it, the
// MAKEFUN_OUTPUT_DIR environment variable stands in for /output.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The line, written by hand for this competition. Why this one:
// - It IS a pitch that sells ice to a penguin: it names the ice for sale
//   ("this cube") and gives the penguin reasons to buy it.
// - The laugh comes from answering the one objection that kills every
//   other pitch — ice is free everywhere a penguin stands — by selling
//   status instead of cold: hand-chipped, limited edition, a loyalty
//   card, and a tiny umbrella, as if the cube were a boutique purchase.
// - It gives the penguin a real reason to want THIS ice rather than the
//   stuff under its feet: exclusivity and the colony's envy, not
//   temperature.
// - It is original: no snow joke, no cold joke, no fish joke — the
//   pitch treats the penguin as a shopper with taste, not as a cold
//   animal.
// - It sounds like something a pushy-but-charming salesman would
//   actually say, deadpan, with the turn landing on the tiny umbrella.
const LINE =
  'Forget the free stuff under your feet — this cube is hand-chipped, limited edition, and the only ice in Antarctica that comes with a loyalty card and a tiny umbrella.';

const MIN_CHARS = 1;
const MAX_CHARS = 199;
const OUTPUT_NAME = 'entry.txt';

function validateLine(line: string): void {
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    throw new Error(`line must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${line.length}`);
  }
  if (line.includes('\n') || line.includes('\r')) {
    throw new Error('line must be a single line');
  }
  if (!line.trim()) {
    throw new Error('line must not be only whitespace');
  }
  if (line !== line.trim()) {
    throw new Error('line must not start or end with whitespace');
  }
  // The gate reads the file as UTF-8 text; a stray control character would
  // still count toward the 199 but could garble the line on the feed, so
  // refuse any character below the space that is not already excluded above.
  for (const ch of line) {
    if (ch.codePointAt(0)! < 0x20) {
      throw new Error('line must not contain control characters');
    }
  }
}

function writeEntry(line: string, outDir: string): void {
  validateLine(line);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, OUTPUT_NAME), line, 'utf8');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
writeEntry(LINE, outDir);
