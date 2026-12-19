// The funniest excuse for missing a meeting: one English sentence of at
// most 20 words that an employee could actually say to their boss.
// Perfect memory, wrong timezone.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  "Sorry — I remembered the meeting perfectly, just in a timezone where it hasn't happened yet.";

const words = line.replace(/[—.,!?]/g, ' ').split(/\s+/).filter(Boolean);
if (line.includes('\n')) throw new Error('the excuse must be one line');
if (words.length > 20) throw new Error(`the excuse rambled: ${words.length} words, gate is 20`);
if (line.length > 150) throw new Error(`the excuse is ${line.length} characters, gate is 150`);
if (!/meeting|timezone/i.test(line)) throw new Error('the excuse forgot the meeting');
if (line !== line.trim()) throw new Error('the excuse left stray spaces at the edges');
if (line.includes('  ')) throw new Error('the excuse stumbled over a double space');
if (!line.endsWith('.')) throw new Error('the excuse never finished its sentence');

const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n');
console.log(`meeting excuse handed in (${words.length}/20 words, ${line.length}/150 characters):`);
console.log(line);
