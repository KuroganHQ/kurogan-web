export type Lang = 'sk' | 'en';

const SPAN = 14 * 24 * 60;

const K = 10;

export const rulePosition = (minutes: number) => Math.log1p(Math.max(0, minutes) / K) / Math.log1p(SPAN / K);

export function responseDeadline(now: Date) {
  const at = new Date(now.getTime() + 30 * 60_000);
  return `${at.getHours()}:${String(at.getMinutes()).padStart(2, '0')}`;
}
