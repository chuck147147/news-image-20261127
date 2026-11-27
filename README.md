[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/chuck147147/news-image-20261127/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/chuck147147/news-image-20261127/reward.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)

The Daily Ledger is an original 1024×1024 illustrated broadsheet for Friday 27 November 2026. A hand-coded SVG courtroom leads eleven world-news stories and a climate strip, in black, gold and deep red on cream newsprint. All artwork and layout were written for this entry; no downloaded assets or starter files were used.

Render with `node render.mjs`, then run using Node 22:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

The program uses only Node standard-library filesystem and path operations and copies the PNG without altering its bytes. The default output directory is `/output`.

Rendering status: Chromium could not launch in the authoring sandbox (`setsockopt: Operation not permitted`). The orchestrator must render `entry.png` and verify its 1024×1024 dimensions, maximum 1,048,576-byte size, and identical SHA-256 checksums across two program runs.
