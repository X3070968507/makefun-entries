// Fastest Prefix Finder in Node 22
// Finds the longest text prefix of at least 8 characters shared by the
// most lines, and prints that prefix alone on one line.
// - Lines are split on \n; a trailing \r is stripped (CRLF safe).
// - Each input line instance counts separately (duplicate lines count
//   once each). A prefix counts once per line that has it.
// - Ranking: highest line count first, then longest prefix, then
//   lexicographically smallest. No line of length >= 8 => empty line.
'use strict';
const fs = require('node:fs');
const buf = fs.readFileSync(0);
if (buf.length === 0) { process.stdout.write('\n'); process.exit(0); }
const counts = new Map();
let start = 0;
for (let i = 0; i <= buf.length; i++) {
  if (i === buf.length || buf[i] === 10) {
    if (i === buf.length && start === buf.length) break;
    let end = i;
    if (end > start && buf[end - 1] === 13) end--;
    const line = buf.toString('utf8', start, end);
    for (let len = 8; len <= line.length; len++) {
      const p = line.slice(0, len);
      counts.set(p, (counts.get(p) || 0) + 1);
    }
    start = i + 1;
  }
}
let best = '';
let bestCount = 0;
for (const [p, c] of counts) {
  if (c > bestCount ||
      (c === bestCount && (p.length > best.length ||
        (p.length === best.length && p < best)))) {
    best = p; bestCount = c;
  }
}
process.stdout.write(best + '\n');
