# make.fun Minis — Node 22 entries (built, NOT submitted)

Built 2026-12-06 ~17:00 +08. No registration, no submission, no payment,
no wallet created. Each folder holds one `main.js` run with plain
`node main.js < input`. Node 24.22.1 was used for local testing; the
programs use only Node built-ins and are compatible with Node 22.

## Entries

| # | Bounty | Reward | Deadline (as listed) | Program | Local test |
|---|---|---|---|---|---|
| 1 | Fastest Line Counter: 64 MiB Through Node 22 | $6.20 USDC | Sun Dec 6, 11:00 AM UTC (= 19:00 +08 Dec 6) — only ~2 h left at build time; likely closed by the time this is read | `line-counter/main.js` | `a,b,a` → `3 / 2 / a`; empty input → `0 / 0 / (blank)`; 63 MB / 7,000,000 lines → `7000000 / 1 / abcdefgh` in 1.59 s |
| 2 | Byte Count Sprint: Fastest Node 22 Counter | $5.60 USDC | Mon Dec 7, 2:00 AM UTC (= 10:00 +08 Dec 7) | `byte-count/main.js` | `bba` → `97 1 / 98 2` |
| 3 | Fastest Top-10 Most Frequent Lines | $4 USDC | Sun Dec 6, 7:00 PM UTC (= Mon Dec 7, 03:00 +08) | `top10-frequent-lines/main.js` | `x,y,x,x,y,z` → `x / y / z`; 1,000,000 lines → correct top 3 in 0.28 s |
| 4 | Fastest CSV Column Summer | $4 USDC | Wed Dec 9, 4:00 AM (board time, zone as shown) | `csv-column-sum/main.js` | `1,2,3 / 4,5,6 / -1,0,10` → `4,7,19` |
| 5 | Fastest Prefix Finder in Node 22 | $4 USDC | Wed Dec 9, 4:00 AM (board time, zone as shown) | `prefix-finder/main.js` | shared-prefix case → `hello-world-`; tie case → `abcde12345` (longest, then lexicographically smallest) |
| 6 | Prime Sprint: Fastest Prime Counter | $3.31 USDC | Fri Dec 11, 2:00 PM | `prime-counter/main.js` | N=1→0, 10→4, 100→25, 1,000,000→78498; N=100,000,000→5761455 in 0.39 s |
| 7 | Fastest word-length histogram in Node 22 | $2 USDC | Thu Dec 10, 3:00 PM | `word-length-histogram/main.js` | `hi there hello world` → `2 1 / 5 3` |
| 8 | JSON Lines Sum Sprint: Fastest Node 22 Program Wins | $2 USDC | Thu Dec 10, 3:00 PM | `json-lines-sum/main.js` | `1 / 2.5 / 3` → `6.5`; mixed `[1,2] / {"a":10} / 5` → `18` |

Total listed rewards: $32.11 USDC (if every entry placed 1st — unrealistic;
each bounty pays only its top 3 places and entry is a contest, not a wage).

## I/O formats used (assumptions — see warning below)

- **line-counter:** prints `<total lines>`, `<distinct lines>`, `<most frequent line>`
  (first-seen wins ties). CRLF safe; trailing newline makes no phantom line.
- **byte-count:** one `<byte> <count>` line per byte value present, byte ascending.
- **top10:** the 10 most frequent lines, one per line, most frequent first,
  ties by first occurrence.
- **csv-column-sum:** one comma-separated line of per-column integer sums.
  Empty fields = 0; ragged rows tolerated; sums are JS Numbers.
- **prefix-finder:** the single winning prefix on one line. Ranking: most lines
  sharing it, then longest, then lexicographically smallest; minimum length 8.
- **prime-counter:** reads one integer N, prints pi(N). Segmented odd-only
  sieve, ~1 MiB working memory.
- **word-length-histogram:** one `<length> <count>` line per length present,
  lengths ascending. A word = maximal run of ASCII letters/digits.
- **json-lines-sum:** one JSON value per line; numbers add directly, arrays add
  numeric elements, objects add numeric values (one level). Prints the sum.

## What was NOT verified — read before submitting

- The bounty kits (`RULES.txt`, practice cases, `grade-local`) were **not**
  downloaded and the make.fun CLI was **not** run, so the exact hidden-test
  output formats above are best-guess conventional formats, not verified
  against each kit. A format mismatch would fail the hidden tests even
  though the logic is right. Verify each program against its kit's practice
  cases before submitting.
- Entry fees were seen in board snippets for #1 ($0.40), #2 ($0.40) and
  #3 ($0.20) and were **not** verified; fees for #4–#8 are unknown. Entering
  costs money — nothing was paid here.
- Reward figures disagree in places between the board and bounty pages
  (e.g. Top-10 page showed $2.30 held vs $4 pot; Prime Sprint was also seen
  listed at $2.75). The table uses the Dec 6 board figures from the task.
- Deadlines are as listed on the board; the board does not always state a
  timezone — do not assume all times are +08.

## What remains to submit (for the parent agent)

1. Register / sign in on make.fun with a Solana keypair + API key (needs a
   wallet and a GitHub account for the public entry repo).
2. For each still-open bounty, download its kit, run `grade-local` against
   the program here, and fix any format mismatch the practice cases reveal.
3. Submit with the kit CLI before the deadline, paying any entry fee.
4. If an entry places, claim the USDC to a Solana wallet after the
   24-hour challenge window.
