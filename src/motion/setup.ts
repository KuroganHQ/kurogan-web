import { gsap } from 'gsap';
import { ease, onScroll, setTransition } from '../engine';
import { startCal } from './cal';
import { startClock } from './clock';
import { startCalculator } from './calculator';
import { buttonFill } from './fill';
import { startGauge } from './gauge';
import { startMenu, closeMenu } from './menu';
import { startForm } from './form';
import { startTheme } from './theme';
import { startServices } from './services';
import { startViews } from './views';

let destination = '';
document.addEventListener(
  'click',
  (e) => {
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href]');
    destination = a?.dataset.title || a?.textContent?.trim() || '';
  },
  true,
);

export function setupMotion() {
  setTransition({
    leave: (c) => {
      closeMenu();
      const panel = c.querySelector<HTMLElement>('.curtain__panel');
      const title = c.querySelector<HTMLElement>('.curtain__title');
      if (title) title.textContent = destination;
      return gsap
        .timeline()
        .set(c, { autoAlpha: 1 })
        .fromTo(panel, { yPercent: -100 }, { yPercent: 0, duration: 0.45, ease: ease.fall })
        .fromTo(
          title,
          { yPercent: -18, autoAlpha: 0 },
          { yPercent: 0, autoAlpha: 1, duration: 0.3, ease: ease.land },
          '-=0.05',
        );
    },
    enter: (c) =>
      gsap
        .timeline()
        .to(c.querySelector('.curtain__title'), { autoAlpha: 0, duration: 0.2 })
        .to(c.querySelector('.curtain__panel'), { yPercent: 100, duration: 0.7, ease: ease.inOut }, '<0.05')
        .set(c, { autoAlpha: 0 }),
  });

  let last = 0;
  onScroll(({ y }) => {
    const h = document.documentElement.classList;
    h.toggle('is-scrolled', y > 24);
    if (Math.abs(y - last) < 6) return;
    h.toggle('frame-away', y > 240 && y > last);
    last = y;
  });

  startTheme();
  startClock();
  buttonFill();
  startGauge();
  startMenu();
  startForm();
  startCal();
  startViews();
  startServices();
  startCalculator();
}
