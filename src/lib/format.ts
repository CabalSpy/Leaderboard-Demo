export function fmtUsd(v: number | null | undefined): string {
  const n = Number(v) || 0, a = Math.abs(n), sign = n < 0 ? '-' : '';
  if (a >= 1e9) return sign + '$' + (a / 1e9).toFixed(2) + 'B';
  if (a >= 1e6) return sign + '$' + (a / 1e6).toFixed(2) + 'M';
  if (a >= 1e3) return sign + '$' + (a / 1e3).toFixed(1) + 'K';
  return sign + '$' + a.toFixed(2);
}
export function fmtUsdSigned(v: number | null | undefined): string {
  const n = Number(v) || 0;
  return (n > 0 ? '+' : '') + fmtUsd(n);
}
export function fmtNative(v: number | null | undefined): string {
  const n = Number(v) || 0, a = Math.abs(n);
  if (a >= 1e6) return (n / 1e6).toFixed(2) + 'M';
  if (a >= 1e3) return (n / 1e3).toFixed(2) + 'K';
  return n.toFixed(2);
}
export function fmtNativeSigned(v: number | null | undefined): string {
  const n = Number(v) || 0;
  return (n >= 0 ? '+' : '') + fmtNative(n);
}
export function fmtPct(v: number | null | undefined): string {
  return (Number(v) || 0).toFixed(2) + '%';
}
export function fmtHold(mins: number | null | undefined): string {
  const m = Number(mins) || 0;
  if (m <= 0) return '—';
  if (m < 60) return Math.round(m) + 'm';
  const h = m / 60;
  if (h < 24) return h.toFixed(0) + 'h';
  return (h / 24).toFixed(0) + 'd';
}
export function shortenAddress(a: string | null | undefined): string {
  return a && a.length >= 8 ? a.slice(0, 4) + '…' + a.slice(-4) : (a || '?');
}
export function escapeHtml(s: unknown): string {
  return String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!));
}
