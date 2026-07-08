import type { Entry } from '../types/api';
import { fmtUsdSigned, fmtNativeSigned, fmtUsd, fmtNative, fmtPct, fmtHold, escapeHtml, shortenAddress } from '../lib/format';

/** The ranked leaderboard table (rank 4+ after the podium, but shows all when searching). */
export function renderTable(entries: Entry[], startRank = 1): string {
  const cols = ['Rank', 'Trader', 'PnL', 'Win Rate', 'Trades', 'Volume', 'Avg Hold'];
  const headRow = `<thead><tr>${cols.map((c, i) => `<th class="${i <= 1 ? 'l' : ''}">${c}</th>`).join('')}</tr></thead>`;
  if (!entries.length) return `<table>${headRow}<tbody><tr><td colspan="7" class="empty">No traders found.</td></tr></tbody></table>`;

  const rows = entries.map((e, i) => {
    const cur = e.currency || 'SOL';
    const pnlCls = e.profit_usd >= 0 ? 'pos' : 'neg';
    const initial = (e.name || e.wallet_address || '?').slice(0, 1).toUpperCase();
    const avatar = e.image_url
      ? `<img class="row-avatar" src="${escapeHtml(e.image_url)}" alt="" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'row-avatar fb',textContent:'${escapeHtml(initial)}'}))"/>`
      : `<div class="row-avatar fb">${escapeHtml(initial)}</div>`;
    return `
      <tr data-wallet="${escapeHtml(e.wallet_address)}">
        <td class="l rank-col">${startRank + i}</td>
        <td class="l"><div class="trader-cell">${avatar}<div><div class="trader-name">${escapeHtml(e.name || shortenAddress(e.wallet_address))}</div>${e.twitter ? `<a class="trader-x" href="${escapeHtml(e.twitter)}" target="_blank" rel="noreferrer">𝕏</a>` : ''}</div></div></td>
        <td><div class="cell-main ${pnlCls}">${fmtUsdSigned(e.profit_usd)}</div><div class="cell-sub ${pnlCls}">${fmtNativeSigned(e.profit)} ${escapeHtml(cur)}</div></td>
        <td>${fmtPct(e.roi)}</td>
        <td><div class="cell-main">${e.total_transactions.toLocaleString()}</div><div class="cell-sub"><span class="txn-buy">${e.buy_count.toLocaleString()}</span>/<span class="txn-sell">${e.sell_count.toLocaleString()}</span></div></td>
        <td><div class="cell-main">${fmtUsd(e.total_volume_usd)}</div><div class="cell-sub">${fmtNative(e.total_sol)} ${escapeHtml(cur)}</div></td>
        <td>${fmtHold(e.avg_hold_minutes)}</td>
      </tr>`;
  }).join('');
  return `<table>${headRow}<tbody>${rows}</tbody></table>`;
}
