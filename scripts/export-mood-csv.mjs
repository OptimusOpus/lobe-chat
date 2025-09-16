#!/usr/bin/env node
import { createReadStream, createWriteStream, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import readline from 'node:readline';

const root = resolve(new URL('.', import.meta.url).pathname, '..', '..');
const inputPath = resolve(root, 'data/wellness/mood/log.jsonl');
const outputPath = resolve(root, 'data/wellness/mood/export.csv');

mkdirSync(dirname(outputPath), { recursive: true });

const out = createWriteStream(outputPath, { flags: 'w' });
out.write('date,score,note\n');

const input = createReadStream(inputPath, { encoding: 'utf8' });
const rl = readline.createInterface({ input, crlfDelay: Infinity });

let count = 0;
for await (const line of rl) {
  const s = line.trim();
  if (!s) continue;
  try {
    const obj = JSON.parse(s);
    const date = String(obj.date ?? '').replace(/\n|,/g, ' ').trim();
    const score = Number(obj.score ?? '').toString();
    const note = String(obj.note ?? '').replace(/\n/g, ' ').replace(/"/g, '""');
    // Basic CSV escaping: wrap note in quotes if it contains comma or quotes
    const safeNote = /[",]/.test(note) ? `"${note}"` : note;
    out.write(`${date},${score},${safeNote}\n`);
    count++;
  } catch {}
}

out.end(() => {
  console.log(`Wrote ${count} rows to ${outputPath}`);
});

