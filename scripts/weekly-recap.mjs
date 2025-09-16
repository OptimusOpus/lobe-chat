#!/usr/bin/env node
import { createReadStream } from 'node:fs';
import { resolve } from 'node:path';
import readline from 'node:readline';

const root = resolve(new URL('.', import.meta.url).pathname, '..', '..');
const inputPath = resolve(root, 'data/wellness/mood/log.jsonl');

const input = createReadStream(inputPath, { encoding: 'utf8' });
const rl = readline.createInterface({ input, crlfDelay: Infinity });

const entries = [];
for await (const line of rl) {
  const s = line.trim();
  if (!s) continue;
  try {
    const obj = JSON.parse(s);
    if (obj.date && typeof obj.score !== 'undefined') entries.push(obj);
  } catch {}
}

entries.sort((a, b) => String(a.date).localeCompare(String(b.date)));
const last7 = entries.slice(-7);
if (last7.length === 0) {
  console.log('No entries found for recap.');
  process.exit(0);
}

const scores = last7.map((e) => Number(e.score) || 0);
const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
const min = Math.min(...scores);
const max = Math.max(...scores);

console.log('Weekly Recap');
console.log('-------------');
console.log(`Entries: ${last7.length}`);
console.log(`Average: ${avg.toFixed(1)}`);
console.log(`Min: ${min}`);
console.log(`Max: ${max}`);
console.log('Dates:');
for (const e of last7) console.log(`- ${e.date}: ${e.score}${e.note ? ` (${e.note})` : ''}`);

