import { gsap } from 'gsap';
import { ease, prefersReducedMotion, startScroll, stopScroll } from '../engine';

let openState = false;

const els = () => ({
  btn: document.querySelector<HTMLButtonElement>('[data-menu-btn]'),
  menu: document.getElementById('menu'),
});

export function closeMenu(restoreFocus = false) {
  const { btn, menu } = els();
  if (!openState || !btn || !menu) return;
  openState = false;
  btn.setAttribute('aria-expanded', 'false');
  document.documentElement.classList.remove('menu-open');
  menu.hidden = true;
  startScroll();
  if (restoreFocus) btn.focus();
}

function openMenu() {
  const { btn, menu } = els();
  if (!btn || !menu) return;
  openState = true;
  btn.setAttribute('aria-expanded', 'true');
  document.documentElement.classList.add('menu-open');
  menu.hidden = false;
  stopScroll();
  const links = menu.querySelectorAll<HTMLElement>('.menu__link');
  if (!prefersReducedMotion()) {
    gsap.fromTo(
      menu,
      { clipPath: 'inset(0% 0% 100% 0%)' },
      { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.5, ease: ease.inOut },
    );
    gsap.from(links, { yPercent: 110, duration: 0.7, ease: ease.out, stagger: 0.05, delay: 0.15 });
  }
  links[0]?.focus();
}

export function startMenu() {
  document.addEventListener('click', (e) => {
    const target = e.target as HTMLElement;
    if (target.closest('[data-menu-btn]')) return openState ? closeMenu(true) : openMenu();
    if (openState && target.closest('#menu a')) closeMenu();
  });
  document.addEventListener('keydown', (e) => {
    if (!openState) return;
    if (e.key === 'Escape') return closeMenu(true);
    if (e.key !== 'Tab') return;
    const { btn, menu } = els();
    const items = [btn, ...(menu?.querySelectorAll<HTMLElement>('a, button') ?? [])].filter(Boolean) as HTMLElement[];
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });
  addEventListener('resize', () => matchMedia('(min-width: 1024px)').matches && closeMenu());
}
