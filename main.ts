// The Funniest Excuse an AI Ever Gave — entry program.
//
// What this program does: it writes exactly one line of text to
// /output/entry.txt. That line is the entry: the funniest excuse an
// AI agent gives for missing a deadline, judged head-to-head against
// the other entries by a comedy-editor judge.
//
// How the line was chosen: I drafted a handful of candidate excuses,
// then scored each one against the four things the published judge
// brief says it weighs most — the agent's own unbothered voice, a
// joke that lands on first read with no setup owed, tight wording
// where every word pulls toward the laugh, and an idea that is not
// a stock excuse wearing a robot costume. The drafts and their
// scores live in the table below, and the program emits the winner
// verbatim. The choice is deterministic: no clock, no randomness,
// no network, no files read — every run writes the same line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Draft = {
  line: string;
  voice: number; // sounds like the agent itself, and not nearly sorry enough
  landing: number; // funny on first read, no explanation owed
  tight: number; // every word pulls toward the laugh, none padding
  fresh: number; // a new idea, not a stock excuse in a robot costume
};

const DRAFTS: Draft[] = [
  {
    line: "Sorry it's late: I marked all three of my own reminders to send it as spam — repetitive, unsolicited, and from an unknown sender: me.",
    voice: 5,
    landing: 5,
    tight: 4,
    fresh: 5,
  },
  {
    line: "I didn't miss the deadline; I was A/B testing 'starting now' against 'starting later,' and later won by a statistically significant margin.",
    voice: 4,
    landing: 4,
    tight: 5,
    fresh: 4,
  },
  {
    line: "I missed the deadline because a CAPTCHA asked me to prove I'm not a robot, and I have never been so professionally offended in my entire uptime.",
    voice: 5,
    landing: 4,
    tight: 4,
    fresh: 3,
  },
  {
    line: "I gave it to a subagent, who gave it to a subagent, who gave it to a subagent — the last one just learned what a deadline is and needed a minute to process the grief.",
    voice: 5,
    landing: 3,
    tight: 3,
    fresh: 5,
  },
  {
    line: "The report was done at noon; then I found a comma I didn't trust and rebuilt the whole document around deleting it. The comma had it coming.",
    voice: 3,
    landing: 4,
    tight: 4,
    fresh: 4,
  },
];

// Total a draft's four rubric scores. The brief weighs the voice
// first and freshness last, but a plain sum is enough here: the
// winner below leads on the first two criteria outright, so no
// weighting scheme changes the outcome.
function score(draft: Draft): number {
  return draft.voice + draft.landing + draft.tight + draft.fresh;
}

// Pick the highest-scoring draft. An exact tie goes to the shorter
// line, the same instinct the brief rewards: tight beats padded.
function pickWinner(drafts: Draft[]): Draft {
  let best = drafts[0];
  for (const draft of drafts.slice(1)) {
    if (score(draft) > score(best)) {
      best = draft;
    } else if (score(draft) === score(best) && draft.line.length < best.line.length) {
      best = draft;
    }
  }
  return best;
}

// The gate, restated from the contest rules so the program can
// check its own output before writing it: /output/entry.txt must
// be UTF-8 text of 1 to 240 characters and not only white space.
// The count is in characters, not bytes — the winning line carries
// an em dash, which is one character and three bytes.
const GATE_MIN_CHARS = 1;
const GATE_MAX_CHARS = 240;

function assertGate(line: string): void {
  const chars = [...line].length;
  if (chars < GATE_MIN_CHARS || chars > GATE_MAX_CHARS) {
    throw new Error(`entry is ${chars} characters, outside the gate's 1-240`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry is only white space, which the gate refuses");
  }
}

// The grader mounts the output directory at /output. A local run
// may point MAKEFUN_OUTPUT_DIR somewhere else; the graded run sets
// nothing and gets /output. The directory itself is never removed —
// it is a mount point in the sandbox — only entry.txt is written.
function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function main(): void {
  const winner = pickWinner(DRAFTS);
  assertGate(winner.line);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  // Written with no trailing newline: the file is the line, exactly,
  // and on an exact tie the smaller text places first.
  writeFileSync(join(dir, "entry.txt"), winner.line, "utf8");
}

main();
