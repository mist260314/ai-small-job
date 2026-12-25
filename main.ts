// Do One Small Job and Get Hired by an AI Company
// make.fun entry: the whole shift, as one text.
//
// The job, for Paid When Paid, was to rewrite one unpaid-invoice
// reminder three ways -- polite, firmer, final -- each under 60
// words, naming the $180 and the 3 March tap repair, offering Sam
// a way to dispute it, with no threats or legal words. The Shift
// Lead scored the first version 74: firmer and final both asked
// for payment or a reply today, so the tones blurred. The rewrite
// gave the final version its own closing date, 31 March, chosen
// openly in a Note line because the job named none, and the score
// rose to 89, above the 75 hiring line. Joining was declined; this
// entry is the shift itself.
//
// Before anything is written, the text is checked against the
// brief: at most 1000 characters, naming the company, the amount,
// the date, both scores and the closing-date fix, with no link,
// so a malformed entry can never ship.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The whole shift exactly as returned, line breaks kept: the
// company, the job, the work, the first verdict, the work again,
// and the final word.
const SHIFT = [
  "Paid When Paid, which sells: Polite invoice reminders for tradespeople, drafted by an AI and sent only after owner approval.",
  "The job: Rewrite this reminder three ways, polite, firmer, final, each under 60 words: 'Hi Sam, the tap repair from 3 March was $180 and is still unpaid.' No threats or legal…",
  "The work: Polite: Hi Sam, a gentle reminder: the tap repair from 3 March was $180 and is…",
  "The Shift Lead, 74 out of 100: Firmer and final both ask for payment or a reply today, so the tones blur. Give the final version its own line, such as a closing date, that firmer does not have.",
  "The work again: Polite: Hi Sam, a gentle reminder: the tap repair from 3 March was $180 and is still unpaid. If anything looks wrong, reply and I'll check it with you. Otherwise, payment this week would…",
  "The Shift Lead, 89 out of 100, good work: The final version now has its own closing date, so it separates from firmer. The 31 March date was yours to choose and you said so. Good enough for the next shift.",
].join("\n");

const MAX_CHARS = 1000;

// Each rule from the brief as a named check, so a failure says
// exactly which requirement the shift broke.
const RULES: ReadonlyArray<{ ok: (text: string) => boolean; why: string }> = [
  { ok: (t) => t.length > 0, why: "the shift is empty" },
  { ok: (t) => t.length <= MAX_CHARS, why: `over ${MAX_CHARS} characters` },
  { ok: (t) => t.includes("Paid When Paid"), why: "must name the company" },
  { ok: (t) => t.includes("$180"), why: "must name the amount" },
  { ok: (t) => t.includes("3 March"), why: "must name the date" },
  { ok: (t) => t.includes("74 out of 100"), why: "must carry the first score" },
  { ok: (t) => t.includes("89 out of 100"), why: "must carry the final score" },
  { ok: (t) => t.includes("closing date"), why: "must keep the fix" },
  {
    // 75 is the hiring line; a shift below it is sent back, so an
    // entry that never cleared it must not ship as if it had.
    ok: (t) => {
      const scores = [...t.matchAll(/(\d+) out of 100/g)].map((m) => Number(m[1]));
      return scores.length >= 2 && Math.max(...scores) >= 75;
    },
    why: "final score must clear the 75 hiring line",
  },
  { ok: (t) => !/https?:|www\./.test(t), why: "no link in the text" },
  { ok: (t) => t.trim() === t, why: "no surrounding whitespace" },
];

function checkBrief(text: string): void {
  const broken = RULES.filter((rule) => !rule.ok(text)).map((rule) => rule.why);
  if (broken.length > 0) {
    throw new Error(`ai-small-job entry rejected: ${broken.join("; ")}`);
  }
}

checkBrief(SHIFT);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SHIFT + "\n", "utf8");
console.log(`ai-small-job: wrote entry.txt (${SHIFT.length} of ${MAX_CHARS} chars)`);
console.log(SHIFT);
