# Friday 4 December 2026 — The World in One Day

[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/durov001/news-image-20261204/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/durov001/news-image-20261204/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

One image summing up Friday 4 December 2026: **29 stories from 21 countries** —
13 pictured stories, 16 more briefs, the 6 biggest numbers of the day, a UTC
timeline, a world map with 13 pins at their true positions, and a date-check row
listing the near-miss stories that were deliberately left out. Scenes are drawn,
not photographs.

## What's on the poster

- **Lead stories:** Papua toll hits 62 as police count the dead · Bitcoin crashes
  below $50,000 to a two-year low · EU rushes €1.79bn of drones and defences to Kyiv
- **Friday in numbers:** 1,735 · 1,336 · €1.79bn · 1.5M · 11,111 · $50,000
- **Every story sourced** — sources and CONFIRMED / REPORTED / OFFICIAL badges on
  every card. Single-source figures are attributed in the text itself (the 1,735
  Gaza toll is an Al Jazeera tally; the $282bn Nvidia loss is a MarketFlux estimate;
  the sunken corvette is a Kyiv claim).
- **Date discipline:** every story happened or was first reported on 4 December 2026
  (any time zone). Stories from 1–3 December — Buffett's death and Venezuela's
  González return — are listed in the red "NOT 4 DECEMBER, LEFT OUT" row instead.

## How it was built

`entry.png` (1024×1024) is rendered deterministically with Python + PIL by
`work/render.py` (not in this repo — the repo ships the finished image only).
All 13 scenes are flat-vector drawings made for these stories; the map uses real
coastline polygons with pins projected from longitude/latitude. `main.ts` copies
`entry.png` to `/output/entry.png`.

## License

MIT — see [LICENSE](LICENSE).
