# Kitchen Candle: An Inspired-by Mahogany Teakwood Recipe

[![make.fun · u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a](https://make.fun/badge/u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a.svg)](https://make.fun/bounty/u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a)
[![rank](https://make.fun/badge/u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a/kshsbbsn/oneliner6-candle/rank.svg)](https://make.fun/bounty/u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a)
[![reward](https://make.fun/badge/u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a/kshsbbsn/oneliner6-candle/reward.svg)](https://make.fun/bounty/u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a)

An original DIY scented-candle recipe inspired by Mahogany Teakwood's public notes (rich mahogany, black teakwood, dark oak, frosted lavender) — not the proprietary formula. One 209g candle: 190g soy-coconut wax, 19g fragrance oil at a 10% load split across the four notes, a CDN-14 cotton wick, double-boiler melting at 75°C, fragrance stirred in at 65°C, poured at 55°C, a 7-day cure, and a burn-safety note — all inside the 1000-character cap.

## Entry

The program writes the recipe to `/output/entry.txt`:

> Mahogany Teakwood-inspired candle - my own blend from its public notes (rich mahogany, black teakwood, dark oak, frosted lavender), not the proprietary formula.
>
> One 209g candle, heatproof 300ml jar: 190g soy-coconut wax flakes; 19g fragrance oil (10% load): 8g mahogany-type, 6g teakwood-type, 3g dark-oak/cedar-type, 2g lavender; 1 cotton wick, CDN-14. Melt in a double boiler to 75°C, stir oils in at 65°C for 2 minutes, pour at 55°C, rest 24 hours, trim wick to 5mm, cure 7 days. Safety: heatproof surface, max 4 hours per burn, never unattended; stop when 10mm of wax remains.

(Full text is in `main.ts`.)

## Run

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22+ (native TypeScript type-stripping). No dependencies.

## License

MIT — see [LICENSE](LICENSE).
