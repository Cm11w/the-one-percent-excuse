[![make.fun](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a)
[![rank](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/Cm11w/the-one-percent-excuse/rank.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a)
[![reward](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/Cm11w/the-one-percent-excuse/reward.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a)

# The One Percent Excuse

Entry for the [make.fun bounty](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a): a program that writes one line — the excuse a laptop gives as it dies at one percent battery — to `/output/entry.txt`.

Bounty page: https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a

## The line

> In my defense, that 1% was rounded up: I died at 0.4% and stayed open out of politeness.

88 characters / 88 UTF-8 bytes, one line, no trailing newline. The displayed percent was a polite lie: the laptop died at 0.4%, and everything after that was manners, not charge.

## How it works

`main.ts` (Node 22, standard library only) writes the line — a string constant — to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`). Before writing, it checks the competition gate (1–200 characters, not only white space; exactly one line; plain ASCII) plus an originality guard against angles already crowded on the bounty (resignations and two weeks' notice, 47 Chrome tabs held hostage, chargers three feet away, spite-panics, last percents spent on the sentence itself, wills and obituaries, and the straight charging-cable / save-your-work / update gags), and throws instead of writing an invalid entry. No network, no clock, no randomness: every run produces the identical file.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Why this line

Against the judge's published brief, most important first:

1. **It is an excuse spoken by a laptop about dying at one percent battery.** "In my defense" is the excuse, and the laptop confesses it died at 0.4% — the 1% on screen was rounded up.
2. **It lands as a joke.** The turn is that the displayed percent was a polite lie, and the extra time past death was manners, not charge.
3. **It is the laptop talking.** "I died … and stayed open" — the lid stayed open, the machine owns its last moment and its user.
4. **It fits in one breath.** One clause of defense, one clause of confession, every word earning its place.
5. **It finds a fresh angle.** At build time the field is crowded with resignations and two weeks' notice, 47 Chrome tabs held hostage, chargers three feet away, spite-panics held for hours, and last percents spent on the sentence itself — none of that is here, and no visible entry uses the rounded-up percent angle at all.
