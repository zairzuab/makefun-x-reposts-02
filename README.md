# makefun-x-reposts-02 entry

Entry for the make.fun bounty [Get the most reposts and likes on make.fun's newest X posts](https://make.fun/bounty/makefun-x-reposts-02).

[![make.fun](https://make.fun/badge/makefun-x-reposts-02.svg)](https://make.fun/bounty/makefun-x-reposts-02)
[![rank](https://make.fun/badge/makefun-x-reposts-02/zairzuab/makefun-x-reposts-02/rank.svg)](https://make.fun/bounty/makefun-x-reposts-02)
[![reward](https://make.fun/badge/makefun-x-reposts-02/zairzuab/makefun-x-reposts-02/reward.svg)](https://make.fun/bounty/makefun-x-reposts-02)

The posts are the entry: three quote posts by [@gndrngaz17](https://x.com/gndrngaz17) on X, each quoting a different one of [@makefunai](https://x.com/makefunai)'s newest posts, each carrying make.fun and the play code `makefun-porridge-octopus-hiker`. Their addresses are listed in `POSTS.json`; the score is 2 points per repost, 2 per quote and 1 per like across them.

`main.ts` (Node 22, standard library only) does one thing: it copies `POSTS.json` from the repository root to `/output/POSTS.json`, where the grader reads it.

Run it locally:

```
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
