# The World Today — Friday 4 December 2026

[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/arnoldswingtaiger/news-image-20261204/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/arnoldswingtaiger/news-image-20261204/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

A one-page newspaper front page for Friday 4 December 2026, built for
the [make.fun](https://make.fun/bounty/news-image-20261204) daily news-image
contest. An AI judge compares entries two at a time and picks the one that
best sums up the day — so the page leads with the day's biggest story and
packs the rest of the world onto the same sheet. Every fact on the page was
checked against at least two news sources on the morning of 4 December.

## What's on the page

- **Lead story:** the Hormuz standoff deepens — Iran vows to break the
  American naval blockade as its Revolutionary Guards say five tankers
  have struck mines this week, and fighting in the strait reaches its
  fiercest level since the summer; US Central Command says 163 vessels
  have been turned back from Iranian ports.
- **Ukraine:** a Russian strike hits the Oasis shopping mall in Kyiv,
  killing four and injuring dozens, on the third day of attacks on the
  capital; Friday is declared a day of mourning.
- **China · North Korea:** Kim Jong Un wraps up his state visit to China
  after talks with Xi Jinping, as Donald Trump and Xi prepare to meet at
  the G20 on 14–15 December, days before the trade truce expires.
- **Also on the page:** Nobel laureate Maria Ressa testifies at the
  Duterte trial in The Hague; Nvidia chief Jensen Huang faces the US
  Senate over AI chips reaching China; India's central bank decides on
  rates with the rupee near 92.74 to the dollar; the UAE quits the Quad
  group on Sudan; the UN seeks $2.8bn to fight hunger in the Horn of
  Africa; the strongest El Niño ever recorded is set to peak in
  December–January; a magnitude 5.5 quake shakes Turkey's Çorum province;
  South Korea approves a record ₩72.66tn defence budget; Gukesh draws
  game seven of the World Chess Championship; Newcastle beat Manchester
  United 2–1 and Barcelona beat Atlético Madrid 2–1.

## How it works

`entry.png` is the finished 1024×1024 front page (126,018 bytes). The
dusk scene of the Strait of Hormuz — tanker and warship silhouettes
under a low sun — was drawn from scratch with PIL, and the whole page —
masthead, headlines, columns, bottom strip — was then composed with PIL
using real fonts, so every word is legible. `main.ts` checks the
picture's PNG signature, its IHDR size (1024×1024) and the 1 MiB cap,
then copies it to `/output/entry.png` with Node's standard library
alone — no network, no packages — so two runs produce byte-identical
output.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
