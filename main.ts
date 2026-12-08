// The Daily Solana Research Formula
// Writes a practical AI workflow formula for daily Solana market
// research and alerting to /output/entry.txt.
// The formula is a fixed string: the entry is the formula itself, so
// the program is deterministic by construction — same output every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA =
  "SOL DESK 06:55 UTC, 4x/day. 1) CoinGecko Pro: SOL/USD, 24h ±5%, vol z>2 vs 7d. 2) Helius DAS: whale tx >$500k, mints. 3) Birdeye: new pairs, liq <$50k flagged. 4) LunarCrush Galaxy <40 = fear. 5) Alert only when >=2 signals agree: Telegram #sol-desk, Sev-2 to PagerDuty. 6) Dedupe: same ticker+signal muted 6h; max 3 alerts/30m per ticker. 7) Sunday lite: vol <30% of 7d median, price+whale only. 8) 15% swing pauses new alerts 2h. 9) Retry 3x/60s; cost cap $4/day; Helius 429 to CoinGecko fallback; missing feed to Slack #ops, skip run, never silent. Fri 18:00 UTC: grade precision/recall, retune.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (FORMULA.length < 1 || FORMULA.length > 600 || FORMULA.trim().length === 0) {
  throw new Error(`formula must be 1-600 characters, got ${FORMULA.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORMULA, "utf8");
