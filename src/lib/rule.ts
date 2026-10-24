export type Lang = 'sk' | 'en';

const SPAN = 14 * 24 * 60;

export const rulePosition = (minutes: number) => Math.log(Math.max(1, minutes)) / Math.log(SPAN);

export function responseDeadline(now: Date) {
  const at = new Date(now.getTime() + 30 * 60_000);
  return `${at.getHours()}:${String(at.getMinutes()).padStart(2, '0')}`;
}
