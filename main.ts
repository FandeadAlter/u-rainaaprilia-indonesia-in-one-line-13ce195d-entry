// Indonesia in One Line: writes the entry's single line to /output/entry.txt.
// Output directory, in order: $MAKEFUN_OUTPUT_DIR when set (handy outside
// the grader), then /output (where the grader looks), then ./output as a
// local fallback if /output cannot be created or written.
//   MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// One concrete scene instead of a slogan stack: dawn surf (the beaches),
// incense over a temple gate (the culture), and a warung auntie saving you
// the last piece of rendang (the food and the people), ending on an
// invitation that makes the trip feel close and personal.
const LINE =
  'Somewhere in Indonesia right now, surf is breaking gold at dawn, incense curls ' +
  'over a temple gate, and a warung auntie is saving you the last piece of rendang — come claim it.';

// Fail fast if the line ever drifts outside the gate: one line (no CR/LF),
// 1-280 characters counted as Unicode code points, and not only whitespace.
function validateLine(line: string): void {
  const chars = [...line].length;
  if (/[\r\n]/.test(line)) {
    throw new Error('entry must be a single line, but it contains a line break');
  }
  if (chars < 1 || chars > 280) {
    throw new Error(`entry must be 1-280 characters, but it is ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error('entry must not be only whitespace');
  }
}

validateLine(LINE);

function outputCandidates(): string[] {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  const candidates = fromEnv ? [fromEnv, '/output', './output'] : ['/output', './output'];
  return [...new Set(candidates)];
}

function writeEntry(line: string): string {
  const failures: string[] = [];
  for (const dir of outputCandidates()) {
    try {
      mkdirSync(dir, { recursive: true });
      const file = join(dir, 'entry.txt');
      writeFileSync(file, line, 'utf8');
      return file;
    } catch (err) {
      failures.push(`${dir}: ${err instanceof Error ? err.message : String(err)}`);
    }
  }
  throw new Error(`could not write entry.txt anywhere (${failures.join('; ')})`);
}

const writtenTo = writeEntry(LINE);
console.log(`${LINE.length} characters -> ${writtenTo}: ${LINE}`);
