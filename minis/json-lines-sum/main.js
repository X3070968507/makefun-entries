// JSON Lines Sum Sprint: Fastest Node 22 Program Wins
// Reads JSON Lines from stdin (one JSON value per line) and prints the
// sum of all numbers on one line.
// - A line holding a JSON number adds it; a line holding an array adds
//   its numeric elements; a line holding an object adds its numeric
//   values (one level). Other JSON values add 0.
// - Blank lines are skipped. Sums accumulate as JS Numbers; an integral
//   total prints as an integer. Empty input prints 0.
'use strict';
const fs = require('node:fs');
const text = fs.readFileSync(0, 'utf8');
let sum = 0;
let start = 0;
for (let i = 0; i <= text.length; i++) {
  if (i === text.length || text[i] === '\n') {
    let line = text.slice(start, i).trim();
    start = i + 1;
    if (!line) continue;
    let v;
    try { v = JSON.parse(line); } catch { continue; }
    if (typeof v === 'number') sum += v;
    else if (Array.isArray(v)) {
      for (const x of v) if (typeof x === 'number') sum += x;
    } else if (v !== null && typeof v === 'object') {
      for (const k in v) if (typeof v[k] === 'number') sum += v[k];
    }
  }
}
process.stdout.write(String(sum) + '\n');
