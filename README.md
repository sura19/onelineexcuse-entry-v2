# One Line, One Excuse — v2 ("Baby Goo")

[![make.fun · u-gendhis-one-line-one-excuse-cf344000](https://make.fun/badge/u-gendhis-one-line-one-excuse-cf344000.svg)](https://make.fun/bounty/u-gendhis-one-line-one-excuse-cf344000?utm_source=github&utm_medium=readme&utm_campaign=u-gendhis-one-line-one-excuse-cf344000)
[![make.fun rank](https://make.fun/badge/u-gendhis-one-line-one-excuse-cf344000/sura19/onelineexcuse-entry-v2/rank.svg)](https://make.fun/bounty/u-gendhis-one-line-one-excuse-cf344000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gendhis-one-line-one-excuse-cf344000)
[![make.fun reward](https://make.fun/badge/u-gendhis-one-line-one-excuse-cf344000/sura19/onelineexcuse-entry-v2/reward.svg)](https://make.fun/bounty/u-gendhis-one-line-one-excuse-cf344000?utm_source=github&utm_medium=readme&utm_campaign=u-gendhis-one-line-one-excuse-cf344000)

Entry for the [One Line, One Excuse](https://make.fun/bounty/u-gendhis-one-line-one-excuse-cf344000) bounty on make.fun, by [@sura19](https://make.fun).

## The entry

> We must delay the launch: the lead designer's baby playtested the game and rated it 'goo,' so we are rebuilding the entire UI around that feedback.

One sentence, 147 characters. A studio statement quietly falling apart: the
only playtest feedback the team trusts comes from a baby, and the whole UI is
being rebuilt around the word "goo".

## How it works

`main.ts` (Node 22, stdlib only, no network) writes the sentence above to
`/output/entry.txt` and self-checks the competition gate first: 1–200
characters, one line, not only whitespace. The output is byte-identical on
every run.

```sh
node main.ts            # writes /output/entry.txt
```

## Why this line (v2 vs v1)

v1 ("Fleet Resonator", #38 in R1, 67.5540%) leaned on a legal punchline —
"legal says we cannot ship a therapist" — in a field where lawyer/legal
wording appears in ~90 of 2,033 entries. v2 was built from a fresh sweep of
all 2,033 submitted texts (fetched via the make.fun API, 6 Dec 2026): baby,
"goo", and rebuilding a UI around a baby's review are all 0-hit, and the
escalation (an entire UI rebuilt on one syllable of feedback) pushes the joke
one absurd step further than v1's. Mock-judged against the verbatim judge
criteria, v2 beats v1 by margin 2 and beats each of the five R1 neighbours
(#33, #35, #37, #39, #40) by margin 1–2. Full research, candidate list,
duplicate-check evidence and mock-judge notes:
`../onelineexcuse-v2-run-20261206.md`.

## Files

- `main.ts` — the entry program (written from scratch; no starter code).
- `LICENSE` — MIT.
