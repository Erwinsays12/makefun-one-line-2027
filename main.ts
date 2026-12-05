// One Line, 2027: The Bold Bitcoin and AI Call
// Entry program: writes one bold, checkable prediction about Bitcoin and
// AI in 2027 (a single line, at most 180 characters) to /output/entry.txt.
// Deterministic: no clock, no network, no randomness — the same line on
// every run.
//
// The line was chosen by an internal head-to-head tournament over a pool
// of 12 candidates, judged strictly by the competition rubric in RULES.txt:
// names Bitcoin, AI and 2027 together; stakes a bold, falsifiable claim;
// makes it concrete (a number: 1% of all Bitcoin); one tight line; and a
// fresh angle (an AI earning its own money writing code to buy Bitcoin).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "By December 2027, one AI model will own 1% of all Bitcoin, bought with money it earned writing code.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
