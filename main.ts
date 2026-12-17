// The Alarm Union — one line, said straight-faced to a manager.
//
// The setup is the most responsible-sounding defence a late employee
// can offer ("I set five alarms"), and the punchline quietly promotes
// those alarms into organised labour that has bargained its way to a
// later start. Nobody can argue with a negotiation they were not
// invited to.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARACTERS = 140;

// Five is the load-bearing number: one alarm failing is carelessness,
// five alarms organising is a workplace dispute. The em dash gives the
// speaker the small pause a manager hears right before the bad news.
const excuse =
  "Sorry I'm late — I set five alarms, but overnight they formed a union and negotiated a later start.";

function assertGateReady(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be a single line");
  }
  const characters = [...line].length;
  if (characters > MAX_CHARACTERS) {
    throw new Error(`entry is ${characters} characters, over the ${MAX_CHARACTERS} limit`);
  }
}

assertGateReady(excuse);
mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, excuse, "utf8");
console.log(`wrote ${[...excuse].length} characters to ${OUTPUT_PATH}`);
