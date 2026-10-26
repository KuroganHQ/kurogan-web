type CalApi = ((...args: unknown[]) => void) & { q?: unknown[][]; loaded?: boolean; ns?: Record<string, unknown> };

const ORIGIN = 'https://app.cal.com';

function cal(): CalApi {
  const w = window as unknown as { Cal?: CalApi };
  if (!w.Cal) {
    const api: CalApi = (...args) => api.q!.push(args);
    api.q = [];
    api.ns = {};
    api.loaded = true;
    w.Cal = api;
    const script = document.createElement('script');
    script.src = `${ORIGIN}/embed/embed.js`;
    document.head.append(script);
    api('init', { origin: ORIGIN });
  }
  return w.Cal;
}

function open(link: HTMLAnchorElement) {
  const theme = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
  const Cal = cal();
  Cal('ui', {
    theme,
    hideEventTypeDetails: true,
    cssVarsPerTheme: {
      light: { 'cal-brand': '#111213', 'cal-brand-text': '#f2f1ed' },
      dark: { 'cal-brand': '#e4572e', 'cal-brand-text': '#111213' },
    },
  });
  Cal('modal', { calLink: new URL(link.href).pathname.slice(1), config: { layout: 'month_view', theme } });
}

export function startCal() {
  document.addEventListener('click', (e) => {
    const link = (e.target as Element).closest<HTMLAnchorElement>('a[data-cal]');
    if (!link || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    open(link);
  });
}
