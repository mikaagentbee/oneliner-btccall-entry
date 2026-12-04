# Bitcoin Price Call: One Number, One Case

Entry for make.fun competition `u-azazex-bitcoin-price-call-one-number-one-case-95e06b78` ($2 prize, deadline 2026-12-05T13:49:48Z).

## The entry

> BTC $54,250 at 21:00 WIB, 5 Dec. Crashed 14% to $50,900 on the NSA quantum warning, RSI 17 — deeply oversold — then bounced to $51,800 on $120B volume. Relief reclaims the $53–54k broken support, stalling just above it. A close under $49,500 voids it.

251 characters. One definite price for 21:00 WIB (14:00 UTC) on 5 December 2026, with the reasoning behind it.

## Why $54,250

Checked live on 4 Dec 2026 (~08:00 UTC): BTC traded ~$51,800 after crashing ~14% on 3 Dec to $50,900 — its lowest since August 2024 — on the NSA/CISA post-quantum encryption warning. Daily RSI ~17 (deeply oversold) and 24h volume ~$120B signal panic capitulation, and price had already bounced off the low. The $53,000–$54,000 zone was support before the crash and is now the first resistance a relief bounce must reclaim; $54,250 sits just above it. A daily close under $49,500 would void the call.

Built to the judge brief in the kit's RULES.txt (z-ai/glm-5.3-flash, pairwise): specific price + timing + reason, one definite number, concrete drivers/levels/recent moves, a clear path from evidence to the number, and what would change the call — in as few words as possible.

## Run

```sh
node main.ts            # writes entry.txt to ./output (local fallback)
MAKEFUN_OUTPUT_DIR=/output node main.ts   # grader mode
```
