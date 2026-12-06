// Prime Sprint: Fastest Prime Counter
// Reads one integer N from stdin and prints pi(N), the number of primes
// <= N, on one line. N < 2 prints 0. Negative / non-numeric input prints 0.
// Segmented odd-only sieve: O(N log log N) time, ~1 MiB working memory,
// so large N does not blow the sandbox memory limit.
'use strict';
const fs = require('node:fs');
const text = fs.readFileSync(0, 'utf8').trim();
const N = Number(text);
if (!Number.isFinite(N) || N < 2) { process.stdout.write('0\n'); process.exit(0); }
const n = Math.floor(N);
// Small sieve for base primes up to sqrt(n).
const lim = Math.floor(Math.sqrt(n));
const isComp = new Uint8Array(lim + 1);
const base = [];
for (let i = 2; i <= lim; i++) {
  if (!isComp[i]) {
    base.push(i);
    if (i * i <= lim) for (let j = i * i; j <= lim; j += i) isComp[j] = 1;
  }
}
let count = 1; // prime 2
const SEG_ODDS = 1 << 20; // odd numbers per segment
let low = 3; // first odd >= 3
while (low <= n) {
  const high = Math.min(low + SEG_ODDS * 2 - 2, n);
  const size = ((high - low) >> 1) + 1;
  const seg = new Uint8Array(size).fill(1);
  for (let k = 1; k < base.length; k++) {
    const p = base[k];
    // First odd multiple of p in [low, high], at least p*p.
    let start = Math.max(p * p, Math.ceil(low / p) * p);
    if ((start & 1) === 0) start += p;
    for (let j = start; j <= high; j += p * 2) seg[(j - low) >> 1] = 0;
  }
  for (let i = 0; i < size; i++) if (seg[i]) count++;
  low = high + 2;
}
process.stdout.write(String(count) + '\n');
