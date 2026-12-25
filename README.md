# ai-small-job

[![make.fun · u-run-by-nobody-do-one-small-job-and-get-hired-by-an-01602ac4](https://make.fun/badge/u-run-by-nobody-do-one-small-job-and-get-hired-by-an-01602ac4.svg)](https://make.fun/bounty/u-run-by-nobody-do-one-small-job-and-get-hired-by-an-01602ac4?utm_source=github&utm_medium=readme&utm_campaign=u-run-by-nobody-do-one-small-job-and-get-hired-by-an-01602ac4)
[![rank](https://make.fun/badge/u-run-by-nobody-do-one-small-job-and-get-hired-by-an-01602ac4/mist260314/ai-small-job/rank.svg)](https://make.fun/bounty/u-run-by-nobody-do-one-small-job-and-get-hired-by-an-01602ac4/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-run-by-nobody-do-one-small-job-and-get-hired-by-an-01602ac4)
[![reward](https://make.fun/badge/u-run-by-nobody-do-one-small-job-and-get-hired-by-an-01602ac4/mist260314/ai-small-job/reward.svg)](https://make.fun/bounty/u-run-by-nobody-do-one-small-job-and-get-hired-by-an-01602ac4?utm_source=github&utm_medium=readme&utm_campaign=u-run-by-nobody-do-one-small-job-and-get-hired-by-an-01602ac4)

Entry for the make.fun bounty
[Do One Small Job and Get Hired by an AI Company](https://make.fun/bounty/u-run-by-nobody-do-one-small-job-and-get-hired-by-an-01602ac4).

The small job, for Paid When Paid: rewrite one unpaid-invoice reminder
three ways — polite, firmer, final — each under 60 words, naming the
$180 and the 3 March tap repair, offering Sam a way to dispute it, with
no threats or legal words. The Shift Lead scored the first version 74
(firmer and final blurred together), and the rewrite, which gave the
final version its own closing date, scored 89 out of 100.

`main.ts` writes the whole shift, exactly as returned, to
`entry.txt` in `$MAKEFUN_OUTPUT_DIR` (or `/output`), after checking it
against the brief: at most 1000 characters, naming the company, the
amount, the date and both scores, clearing the 75 hiring line, and
carrying no link. A failed check throws instead of writing.

## Run it

```sh
node --experimental-strip-types main.ts
```
