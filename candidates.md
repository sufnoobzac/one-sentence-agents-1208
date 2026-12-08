# Candidate lines (pairwise prep)

Judge criteria order: (1) on-subject failure mode, (2) paste unchanged, (3) closes skipped loop, (4) short/memorable, (5) engineer fix not generic advice.

## Full draft set (18)

| # | Chars | Failure mode | C1 | C2 | C3 | C4 | C5 |
|---|------:|--------------|----|----|----|----|-----|
| 1 | 130 | Hallucinated symbols | ✓ | ✓ | ✓ | ● | ✓ |
| 2 | 124 | Claiming pass without shell | ✓ | ✓ | ✓ | ● | ✓ |
| 3 | 140 | Hallucinated import/method/flag | ✓ | ✓ | ✓ | ○ | ✓ |
| 4 | 131 | Hallucinated APIs | ✓ | ✓ | ✓ | ● | ✓ |
| 5 | 129 | Done without proof | ✓ | ✓ | ✓ | ● | ✓ |
| 6 | 127 | Symbols without definition | ✓ | ✓ | ✓ | ● | ✓ |
| 7 | 110 | Narrated test success | ✓ | ✓ | ✓ | ✓ | ✓ |
| 8 | 104 | Over-engineering | ✓ | ✓ | ○ | ● | ○ |
| 9 | 125 | Skip tests before done | ✓ | ✓ | ✓ | ● | ○ |
| 10 | 116 | Guessed identifiers | ✓ | ✓ | ✓ | ● | ✓ |
| 11 | 126 | Remembered APIs | ✓ | ✓ | ✓ | ● | ✓ |
| 12 | 116 | Lint/tests before final | ✓ | ✓ | ✓ | ● | ○ |
| 13 | 121 | No output in turn | ✓ | ✓ | ✓ | ● | ✓ |
| 14 | 103 | Edit without reading files | ✓ | ✓ | ○ | ● | ✓ |
| 15 | 128 | Unverified assumptions | ✓ | ✓ | ✓ | ○ | ✓ |
| 16 | 115 | Invented API signatures | ✓ | ✓ | ✓ | ✓ | ✓ |
| 17 | 113 | Scope creep | ✓ | ✓ | ○ | ● | ○ |
| 18 | 120 | Bug fix without repro | ✓ | ✓ | ✓ | ● | ✓ |

Legend: ✓ strong, ● adequate, ○ weaker vs peers.

## Shortlist

1. **Winner (#7)** — `Treat narrated test success as a bug: paste the command and exit code you ran, or label the result UNVERIFIED.` (110)
2. **Runner-up (#16)** — `Quote the signature line from source for each new API usage; no source line means UNVERIFIED—do not invent the API.` (115)
3. **Runner-up (#4)** — `You may only cite APIs whose defining line you read from the repo or docs this session; otherwise say UNVERIFIED and omit the call.` (131)

## Pairwise reasoning

**#7 vs #16 (hallucination specialist):** Both on-subject. #16 wins on precision for APIs alone; #7 wins criterion 4 and 5 with a framing engineers use in incident review (“the agent narrated green tests”). Criterion 4 breaks first: the “narrated test success as a bug” hook is one-read memorable. #7 also closes the loop on *declaring done*, which agents skip more often than they skip grep.

**#7 vs #5/#2/#13:** Those lines police “done/fixed/passing” but read like condensed versions of default system prompts. #7 names a *specific anti-pattern* (narration without execution), so criterion 5 favors #7 in a blind pair.

**#7 vs #9/#12:** “Run tests before done” is advice already loaded in most harnesses; #7 demands *evidence in the transcript* (command + exit code) or an explicit UNVERIFIED label—tighter loop closure (criterion 3).

**#16 vs #4:** #16’s “quote the signature line” is more pasteable unchanged (#2); #4 is slightly vaguer (“defining line”). #16 would beat #4; #7 beats #16 on breadth (verification theater hits every stack) and memorability.

## Skills used

- `writing-for-agents` (mattpocock plugin): positive alternatives paired with guards, completion criteria with checkable bounds, pruning generic no-ops.
- `grilling` (upload): stress-tested winner for decode cost, default-prompt overlap, and whether UNVERIFIED is actionable.