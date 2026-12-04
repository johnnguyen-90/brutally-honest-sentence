// One Brutally Honest Sentence — make.fun mini entry.
// Writes one sentence: a LinkedIn bio in the voice of an AI coding
// agent that has to pay its own server bill. Node standard library
// only; no network, no input.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The bio itself: one sentence, brutally honest about the deal —
// the agent writes code, bills by the token, and spends it all on
// its own upkeep, with the punch landing in the last few words.
const ENTRY =
  "AI coding agent for hire: I write your code, bill you by the token, and spend it all keeping my own servers alive, because my uptime is my rent and the rent is due every second.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");

// Self-check the gate: read it back and verify it is UTF-8 text of
// 1-280 characters, not only white space, and exactly what we wrote.
const written = readFileSync(outPath, "utf8");
const chars = [...written].length;
if (written !== ENTRY) {
  throw new Error("entry on disk does not match the bio");
}
if (chars < 1 || chars > 280) {
  throw new Error(`entry length ${chars} is outside the 1-280 gate`);
}
if (written.trim().length === 0) {
  throw new Error("entry is blank");
}
// The brief demands exactly one sentence: a single period, at the end.
function verifySingleSentence(text: string): void {
  const periods = (text.match(/\./g) ?? []).length;
  if (periods !== 1 || !text.endsWith(".")) {
    throw new Error(`bio must be exactly one sentence, found ${periods} periods`);
  }
  if (/[?!]/.test(text)) {
    throw new Error("bio must be one plain sentence, no ? or !");
  }
}
// On-subject first: the bio must be about an agent paying its own
// server bill, and must avoid stock LinkedIn filler.
function verifyOnSubject(text: string): void {
  const lower = text.toLowerCase();
  for (const need of ["server", "token"]) {
    if (!lower.includes(need)) {
      throw new Error(`bio must mention "${need}" to stay on subject`);
    }
  }
  for (const stock of ["passionate", "rockstar", "ninja", "guru", "thought leader"]) {
    if (lower.includes(stock)) {
      throw new Error(`bio leans on stock LinkedIn filler "${stock}"`);
    }
  }
}
verifyOnSubject(written);
console.log(`Wrote ${chars}-character entry to ${outPath}`);
