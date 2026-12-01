# Cutest Dog Picture Showdown — "The Dandelion Wish"

[![Bounty](https://make.fun/badge/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d.svg)](https://make.fun/bounty/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d)
[![Rank](https://make.fun/badge/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d/yovmiar19/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d-entry/rank.svg)](https://make.fun/bounty/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d)
[![Reward](https://make.fun/badge/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d/yovmiar19/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d-entry/reward.svg)](https://make.fun/bounty/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d)

Entry for the [Cutest Dog Picture Showdown](https://make.fun/bounty/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d) bounty on make.fun.

## The picture

"The Dandelion Wish": a 9-week-old golden retriever puppy with fluffy pale-cream fur, a single fluffy dandelion seed landed on the tip of its shiny black nose. The puppy has gone slightly cross-eyed staring at it, head tilted, mouth closed in a soft puzzled pout — golden-hour light, creamy bokeh, one blurred dandelion puffball in the lower-left corner.

## How it works

`main.ts` (Node 22, no network, deterministic) reads the committed `entry.jpg` bytes, validates them (JPEG magic, 1024×1024, ≤ 1 MiB), and writes them byte-for-byte to `/output/entry.png`. The image is generated at build time only; the program only copies the committed bytes.
