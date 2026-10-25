const stored = () => localStorage.getItem('theme');
const preferred = () => stored() ?? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

function apply(theme = preferred()) {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#2a2b2e' : '#f2f1ed');
  document
    .querySelectorAll('[data-theme-toggle]')
    .forEach((b) => b.setAttribute('aria-pressed', String(theme === 'dark')));
}

export function startTheme() {
  apply();
  document.addEventListener('astro:after-swap', () => apply());
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => stored() ?? apply());
  document.addEventListener('click', (e) => {
    if (!(e.target as HTMLElement).closest('[data-theme-toggle]')) return;
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme', next);
    apply(next);
  });
}
