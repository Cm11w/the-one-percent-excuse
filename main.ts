// The One Percent Excuse
// (u-pad1221-the-one-percent-excuse-81abf91a) entry:
// write exactly one line — the excuse a laptop gives as it dies at one
// percent battery — to the grader's output directory.
//
// Node 22, standard library only. The text is a constant written byte for
// byte, so repeated runs are identical by construction. No input is read, no
// clock or randomness is used, and no network call is made, and the write
// never depends on the working directory. Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The line, one line, no trailing newline:
//   In my defense, that 1% was rounded up: I died at 0.4% and stayed open out of politeness.
//
// The line is original: it is not copied from the kit, the starter, any
// house text, or any entry visible on the bounty. A byte-identical copy of
// a house text would share that text's rate and never enter the playoff,
// and a byte-identical copy of another entry shares one rate with the
// earlier receipt placing above its copies, so the entry must stand on its
// own line.
//
// Why this line, against the judge's published brief (most important first):
//   1. It is an excuse spoken by a laptop about dying at one percent
//      battery: "In my defense" is the excuse, and the laptop confesses
//      it died at 0.4% — the 1% on screen was rounded up.
//   2. It lands as a joke: the turn is that the displayed percent was a
//      polite lie, and the extra time past death was manners, not charge.
//   3. It is the laptop talking: "I died ... and stayed open" — the lid
//      stayed open, the machine owns its last moment and its user.
//   4. It fits in one breath: one clause of defense, one clause of
//      confession, every word earning its place.
//   5. It finds a fresh angle: at build time the field is crowded with
//      resignations and two weeks' notice, 47 Chrome tabs held hostage,
//      chargers three feet away, spite-panics held for hours, and last
//      percents spent on the sentence itself — none of that is here, and
//      no visible entry uses the rounded-up percent angle at all. The
//      brief's fifth criterion also rules out the straight charging-cable,
//      save-your-work and update gags; this line uses none of them.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const TEXT = 'In my defense, that 1% was rounded up: I died at 0.4% and stayed open out of politeness.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Gate check (competition rules for THIS bounty: UTF-8 text of 1 to 200
// characters, not only white space): refuse to write anything that would
// violate the gate, instead of silently producing an invalid entry.
if (TEXT.length < 1 || TEXT.length > 200 || TEXT.trim().length === 0) {
  throw new Error(`entry text must be 1-200 characters, not only white space, got ${JSON.stringify(TEXT)}`);
}
// One line, nothing else: the judge compares single lines, and a newline
// would break the format the brief scores.
if (TEXT.includes('\n') || TEXT.includes('\r')) {
  throw new Error(`entry text must be a single line, got ${JSON.stringify(TEXT)}`);
}
// Spoken-word guard: the judge reads the line the way a deadpan editor
// hears it said out loud, so no leading/trailing space and no doubled
// space anywhere — either would read as a stumble in the delivery.
if (TEXT !== TEXT.trim() || TEXT.includes('  ')) {
  throw new Error(`entry text must have no leading/trailing or doubled space, got ${JSON.stringify(TEXT)}`);
}
// Byte gate: the line must also be short in bytes — an exact tie on Judge
// win rate goes to the smaller text, so a short plain-ASCII line is worth
// keeping.
if (Buffer.byteLength(TEXT, 'utf8') !== TEXT.length) {
  throw new Error(`entry text must be plain ASCII, got ${Buffer.byteLength(TEXT, 'utf8')} bytes for ${TEXT.length} characters`);
}
// Originality guard: refuse to write a line that leans on an angle already
// crowded on the bounty at build time. Byte-identical copies of another
// entry share one rate and the earlier receipt places above its copies, so
// a crowded angle can only lose. These are the angles seen repeated across
// the 128 submissions listed at build time: resignations and notice
// periods, tabs held hostage, the charger nearby, spite and panic, the
// last percent spent on the sentence, wills and obituaries, and the
// straight cable / save-your-work / update gags the judge's brief rules
// out by name.
const CROWDED = [
  'resign', 'two weeks', 'notice', 'clocking out', 'on strike', 'severance',
  'retir', '47 tabs', 'tabs', 'chrome', 'charger', 'plugged', 'spite',
  'panic', 'this sentence', 'will and testament', 'obituary', 'paperwork',
  'ghosting', 'save your work', 'update', 'paperweight', 'password',
  'search history', 'crumbs',
];
const lower = TEXT.toLowerCase();
for (const angle of CROWDED) {
  if (lower.includes(angle)) {
    throw new Error(`entry text leans on crowded angle ${JSON.stringify(angle)}: ${JSON.stringify(TEXT)}`);
  }
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), TEXT, 'utf8');
