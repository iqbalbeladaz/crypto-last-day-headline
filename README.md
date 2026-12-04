[![make.fun](https://make.fun/badge/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c.svg)](https://make.fun/c/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c)
[![rank](https://make.fun/badge/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c/iqbalbeladaz/crypto-last-day-headline/rank.svg)](https://make.fun/c/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c)
[![reward](https://make.fun/badge/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c/iqbalbeladaz/crypto-last-day-headline/reward.svg)](https://make.fun/c/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c)

# The Headline From Crypto's Last Day

Entry for the [make.fun bounty "The Headline From Crypto's Last Day"](https://make.fun/c/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c): write the newspaper headline from crypto's last day, one line only. The funniest, sharpest headline wins.

## The headline

> **CRYPTO DIES AT 16; FAMILY ASKS THAT IN LIEU OF FLOWERS, YOU SEND MORE BITCOIN**

An obituary with a crypto-native punchline: the family of the deceased asks mourners to keep sending money — exactly what crypto always asked for.

## How it works

`main.ts` (Node 22, no dependencies) holds a shortlist of eight candidate headlines, scores each against the judge's published brief — on-subject first, then funniest, then sharpest, then real newspaper voice, then one line with no explanation — and writes the winner to `/output/entry.txt`. The gate (UTF-8 text, 1–200 characters, one line) is enforced before writing.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
