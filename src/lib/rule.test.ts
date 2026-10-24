import { describe, expect, it } from 'vite-plus/test';
import { responseDeadline, rulePosition } from './rule';
import { isPublished, showReferences } from './publish';

describe('rulePosition', () => {
  it('maps now to the start and 2 weeks to the end of the rule', () => {
    expect(rulePosition(1)).toBe(0);
    expect(rulePosition(14 * 24 * 60)).toBe(1);
  });
  it('places marks by their real duration on a log scale', () => {
    expect(rulePosition(30)).toBeCloseTo(0.343, 2);
    expect(rulePosition(2 * 24 * 60)).toBeCloseTo(0.804, 2);
  });
});

describe('responseDeadline', () => {
  it('is 30 minutes after the given moment, in 24h time', () => {
    expect(responseDeadline(new Date(2026, 9, 25, 23, 45))).toBe('0:15');
    expect(responseDeadline(new Date(2026, 9, 25, 9, 5))).toBe('9:35');
  });
});

describe('publishing', () => {
  const study = (consent: boolean, draft = false) => ({ data: { consent, draft } });
  it('publishes only consented, non-draft studies', () => {
    expect(isPublished(study(true))).toBe(true);
    expect(isPublished(study(false))).toBe(false);
    expect(isPublished(study(true, true))).toBe(false);
  });
  it('shows the references section from two published studies', () => {
    expect(showReferences([study(true)])).toBe(false);
    expect(showReferences([study(true), study(false), study(true, true)])).toBe(false);
    expect(showReferences([study(true), study(true)])).toBe(true);
  });
});
