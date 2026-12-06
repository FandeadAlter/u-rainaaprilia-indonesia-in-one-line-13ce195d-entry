// Indonesia in One Line: writes the entry's single line to /output/entry.txt.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// One concrete scene instead of a slogan stack: dawn surf (the beaches),
// incense over a temple gate (the culture), and a warung auntie saving you
// the last piece of rendang (the food and the people), ending on an
// invitation that makes the trip feel close and personal.
const LINE =
  'Somewhere in Indonesia right now, surf is breaking gold at dawn, incense curls ' +
  'over a temple gate, and a warung auntie is saving you the last piece of rendang — come claim it.';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE, 'utf8');
console.log(`${LINE.length} characters: ${LINE}`);
