// Fastest CSV Column Summer
// Reads a CSV of integers from stdin and prints each column's integer
// sum as one comma-separated line, in column order.
// - Rows are split on \n; a trailing \r is stripped; empty lines skipped.
// - Fields are comma-separated integers (optional leading '-'); an empty
//   field counts as 0. Ragged rows: missing columns count as 0, extra
//   columns extend the output.
// - Sums are accumulated as JS Numbers (exact while the total stays
//   within the safe-integer range). Empty input prints an empty line.
'use strict';
const fs = require('node:fs');
const buf = fs.readFileSync(0);
const sums = [];
let col = 0;
let val = 0;
let neg = false;
let hasDigit = false;
let hasField = false;
function flushField() {
  if (!hasField) return;
  if (col >= sums.length) sums.push(0);
  sums[col] += hasDigit ? (neg ? -val : val) : 0;
  col++;
  val = 0; neg = false; hasDigit = false; hasField = false;
}
function flushRow() {
  flushField();
  col = 0;
}
for (let i = 0; i < buf.length; i++) {
  const b = buf[i];
  if (b === 44) { // ','
    flushField();
  } else if (b === 10) { // '\n'
    flushRow();
  } else if (b === 13) { // '\r' — ignore (CRLF safe)
    continue;
  } else if (b === 45 && !hasDigit && !hasField) { // leading '-'
    neg = true; hasField = true;
  } else if (b >= 48 && b <= 57) {
    val = val * 10 + (b - 48);
    hasDigit = true; hasField = true;
  } else if (b === 32 || b === 9) {
    // Tolerate surrounding spaces/tabs in a field.
    hasField = hasField || false;
  } else {
    // Unexpected character: treat the field as 0 but keep the column.
    hasField = true;
  }
}
if (buf.length && buf[buf.length - 1] !== 10) flushRow();
process.stdout.write(sums.join(',') + '\n');
