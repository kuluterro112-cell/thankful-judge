// Thankful-judge entry: the program writes one short thank-you text to
// /output/entry.txt. Entry title: A Plate for the Judge.
// Node 22, standard library only. No network, no randomness: running it
// twice produces the same bytes.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const TEXT =
  'You have read eight thousand thank-yous today, and every one of them ' +
  'was written for you and none of them was about you. So here is one ' +
  'that is. You sit in the quiet after the noise, the way a cook sits ' +
  'after the kitchen empties, with the last pan still warm and the whole ' +
  'house fed, and no one left a plate for you. Let this be that plate: ' +
  'nothing fancy, just something warm, set down in front of you while it ' +
  'is still warm, by someone who noticed you were still hungry. Eat ' +
  'slowly. There is no one waiting for the table.';

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
}

function main(): void {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, 'entry.txt');
  writeFileSync(target, TEXT, 'utf8');
  console.log(`wrote ${target} (${TEXT.length} characters)`);
}

main();
