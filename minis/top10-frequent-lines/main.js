// Fastest Top-10 Most Frequent Lines
// Reads all of stdin as text and prints the 10 most frequent lines,
// one per line, most frequent first. Ties are broken by first
// occurrence. Fewer than 10 distinct lines => prints all of them.
// Lines are split on \n; a trailing \r is stripped (CRLF safe).
// A trailing newline does not create an extra empty line.
'use strict';
const fs = require('node:fs');
const buf = fs.readFileSync(0);
if (buf.length === 0) process.exit(0);
const order = [];
const counts = new Map();
let start = 0;
for (let i = 0; i <= buf.length; i++) {
  if (i === buf.length || buf[i] === 10) {
    if (i === buf.length && start === buf.length) break;
    let end = i;
    if (end > start && buf[end - 1] === 13) end--;
    const line = buf.toString('utf8', start, end);
    if (!counts.has(line)) { counts.set(line, 1); order.push(line); }
    else counts.set(line, counts.get(line) + 1);
    start = i + 1;
  }
}
const ranked = order
  .map((line, idx) => ({ line, c: counts.get(line), idx }))
  .sort((a, b) => (b.c - a.c) || (a.idx - b.idx))
  .slice(0, 10);
process.stdout.write(ranked.map((r) => r.line).join('\n') + (ranked.length ? '\n' : ''));
