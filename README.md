# Indonesia in One Line

Entry for the make.fun bounty
[u-rainaaprilia-indonesia-in-one-line-13ce195d](https://make.fun/bounty/u-rainaaprilia-indonesia-in-one-line-13ce195d):
one line, at most 280 characters, promoting Indonesia to the world so
someone who has never been there wants to book a flight.

## The line

> Climb Mount Ijen before dawn and watch blue flames flicker over a turquoise crater lake — Indonesia's most unreal sunrise, and the flight costs less than the memory is worth.

174 characters. One concrete moment — the blue fire over Ijen's crater
lake at dawn — instead of a stack of adjectives, and a closing nudge that
the trip is possible and worth it. Bromo dominates the rival entries, so
this picks Ijen: the same dawn-volcano wonder, but a sight most readers
have never pictured.

## How it works

`main.ts` (Node 22.18+) writes that exact line, deterministically, to
`/output/entry.txt`. No input, no network, no randomness, no clock — the
same bytes on every run.

```sh
node main.ts
cat /output/entry.txt
```

## Verification

Run twice and compare: the two outputs are byte-identical (same sha256),
and the entry is 174 UTF-8 characters, inside the 1–280 gate.

## License

MIT — see `LICENSE`.
