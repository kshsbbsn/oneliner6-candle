import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Mahogany Teakwood-inspired candle - my own blend from its public notes (rich mahogany, black teakwood, dark oak, frosted lavender), not the proprietary formula.

One 209g candle, heatproof 300ml jar:
- 190g soy-coconut wax flakes
- 19g fragrance oil (10% load): 8g mahogany-type, 6g teakwood-type, 3g dark-oak/cedar-type, 2g lavender - just a cool frosted lift over the woods
- 1 cotton wick, CDN-14 (for a ~75mm jar), wick sticker

1. Stick wick dead-centre; hold upright with a clothespin across the rim.
2. Melt wax in a jug set in simmering water (double boiler) to 75°C - never direct heat. Off the heat.
3. At 65°C stir in all 19g oils slowly, 2 minutes, so they bind rather than float.
4. Cool to 55°C; pour slowly down the jar wall, tap out bubbles, top up any sinkhole with leftover wax.
5. Rest 24 hours undisturbed, trim wick to 5mm, cure 7 days before first burn for full throw.

Safety: heatproof surface, max 4 hours per burn, never unattended; stop when 10mm of wax remains.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(`wrote ${entry.length} chars`);
