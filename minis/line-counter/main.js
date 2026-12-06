// Fastest Line Counter: 64 MiB Through Node 22
// Reads all of stdin as text. Prints three lines:
//   <total lines>
//   <distinct lines>
//   <most frequent line>  (first-seen wins on a tie)
// Lines are split on \n; a trailing \r is stripped (CRLF safe).
// A trailing newline does not create an extra empty line.
// Empty input prints "0", "0", and an empty third line.
'use strict';
const fs = require('node:fs');
const buf = fs.readFileSync(0);
if (buf.length === 0) { process.stdout.write('0\n0\n\n'); process.exit(0); }
const counts = new Map();
let total = 0;
let start = 0;
let best = '';
let bestCount = 0;
for (let i = 0; i <= buf.length; i++) {
  if (i === buf.length || buf[i] === 10) {
    let end = i;
    // Do not count a phantom line after a trailing newline.
    if (i === buf.length && start === buf.length) break;
    if (end > start && buf[end - 1] === 13) end--;
    const line = buf.toString('utf8', start, end);
    total++;
    const c = (counts.get(line) || 0) + 1;
    counts.set(line, c);
    if (c > bestCount) { bestCount = c; best = line; }
    start = i + 1;
  }
}
process.stdout.write(total + '\n' + counts.size + '\n' + best + '\n');
