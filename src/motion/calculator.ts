import { onPage } from '../engine';
import { eshopCost, type CostInput } from '../lib/eshop-cost';

export const startCalculator = () =>
  onPage(() => {
    const root = document.querySelector<HTMLElement>('[data-calc]');
    if (!root) return;
    const form = root.querySelector('form')!;
    const rows = root.querySelector<HTMLElement>('[data-rows]')!;
    const money = new Intl.NumberFormat(root.dataset.lang === 'sk' ? 'sk-SK' : 'en-IE', {
      style: 'currency',
      currency: 'EUR',
      maximumFractionDigits: 0,
    });
    const set = (scope: ParentNode, cell: string, text: string) => {
      const el = scope.querySelector(`[data-cell="${cell}"]`);
      if (el) el.textContent = text;
    };

    const update = () => {
      const data = new FormData(form);
      const n = (key: keyof CostInput) => Number(data.get(key));
      const input: CostInput = {
        products: n('products'),
        cardTurnover: n('cardTurnover'),
        ordersPerDay: n('ordersPerDay'),
        minutesPerOrder: n('minutesPerOrder'),
        hourlyCost: n('hourlyCost'),
      };
      const { platforms, manual } = eshopCost(input);
      for (const r of platforms) {
        const tr = rows.querySelector<HTMLElement>(`[data-row="${r.platform}"]`)!;
        set(tr, 'plan', `${tr.dataset.name} ${r.from ? `${root.dataset.from} ` : ''}${r.plan}`);
        set(tr, 'monthly', money.format(r.monthly));
        set(tr, 'threeYears', money.format(r.threeYears));
        rows.append(tr);
      }
      set(root, 'hours', String(Math.round(manual.hoursPerMonth)));
      set(root, 'manualMonthly', money.format(manual.monthly));
      set(root, 'manualThreeYears', money.format(manual.threeYears));
    };

    const submit = (e: SubmitEvent) => e.preventDefault();
    form.addEventListener('input', update);
    form.addEventListener('submit', submit);
    return () => {
      form.removeEventListener('input', update);
      form.removeEventListener('submit', submit);
    };
  });
