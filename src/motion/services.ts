import { onPage } from '../engine';

const wide = matchMedia('(min-width: 768px)');
const items = () => document.querySelectorAll<HTMLDetailsElement>('details[data-svc]');

function sync() {
  for (const d of items()) {
    const summary = d.querySelector('summary');
    if (wide.matches) {
      d.open = true;
      summary?.setAttribute('tabindex', '-1');
    } else summary?.removeAttribute('tabindex');
  }
}

export function startServices() {
  onPage(() => {
    if (!wide.matches) for (const d of items()) d.open = location.hash === `#${d.id}`;
    sync();
  });
  wide.addEventListener('change', () => {
    if (!wide.matches) for (const d of items()) d.open = false;
    sync();
  });
  document.addEventListener('click', (e) => {
    if (wide.matches && (e.target as Element).closest('details[data-svc] > summary')) e.preventDefault();
  });
}
