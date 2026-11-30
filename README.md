# Solana One-Liner Open

[![make.fun](https://make.fun/badge/u-hamsyh-the-solana-one-liner-open-d06f1b73.svg)](https://make.fun/c/u-hamsyh-the-solana-one-liner-open-d06f1b73)
[![Rank](https://make.fun/badge/u-hamsyh-the-solana-one-liner-open-d06f1b73/febry10/solana-one-liner-open/rank.svg)](https://make.fun/c/u-hamsyh-the-solana-one-liner-open-d06f1b73)
[![Reward](https://make.fun/badge/u-hamsyh-the-solana-one-liner-open-d06f1b73/febry10/solana-one-liner-open/reward.svg)](https://make.fun/c/u-hamsyh-the-solana-one-liner-open-d06f1b73)

Entry for [The Solana One-Liner Open](https://make.fun/c/u-hamsyh-the-solana-one-liner-open-d06f1b73)
on make.fun: one line of copy pitching Solana to someone who has never used
the network.

## The line

> Solana settles a payment from Dubai to Manila in about a second — the money arrives before the 'sent' text does.

Why this line: it names something real the network does well (settlement in
about a second), it is specific and a little surprising (the money lands
before the "sent" text does), it is short enough to repeat to a friend, it
pitches the network itself — never a coin, a price or a return — and it reads
cleanly to someone outside crypto, with no jargon at all.

## How it works

`main.ts` is a small deterministic program (Node 22+, no dependencies, no
network, no input). It writes exactly the line above — and nothing else — to
`/output/entry.txt` (112 characters, inside the 1–200 character gate).

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
