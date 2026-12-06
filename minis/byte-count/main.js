// Byte Count Sprint: Fastest Node 22 Counter
// Reads all of stdin as raw bytes. Prints, for each byte value that
// occurs, one line "<byte> <count>", byte values in ascending order.
// Empty input prints nothing.
'use strict';
const fs = require('node:fs');
const buf = fs.readFileSync(0);
const counts = new Uint32Array(256);
for (let i = 0; i < buf.length; i++) counts[buf[i]]++;
let out = '';
for (let b = 0; b < 256; b++) {
  if (counts[b]) out += b + ' ' + counts[b] + '\n';
}
process.stdout.write(out);
