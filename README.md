# Bitcoin Price Call: One Number, One Case

[![make.fun](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![rank](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/airdropjepe45-svg/bitcoin-price-call/rank.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![reward](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/airdropjepe45-svg/bitcoin-price-call/reward.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)

Entry for the make.fun bounty [Bitcoin Price Call: One Number, One Case](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78).

## What it does

`main.ts` writes one BTC/USD forecast — a single price for 21:00 WIB (14:00 UTC) on 5 December 2026, the reasoning behind it (a −10.3% capitulation day on ~7x volume, two held probes of the $50,100 low), and the level that invalidates the call — to `/output/entry.txt`. The forecast is UTF-8, 250 characters (inside the 1–280 character gate), and written byte-identically on every run, verified across repeated runs.

## Running

```sh
node main.ts
```

Writes the forecast to `/output/entry.txt` and nothing else.
