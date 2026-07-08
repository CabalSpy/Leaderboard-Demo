import type { Entry } from '../types/api';
import { fmtUsdSigned, fmtNativeSigned, fmtUsd, fmtNative, fmtPct, fmtHold, escapeHtml, shortenAddress } from '../lib/format';

/**
 * Top-3 podium:
 *   row 1 -> rank 1, full width
 *   row 2 -> rank 2 (left) and rank 3 (right), equal width
 * The rank badge is a round circle in the top-left corner of each card.
 */
export function renderPodium(entries: Entry[]): string {
  if (!entries.length) return '';
  const [first, second, third] = entries;
  return `
    <div class="podium">
      ${first ? `<div class="podium-row podium-row-1">${card(first, 1)}</div>` : ''}
      <div class="podium-row podium-row-2">
        ${second ? card(second, 2) : ''}
        ${third ? card(third, 3) : ''}
      </div>
    </div>`;
}

function card(e: Entry, rank: number): string {
  const cur = e.currency || 'SOL';
  const pnlCls = e.profit_usd >= 0 ? 'pos' : 'neg';
  const initial = (e.name || e.wallet_address || '?').slice(0, 1).toUpperCase();
  const avatar = e.image_url
    ? `<img class="pod-avatar" src="${escapeHtml(e.image_url)}" alt="" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'pod-avatar fb',textContent:'${escapeHtml(initial)}'}))"/>`
    : `<div class="pod-avatar fb">${escapeHtml(initial)}</div>`;
  const socials = [
    e.twitter ? `<a href="${escapeHtml(e.twitter)}" target="_blank" rel="noreferrer">𝕏</a>` : '',
    e.telegram ? `<a href="${escapeHtml(e.telegram)}" target="_blank" rel="noreferrer">✈</a>` : '',
  ].join('');

  return `
    <div class="pod-card rank-${rank}" data-wallet="${escapeHtml(e.wallet_address)}">
      <div class="pod-badge">${rank}</div>
      <div class="pod-head">
        ${avatar}
        <div class="pod-id">
          <div class="pod-name">${escapeHtml(e.name || shortenAddress(e.wallet_address))} <span class="pod-wr">${fmtPct(e.roi)}</span></div>
          <div class="pod-socials">${socials}</div>
        </div>
        <div class="pod-pnl">
          <div class="pod-pnl-label">PNL</div>
          <div class="pod-pnl-nat ${pnlCls}">${fmtNativeSigned(e.profit)} ${escapeHtml(cur)}</div>
          <div class="pod-pnl-usd ${pnlCls}">${fmtUsdSigned(e.profit_usd)}</div>
        </div>
      </div>
      <div class="pod-stats">
        <div class="pod-stat"><div class="v">${e.total_transactions.toLocaleString()}</div><div class="l">Trades <span class="txn-buy">${e.buy_count.toLocaleString()}</span> <span class="txn-sell">${e.sell_count.toLocaleString()}</span></div></div>
        <div class="pod-stat"><div class="v">${fmtNative(e.total_sol)} <span class="pod-stat-usd">${fmtUsd(e.total_volume_usd)}</span></div><div class="l">Volume</div></div>
        <div class="pod-stat"><div class="v">${fmtHold(e.avg_hold_minutes)}</div><div class="l">Avg Hold</div></div>
      </div>
    </div>`;
}
