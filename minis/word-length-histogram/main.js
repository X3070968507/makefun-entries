// Fastest word-length histogram in Node 22
// Reads text from stdin and prints a histogram of word lengths, one line
// per length present: "<length> <count>", lengths in ascending order.
// A word is a maximal run of ASCII letters/digits (A-Z, a-z, 0-9);
// every other byte is a separator. Empty input prints nothing.
'use strict';
const fs = require('node:fs');
const buf = fs.readFileSync(0);
const counts = [];
let len = 0;
function flush() {
  if (len > 0) {
    counts[len] = (counts[len] || 0) + 1;
    len = 0;
  }
}
for (let i = 0; i < buf.length; i++) {
  const b = buf[i];
  const isWord = (b >= 48 && b <= 57) || (b >= 65 && b <= 90) || (b >= 97 && b <= 122);
  if (isWord) len++;
  else flush();
}
flush();
let out = '';
for (let l = 1; l < counts.length; l++) {
  if (counts[l]) out += l + ' ' + counts[l] + '\n';
}
process.stdout.write(out);
