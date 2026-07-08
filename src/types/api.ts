/** Typings for GET /v1/wallet/leaderboard (see the production leaderboard scripts.js). */

export interface RawEntry {
  wallet?: string;
  profile?: {
    name?: string; image_url?: string; twitter?: string; telegram?: string; currency?: string;
  };
  period_stats?: {
    realized_pnl?: number; realized_pnl_usd?: number; realized_pnl_percentage?: number;
    buy_txn?: number; sell_txn?: number; total_txn?: number;
    total_volume?: number; total_volume_usd?: number;
    avg_hold_time_minutes?: number;
  };
  period_win_rate_distribution?: { win_rate_percentage?: number };
}

export interface LeaderboardResponse { leaderboard?: RawEntry[]; }

export interface Entry {
  wallet_address: string;
  name: string; image_url: string; twitter: string; telegram: string; currency: string;
  profit: number; profit_usd: number; pnl_percentage: number;
  roi: number;
  buy_count: number; sell_count: number; total_transactions: number;
  total_sol: number; total_volume_usd: number;
  avg_hold_minutes: number;
}

export type SortKey = 'pnl' | 'roi' | 'txn' | 'volume' | 'hold';
