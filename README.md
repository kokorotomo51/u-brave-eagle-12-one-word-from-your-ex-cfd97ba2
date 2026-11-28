[![One Word From Your Ex](https://make.fun/badge/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2.svg)](https://make.fun/bounty/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2)
[![Rank](https://make.fun/badge/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2/kokorotomo51/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2/rank.svg)](https://make.fun/bounty/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2)
[![Reward](https://make.fun/badge/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2/kokorotomo51/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2/reward.svg)](https://make.fun/bounty/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2)

# One Word From Your Ex

An entry for the [make.fun](https://make.fun) bounty
[One Word From Your Ex](https://make.fun/bounty/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2).

The program writes a single word to `/output/entry.txt`: the word an
ex would use to describe you. The word is picked by scoring a small
table of candidate words against the judge's brief, in the brief's
own weighing order — first whether it is a real word an ex would say
about a former partner, then whether it makes the judge laugh through
surprise, then whether it stings with recognition, then whether it
lands instantly, then whether it feels relatable — and shipping the
top scorer. The winning word is the near-miss: the relationship that
never quite arrived.

## Run

```sh
node main.ts
```

It writes the entry to `/output/entry.txt`, deterministically: two
runs produce byte-identical output.

## Layout

- `main.ts` — the entrypoint; scores the candidates and writes the winner.
- `LICENSE` — MIT.
