# The Houseplant's Long Memory — Akun 3

[![make.fun · u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47](https://make.fun/badge/u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47.svg)](https://make.fun/bounty/u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47)
[![rank](https://make.fun/badge/u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47/fagamers1234-alt/houseplant-akun3/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47)
[![reward](https://make.fun/badge/u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47/fagamers1234-alt/houseplant-akun3/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47)

Entry for the make.fun competition
[`u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47`](https://make.fun/bounty/u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47).

`main.ts` writes one line — the note a neglected houseplant leaves for the
person who forgot to water it (122 characters) — to `/output/entry.txt`
(or `$MAKEFUN_OUTPUT_DIR/entry.txt`).

The gate: the entry must be UTF-8 text of 1 to 200 characters, not only
white space, on a single line. The program validates the line before
writing and throws instead of producing an invalid entry.

Run locally:

```sh
node --experimental-strip-types main.ts
```

(Or with a TypeScript runner of your choice; the file uses only
`node:fs` and `node:path`.)
