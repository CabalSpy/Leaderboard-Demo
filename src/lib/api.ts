import { API_BASE } from '../config';
import type { RawEntry, Entry, LeaderboardResponse } from '../types/api';

const num = (v: any): number => { const n = parseFloat(v); return isNaN(n) ? 0 : n; };
const toInt = (v: any): number => { const n = parseInt(v, 10); return isNaN(n) ? 0 : n; };

/** Flatten a raw leaderboard row (profile + period_stats + win-rate) into the UI shape. */
export function normalizeEntry(raw: RawEntry): Entry {
  const p = raw.profile || {};
  const ps = raw.period_stats || {};
  const wd = raw.period_win_rate_distribution || {};
  return {
    wallet_address: raw.wallet || '',
    name: p.name || '', image_url: p.image_url || '', twitter: p.twitter || '', telegram: p.telegram || '', currency: p.currency || '',
    profit: num(ps.realized_pnl), profit_usd: num(ps.realized_pnl_usd), pnl_percentage: num(ps.realized_pnl_percentage),
    roi: num(wd.win_rate_percentage),
    buy_count: toInt(ps.buy_txn), sell_count: toInt(ps.sell_txn), total_transactions: toInt(ps.total_txn),
    total_sol: num(ps.total_volume), total_volume_usd: num(ps.total_volume_usd),
    avg_hold_minutes: num(ps.avg_hold_time_minutes),
  };
}

/** Fetch the leaderboard for a chain/type/period. */
export async function fetchLeaderboard(apiKey: string, blockchain: string, type: string, period: string): Promise<Entry[]> {
  const url = new URL(API_BASE + '/wallet/leaderboard');
  url.searchParams.set('blockchain', blockchain);
  url.searchParams.set('type', type);
  url.searchParams.set('period', period);
  url.searchParams.set('api_key', apiKey);
  const res = await fetch(url.toString(), { headers: { Accept: 'application/json' } });
  const body = await res.json().catch(() => null);
  if (!res.ok || !body || body.success === false) {
    const msg = body?.error?.message || `Request failed (${res.status})`;
    throw new Error(typeof msg === 'string' ? msg : 'Unknown error');
  }
  const payload: LeaderboardResponse = body.data ?? body;
  const rows = payload.leaderboard ?? [];
  return rows.map(normalizeEntry);
}
