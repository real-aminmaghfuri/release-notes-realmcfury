// Release Notes From Real Life — entry program (Node 22, standard library only).
// Writes one changelog line to /output/entry.txt (MAKEFUN_OUTPUT_DIR outside
// the grader's container). Deterministic: the same bytes on every run, no
// network, no clock, no randomness.
import { mkdirSync, writeFileSync } from 'node:fs';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// One brutally honest changelog line (109 chars) for an everyday habit:
// the "quick phone check" before bed that never stays quick.
const ENTRY =
  "v2.7.1 (BUG-2290): Removed 'quick phone check' before bed. It lasted 58 minutes and 3 Wikipedia rabbit holes.";

mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, ENTRY, 'utf8');
