export type Platform = 'shoptet' | 'upgates' | 'shopify';

interface Plan {
  name: string;
  monthly: number;
  yearly?: number;
  products?: number;
  basisPoints?: number;
}

const plans: Record<Platform, Plan[]> = {
  shoptet: [
    { name: 'Free', monthly: 0, products: 10 },
    { name: 'Basic', monthly: 16.5, products: 100 },
    { name: 'Business', monthly: 55, products: 1000 },
    { name: 'Profi', monthly: 91, products: 5000 },
    { name: 'Enterprise', monthly: 173.5, products: 50_000 },
    { name: 'Premium', monthly: 500, products: 100_000 },
  ],
  upgates: [
    { name: 'Bronze', monthly: 19, products: 100 },
    { name: 'Silver', monthly: 49, products: 1000 },
    { name: 'Gold', monthly: 69, products: 5000 },
    { name: 'Platinum', monthly: 139, products: 50_000 },
    { name: 'Exclusive', monthly: 420 },
  ],
  shopify: [
    { name: 'Basic', monthly: 27, yearly: 19, basisPoints: 200 },
    { name: 'Grow', monthly: 74, yearly: 56, basisPoints: 100 },
    { name: 'Advanced', monthly: 384, yearly: 289, basisPoints: 60 },
  ],
};

export interface CostInput {
  products: number;
  cardTurnover: number;
  ordersPerDay: number;
  minutesPerOrder: number;
  hourlyCost: number;
}

export interface PlatformCost {
  platform: Platform;
  plan: string;
  from: boolean;
  fee: number;
  turnoverFee: number;
  monthly: number;
  threeYears: number;
}

const WORKDAYS_PER_MONTH = (52 * 5) / 12;
const MONTHS = 36;

const clean = (n: number) => (Number.isFinite(n) && n > 0 ? n : 0);
const turnoverFee = (plan: Plan, cardTurnover: number) => (cardTurnover * (plan.basisPoints ?? 0)) / 10_000;

function byProducts(list: Plan[], products: number) {
  const fit = list.find((p) => p.products === undefined || products <= p.products);
  const plan = fit ?? list[list.length - 1];
  return { plan, from: !fit || plan.products === undefined };
}

function cheapest(list: Plan[], cardTurnover: number) {
  const total = (p: Plan) => p.monthly + turnoverFee(p, cardTurnover);
  return list.reduce((best, p) => (total(p) < total(best) ? p : best));
}

export function eshopCost(input: CostInput) {
  const products = clean(input.products);
  const cardTurnover = clean(input.cardTurnover);
  const row = (platform: Platform, plan: Plan, from = false): PlatformCost => {
    const fee = turnoverFee(plan, cardTurnover);
    const monthly = plan.monthly + fee;
    return {
      platform,
      plan: plan.name,
      from,
      fee: plan.monthly,
      turnoverFee: fee,
      monthly,
      threeYears: monthly * MONTHS,
    };
  };
  const shoptet = byProducts(plans.shoptet, products);
  const upgates = byProducts(plans.upgates, products);
  const platforms = [
    row('upgates', upgates.plan, upgates.from),
    row('shoptet', shoptet.plan, shoptet.from),
    row('shopify', cheapest(plans.shopify, cardTurnover)),
  ].sort((a, b) => a.monthly - b.monthly);

  const hoursPerMonth = (clean(input.ordersPerDay) * clean(input.minutesPerOrder) * WORKDAYS_PER_MONTH) / 60;
  const monthly = hoursPerMonth * clean(input.hourlyCost);
  return { platforms, manual: { hoursPerMonth, monthly, threeYears: monthly * MONTHS } };
}
