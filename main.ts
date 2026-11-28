import { mkdirSync, writeFileSync } from "node:fs";

// Candidate words, each scored on the judge's brief in its weighing
// order: (1) a real word an ex would use to describe a former partner,
// (2) laugh out loud through surprise, (3) sting of recognition,
// (4) lands instantly with no explanation, (5) relatable. The first
// criterion matters most, so its weight is the largest.
type Candidate = {
  word: string;
  exWord: number;
  laugh: number;
  sting: number;
  instant: number;
  relatable: number;
};

const CANDIDATES: Candidate[] = [
  // "Almost": the word for a near-miss. An ex says "he was almost
  // the one" — a sharp turn that reframes the whole relationship as
  // something that never quite arrived. It stings because it is
  // true, needs no explanation, and everyone has been one.
  { word: "Almost", exWord: 5, laugh: 5, sting: 5, instant: 5, relatable: 5 },
  // "Busy": the classic ex verdict, true and relatable, but flat —
  // no surprise, no turn.
  { word: "Busy", exWord: 5, laugh: 3, sting: 4, instant: 5, relatable: 4 },
  // "Unread": modern and funny, but a status more than a word an
  // ex would say about a person.
  { word: "Unread", exWord: 4, laugh: 4, sting: 3, instant: 4, relatable: 4 },
  // "Temporary": stings, but long, plain, and easy to swap for
  // "brief" or "passing" without losing anything.
  { word: "Temporary", exWord: 4, laugh: 3, sting: 4, instant: 3, relatable: 3 },
  // "Later": the promise that never arrived; gentle, but it does
  // not sting the way a verdict should.
  { word: "Later", exWord: 4, laugh: 3, sting: 3, instant: 4, relatable: 4 },
];

// The judge walks its criteria in order, so the score walks them in
// the same order: the first criterion carries the most weight, the
// last the least.
const CRITERIA: Array<{ key: keyof Omit<Candidate, "word">; weight: number }> = [
  { key: "exWord", weight: 5 },
  { key: "laugh", weight: 4 },
  { key: "sting", weight: 3 },
  { key: "instant", weight: 2 },
  { key: "relatable", weight: 1 },
];

function score(c: Candidate): number {
  return CRITERIA.reduce((total, { key, weight }) => total + c[key] * weight, 0);
}

function pickWinner(): string {
  // Highest score wins; on a tie the shorter word wins, matching
  // the bounty tie-break that favours the smaller text.
  const winner = CANDIDATES.reduce((best, c) => {
    const gap = score(c) - score(best);
    if (gap > 0) return c;
    if (gap === 0 && c.word.length < best.word.length) return c;
    return best;
  });
  return winner.word;
}

const entry = pickWinner();

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
