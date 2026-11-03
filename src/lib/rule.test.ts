import { describe, expect, it } from 'vite-plus/test';
import { responseDeadline, rulePosition } from './rule';
import { hasLivePosts, isPublished, showReferences } from './publish';

describe('rulePosition', () => {
  it('maps now to the start and 2 weeks to the end of the rule', () => {
    expect(rulePosition(0)).toBe(0);
    expect(rulePosition(14 * 24 * 60)).toBe(1);
  });
  it('spreads the four promises across the rule by their real duration', () => {
    const marks = [30, 240, 2880, 20160].map(rulePosition);
    expect(marks[0]).toBeCloseTo(0.182, 2);
    expect(marks[2]).toBeCloseTo(0.745, 2);
    const gaps = marks.map((m, i) => m - (marks[i - 1] ?? 0));
    expect(Math.min(...gaps)).toBeGreaterThan(0.15);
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

describe('hasLivePosts', () => {
  const post = (draft: boolean) => ({ data: { draft } });
  it('keeps the blog out of the index until a non-draft post exists, even when drafts are shown', () => {
    expect(hasLivePosts([])).toBe(false);
    expect(hasLivePosts([post(true)])).toBe(false);
    expect(hasLivePosts([post(true), post(false)])).toBe(true);
  });
});
