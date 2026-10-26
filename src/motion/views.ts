import { gsap } from 'gsap';
import { ease, prefersReducedMotion, startScroll, stopScroll } from '../engine';

const panelOf = (tab: Element) => document.getElementById(tab.getAttribute('aria-controls') ?? '');

async function select(tab: HTMLElement) {
  const root = tab.closest('[data-kumiba-views]');
  const current = root?.querySelector('[role="tab"][aria-selected="true"]');
  if (!root || !current || current === tab) return;
  const prev = panelOf(current);
  const next = panelOf(tab);
  if (!prev || !next) return;

  root.querySelectorAll<HTMLElement>('[role="tab"]').forEach((t) => {
    t.setAttribute('aria-selected', String(t === tab));
    t.tabIndex = t === tab ? 0 : -1;
  });

  if (prefersReducedMotion()) {
    next.dataset.active = '';
    delete prev.dataset.active;
    return;
  }
  gsap.killTweensOf([prev, next]);
  gsap.set(prev, { clearProps: 'clipPath', zIndex: 0 });
  gsap.set(next, { clipPath: 'inset(0% 100% 0% 0%)', zIndex: 1 });
  next.dataset.active = '';
  const theme = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
  await next.querySelector<HTMLImageElement>(`.shot--${theme} img`)?.decode().catch(() => {});
  if (tab.getAttribute('aria-selected') !== 'true') return;
  gsap.to(next, {
    clipPath: 'inset(0% 0% 0% 0%)',
    duration: 0.6,
    ease: ease.inOut,
    onComplete: () => {
      delete prev.dataset.active;
      gsap.set(next, { clearProps: 'clipPath,zIndex' });
    },
  });
}

function openZoom(trigger: HTMLElement) {
  const dialog = trigger.closest('[data-kumiba-views]')?.querySelector<HTMLDialogElement>('[data-kumiba-dialog]');
  const theme = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
  const picture = trigger.querySelector(`.shot--${theme}`);
  if (!dialog || !picture) return;
  const copy = picture.cloneNode(true) as HTMLElement;
  copy.querySelectorAll('source, img').forEach((el) => el.setAttribute('sizes', 'max(100vw, 70rem)'));
  copy.querySelector('img')?.setAttribute('loading', 'eager');
  dialog.querySelector('.kumiba-zoom__scroll')!.replaceChildren(copy);
  stopScroll();
  dialog.showModal();
  dialog.addEventListener('close', startScroll, { once: true });
}

export function startViews() {
  document.addEventListener('click', (e) => {
    const target = e.target as HTMLElement;
    const zoom = target.closest<HTMLElement>('[data-kumiba-zoom]');
    if (zoom) return openZoom(zoom);
    const dialog = target.closest<HTMLDialogElement>('[data-kumiba-dialog]');
    if (dialog && (target === dialog || target.closest('[data-kumiba-close]'))) return dialog.close();
    const tab = target.closest<HTMLElement>('[data-kumiba-views] [role="tab"]');
    if (tab) void select(tab);
  });
  document.addEventListener('keydown', (e) => {
    const tab = (e.target as HTMLElement).closest<HTMLElement>('[data-kumiba-views] [role="tab"]');
    if (!tab) return;
    const tabs = [...tab.parentElement!.querySelectorAll<HTMLElement>('[role="tab"]')];
    const i = tabs.indexOf(tab);
    const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    const target = tabs[(to + tabs.length) % tabs.length];
    target.focus();
    void select(target);
  });
}
