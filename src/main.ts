import './styles.css';
import { fetchLeaderboard } from './lib/api';
import { CHAIN_API, CHAIN_TYPES, DEFAULT_CHAIN, DEFAULT_TYPE, DEFAULT_PERIOD } from './config';
import type { Entry, SortKey } from './types/api';
import { renderPodium } from './ui/podium';
import { renderTable } from './ui/table';

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const apikeyEl = $<HTMLInputElement>('apikey');
const chainEl = $<HTMLSelectElement>('chain');
const sortByEl = $<HTMLSelectElement>('sort-by');
const searchEl = $<HTMLInputElement>('search');
const dot = $('dot');
const statustext = $('statustext');

const state = {
  chain: DEFAULT_CHAIN,
  type: DEFAULT_TYPE,
  period: DEFAULT_PERIOD,
  sortBy: 'pnl' as SortKey,
  sortOrder: 'desc' as 'asc' | 'desc',
  search: '',
  data: [] as Entry[],
};

function setStatus(kind: 'idle' | 'loading' | 'ok' | 'err', text: string) {
  dot.className = 'dot' + (kind === 'ok' ? ' on' : kind === 'loading' ? ' wait' : kind === 'err' ? ' err' : '');
  statustext.textContent = text;
}

function sortValue(e: Entry, key: SortKey): number {
  switch (key) {
    case 'pnl': return e.profit_usd;
    case 'roi': return e.roi;
    case 'txn': return e.total_transactions;
    case 'volume': return e.total_volume_usd;
    case 'hold': return e.avg_hold_minutes;
  }
}

function sorted(): Entry[] {
  const dir = state.sortOrder === 'desc' ? -1 : 1;
  return [...state.data].sort((a, b) => (sortValue(a, state.sortBy) - sortValue(b, state.sortBy)) * dir);
}

function filtered(list: Entry[]): Entry[] {
  if (!state.search) return list;
  const q = state.search.toLowerCase();
  return list.filter((e) => e.name.toLowerCase().includes(q) || e.wallet_address.toLowerCase().includes(q));
}

async function load() {
  const apiKey = apikeyEl.value.trim();
  if (!apiKey) return setStatus('err', 'enter an API key');
  setStatus('loading', 'loading…');
  $('podium').innerHTML = '';
  $('table').innerHTML = `<div class="loading">Loading leaderboard…</div>`;
  try {
    const blockchain = CHAIN_API[state.chain] || 'solana';
    state.data = await fetchLeaderboard(apiKey, blockchain, state.type, state.period);
    render();
    setStatus('ok', `${state.data.length} traders`);
  } catch (e) {
    setStatus('err', 'failed');
    $('table').innerHTML = `<div class="error-box">Could not load leaderboard: ${(e as Error).message}</div>`;
  }
}

function render() {
  const list = filtered(sorted());
  // When searching, show everything in the table and hide the podium.
  if (state.search) {
    $('podium').innerHTML = '';
    $('table').innerHTML = renderTable(list, 1);
    return;
  }
  $('podium').innerHTML = renderPodium(list);
  $('table').innerHTML = renderTable(list.slice(3), 4);
}

/** Show only the wallet-type buttons the current chain supports. */
function syncTypeButtons() {
  const allowed = CHAIN_TYPES[state.chain] || ['kol'];
  document.querySelectorAll('.type-btn').forEach((btn) => {
    const t = (btn as HTMLElement).dataset.type!;
    (btn as HTMLElement).style.display = allowed.includes(t) ? '' : 'none';
    btn.classList.toggle('active', t === state.type);
  });
  if (!allowed.includes(state.type)) { state.type = allowed[0]; syncTypeButtons(); }
}

/* ── Events ── */
$('type-bar').addEventListener('click', (e) => {
  const btn = (e.target as HTMLElement).closest('.type-btn') as HTMLElement | null;
  if (!btn?.dataset.type) return;
  state.type = btn.dataset.type;
  syncTypeButtons();
  if (state.data.length || apikeyEl.value.trim()) load();
});

$('period-pills').addEventListener('click', (e) => {
  const btn = (e.target as HTMLElement).closest('button') as HTMLElement | null;
  if (!btn?.dataset.period) return;
  state.period = btn.dataset.period;
  document.querySelectorAll('#period-pills button').forEach((b) => b.classList.toggle('active', b === btn));
  if (state.data.length || apikeyEl.value.trim()) load();
});

chainEl.addEventListener('change', () => { state.chain = chainEl.value; syncTypeButtons(); if (state.data.length || apikeyEl.value.trim()) load(); });
sortByEl.addEventListener('change', () => { state.sortBy = sortByEl.value as SortKey; render(); });
$('sort-order').addEventListener('click', () => { state.sortOrder = state.sortOrder === 'desc' ? 'asc' : 'desc'; render(); });
searchEl.addEventListener('input', () => { state.search = searchEl.value.trim(); render(); });
$('go').addEventListener('click', load);
apikeyEl.addEventListener('keydown', (e) => { if (e.key === 'Enter') load(); });

// Row/card click -> open explorer
document.addEventListener('click', (e) => {
  const el = (e.target as HTMLElement).closest('[data-wallet]') as HTMLElement | null;
  if (el?.dataset.wallet && !(e.target as HTMLElement).closest('a')) {
    const chain = CHAIN_API[state.chain] || 'solana';
    const base = { solana: 'https://solscan.io/account/', bnb: 'https://bscscan.com/address/', base: 'https://basescan.org/address/', eth: 'https://etherscan.io/address/' }[chain]!;
    window.open(base + el.dataset.wallet, '_blank');
  }
});

syncTypeButtons();
