import { describe, expect, it } from 'vite-plus/test';
import { eshopCost } from './eshop-cost';

const base = { products: 800, cardTurnover: 10_000, ordersPerDay: 20, minutesPerOrder: 5, hourlyCost: 15 };

describe('eshopCost', () => {
  it('matches the article example: 800 products, 10 000 € a month by card', () => {
    const rows = Object.fromEntries(eshopCost(base).platforms.map((r) => [r.platform, r]));
    expect(rows.upgates).toMatchObject({ plan: 'Silver', monthly: 49, threeYears: 1764 });
    expect(rows.shoptet).toMatchObject({ plan: 'Business', monthly: 55, threeYears: 1980 });
    expect(rows.shopify).toMatchObject({ plan: 'Grow', fee: 74, turnoverFee: 100, monthly: 174, threeYears: 6264 });
  });

  it('picks the smallest plan that fits the product count', () => {
    const rows = eshopCost({ ...base, products: 1001 }).platforms;
    expect(rows.find((r) => r.platform === 'shoptet')?.plan).toBe('Profi');
    expect(rows.find((r) => r.platform === 'upgates')?.plan).toBe('Gold');
  });

  it('marks the top plan as a starting price beyond the largest limit', () => {
    const shoptet = eshopCost({ ...base, products: 200_000 }).platforms.find((r) => r.platform === 'shoptet');
    expect(shoptet).toMatchObject({ plan: 'Premium', from: true });
  });

  it('picks the cheapest Shopify plan for the card turnover', () => {
    const plan = (cardTurnover: number) =>
      eshopCost({ ...base, cardTurnover }).platforms.find((r) => r.platform === 'shopify')?.plan;
    expect(plan(4000)).toBe('Basic');
    expect(plan(5000)).toBe('Grow');
    expect(plan(80_000)).toBe('Advanced');
  });

  it('turns manual work per order into hours and money', () => {
    const { manual } = eshopCost(base);
    expect(manual.hoursPerMonth).toBeCloseTo(36.1, 1);
    expect(manual.monthly).toBeCloseTo(541.7, 1);
    expect(manual.threeYears).toBeCloseTo(19_500, 0);
  });

  it('treats empty or negative input as zero', () => {
    const { platforms, manual } = eshopCost({
      products: Number.NaN,
      cardTurnover: -5,
      ordersPerDay: 0,
      minutesPerOrder: 5,
      hourlyCost: 15,
    });
    expect(platforms.find((r) => r.platform === 'shopify')?.turnoverFee).toBe(0);
    expect(manual.monthly).toBe(0);
  });
});
