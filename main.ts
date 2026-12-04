// Bitcoin Price Call: One Number, One Case
// u-azazex-bitcoin-price-call-one-number-one-case-95e06b78
//
// Writes a single 280-character forecast to entry.txt: one definite
// BTC/USD price for 21:00 WIB (14:00 UTC) on 5 December 2026 plus the
// reasoning behind it, built to the judge brief in RULES.txt:
//   1) specific price + timing + reason
//   2) one definite number, no range, no hedge
//   3) concrete drivers, levels, recent moves
//   4) clear path from evidence to the number
//   5) what would change the call, no wasted words
//
// Market evidence (checked 4 Dec 2026, ~08:00 UTC):
//   - BTC ~$51,800 after crashing ~14% on 3 Dec to $50,900, its lowest
//     since August 2024, on the NSA/CISA post-quantum encryption warning.
//   - Daily RSI ~17 (deeply oversold); 24h volume ~$120B (panic capitulation).
//   - $53,000-$54,000 was support before the crash and is now the first
//     resistance a relief bounce must reclaim; $49,500 is the key level
//     below (a daily close under it opens $44,000).
// Call: oversold relief bounce reclaims the broken $53-54k zone and
// stalls just above it at $54,250 by 21:00 WIB on 5 Dec. A close under
// $49,500 voids the call.

import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "BTC $54,250 at 21:00 WIB, 5 Dec. Crashed 14% to $50,900 on the NSA quantum warning, RSI 17 — deeply oversold — then bounced to $51,800 on $120B volume. Relief reclaims the $53–54k broken support, stalling just above it. A close under $49,500 voids it.";

// The grader runs with cwd "/" on a read-only /bot and sets
// MAKEFUN_OUTPUT_DIR to a writable dir; fall back to a repo-relative
// path only for local runs (see winner-playbook.md sandbox rules).
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(import.meta.dirname, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
