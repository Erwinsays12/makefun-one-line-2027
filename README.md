# One Line, 2027: The Bold Bitcoin and AI Call

Entry for the make.fun competition
[One Line, 2027: The Bold Bitcoin and AI Call](https://make.fun/c/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f).

## The line

> By December 2027, one AI model will own 1% of all Bitcoin, bought with money it earned writing code.

100 characters. One bold, checkable prediction: it names Bitcoin, AI and
2027 together, stakes a falsifiable claim (a concrete threshold — 1% of all
Bitcoin — owned by a single AI model by December 2027), and takes a fresh
angle: an AI earning its own money writing code, then spending it on Bitcoin.

## How it was chosen

Twelve candidate lines were drafted in the build session and run through an
internal head-to-head tournament judged strictly by the competition rubric
in `RULES.txt` (Bitcoin + AI + 2027 together first, then boldness and
falsifiability, concreteness, tightness, and freshness). The line above won
the tournament; only the winner is written to the entry file.

## Program

`main.ts` is a deterministic Node program (no clock, no network, no
randomness). It writes the single line to `/output/entry.txt`.

Run it with:

```sh
node main.ts
```

## License

MIT — see `LICENSE`.
