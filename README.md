# Crypto Trader Leaderboard: KOL, Smart Money & Whale Ranking in TypeScript

The CabalSpy trader leaderboard, built on the REST API in TypeScript. It ranks
KOL, Smart Money and Whale wallets by PnL, win rate, trades, volume or average hold,
across Solana, BNB, Base and ETH. The top three are shown as podium cards, the rest
in a sortable, searchable table.

It uses one endpoint:

- `GET /v1/wallet/leaderboard?blockchain=&type=&period=` — returns the ranked wallets,
  each with a profile, period stats and win-rate distribution.

## Run it

```bash
npm install
npm run dev
```

Then paste your API key and click **Load leaderboard**. Get a key at
https://apidashboard.cabalspy.xyz. Switch chain, wallet type and period with the
controls; sort and search update instantly without refetching.

## Files

- `src/config.ts` — public REST base URL, chain map, per-chain wallet types. No secrets.
- `src/lib/api.ts` — `fetchLeaderboard` plus `normalizeEntry` (flattens profile +
  period_stats + win-rate into one row).
- `src/lib/format.ts` — USD / native / percentage / hold formatting.
- `src/types/api.ts` — typings for the endpoint response.
- `src/ui/podium.ts` — the top-three trader cards.
- `src/ui/table.ts` — the ranked leaderboard table.
- `src/main.ts` — state, fetching, sorting, search, and chain/type/period controls.

## Notes

- Wallet types depend on the chain: Solana has KOL, Smart Money and Whale; BNB, Base,
  and ETH have KOL and Smart Money. The type buttons adjust automatically.
- Sorting and search run client-side on the loaded data, so they are instant.
- Changing chain, type or period refetches from the API.
- Clicking a trader opens their wallet in the chain explorer.

## More from CabalSpy

Built on [CabalSpy](https://www.cabalspy.xyz/), the labeled wallet API: 3,400+ KOL and 3,200+ smart money wallets, whales, 546,000+ token deployers, 37,000+ sniper wallets and insider data. [Docs](https://docs.cabalspy.xyz) · [SDKs](https://www.cabalspy.xyz/sdks/) · [KOL API](https://www.cabalspy.xyz/kol-api/) · [Deployer API](https://www.cabalspy.xyz/deployer-api/) · [Sniper API](https://www.cabalspy.xyz/sniper-api/) · [MCP server](https://www.cabalspy.xyz/mcp/) · [Free API key](https://apidashboard.cabalspy.xyz/register)
