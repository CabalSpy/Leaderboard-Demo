/**
 * Static configuration. The REST base URL is PUBLIC and fixed here. Do NOT put an
 * API key in this file — it is entered at runtime in the UI and only kept in memory.
 */
export const API_BASE = 'https://api.cabalspy.xyz/v1';

/** Frontend chain label -> API blockchain. */
export const CHAIN_API: Record<string, string> = { SOL: 'solana', BNB: 'bnb', BASE: 'base', ETH: 'eth' };

/** Which wallet types each chain supports (used to show/hide the type buttons). */
export const CHAIN_TYPES: Record<string, string[]> = {
  SOL: ['kol', 'smart', 'whale'],
  BNB: ['kol', 'smart'],
  BASE: ['kol', 'smart'],
  ETH: ['kol', 'smart'],
};

export const PERIODS = ['6h', '1d', '7d', '30d'];
export const DEFAULT_CHAIN = 'SOL';
export const DEFAULT_TYPE = 'kol';
export const DEFAULT_PERIOD = '1d';

/** Explorer per chain for the trader row link. */
export const EXPLORER_ACCOUNT: Record<string, string> = {
  solana: 'https://solscan.io/account/',
  bnb: 'https://bscscan.com/address/',
  base: 'https://basescan.org/address/',
  eth: 'https://etherscan.io/address/',
};
