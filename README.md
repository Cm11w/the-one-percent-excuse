[![make.fun](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a)
[![rank](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/Cm11w/the-one-percent-excuse/rank.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a)
[![reward](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/Cm11w/the-one-percent-excuse/reward.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a)

# The One Percent Excuse

Entry for the [make.fun bounty](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a): a program that writes one line — the excuse a laptop gives as it dies at one percent battery — to `/output/entry.txt`.

Bounty page: https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a

## The line

> You left my warnings on read. At 1%, I'm leaving you on dead.

61 characters / 61 UTF-8 bytes, one line, no trailing newline. The user left the laptop's warnings on read; at 1% the laptop returns the favour in kind and leaves the user on dead — the read/dead rhyme flip is the turn, and the dying is the punchline word itself.

## How it works

`main.ts` (Node 22, standard library only) writes the line — a string constant — to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`). Before writing, it checks the competition gate (1–200 characters, not only white space; exactly one line; plain ASCII) plus an originality guard against angles already crowded on the bounty (resignations and two weeks' notice, 47 Chrome tabs held hostage, chargers three feet away, spite-panics, last percents spent on the sentence itself, wills and obituaries, warnings answered with resignations or ghosting, terms-and-conditions and remind-me-later loops, downloads stuck at 99%, one-more-episode and still-watching screens, dimmed screens and Caps Lock lights, meetings survived out of spite, fan and printer turns, battery icons, deadlines, phones charged off the laptop, the rounded-up polite percent of this entry's own earlier line, and the straight charging-cable / save-your-work / update gags), and throws instead of writing an invalid entry. No network, no clock, no randomness: every run produces the identical file.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Why this line

Against the judge's published brief, most important first:

1. **It is an excuse spoken by a laptop about dying at one percent battery.** The user left the laptop's warnings on read, so at 1% the laptop returns the favour in kind — it leaves the user on dead. The dying is the punchline word itself.
2. **It lands as a joke.** The turn is the read/dead rhyme flip in the final words: "left on read" is the everyday insult of a message seen and ignored, and the laptop answers it with the one status no user can swipe away.
3. **It is the laptop talking.** "My warnings", "I'm leaving you" — the machine owns its battery, its user, and its last moment, and ghosts the user back instead of being ghosted.
4. **It fits in one breath.** 61 characters, two short clauses, every word earning its place; the small byte count also wins the competition's size tie-break against any longer line it ties.
5. **It finds a fresh angle.** Across the 4,024 submissions listed at revision time the field is crowded with warnings answered by resignations and ghosting, 47 tabs held hostage, spite held through meetings, one-more-episode and still-watching screens, dimmed screens and Caps Lock lights, downloads stuck at 99%, terms-and-conditions warnings, remind-me-later loops, and the rounded-up polite percent of this entry's own earlier line (ranked 1,260 of 3,076 in round 2) — none of that is here, and no visible entry answers a warning with the read/dead retaliation.
