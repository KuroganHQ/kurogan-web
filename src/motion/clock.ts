import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ease, onPage, prefersReducedMotion } from '../engine';
import { responseDeadline } from '../lib/rule';

const hm = (d: Date) => `${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`;
const ss = (d: Date) => String(d.getSeconds()).padStart(2, '0');

export const startClock = () =>
  onPage(({ intro }) => {
    const rule = document.querySelector<HTMLElement>('[data-rule]');
    if (!rule) return;
    const motion = !prefersReducedMotion();
    const nowEl = rule.querySelector<HTMLElement>('[data-now]');
    const secEl = rule.querySelector<HTMLElement>('[data-sec]');
    const live = rule.querySelector<HTMLElement>('[data-live]');
    const template = live?.dataset.template ?? '';
    const ticketNow = document.querySelector<HTMLElement>('[data-ticket-now]');
    const ticketDeadline = document.querySelector<HTMLElement>('[data-ticket-deadline]');
    const marks = [...rule.querySelectorAll<HTMLButtonElement>('[data-mark]')];
    const applies = rule.querySelector<HTMLElement>('[data-applies]');
    const cond = rule.querySelector<HTMLElement>('[data-cond]');

    let lastSec = -1;
    let lastMin = -1;
    const tick = () => {
      const d = new Date();
      if (d.getSeconds() === lastSec) return;
      lastSec = d.getSeconds();
      if (secEl) {
        secEl.textContent = ss(d);
        if (motion) gsap.fromTo(secEl, { yPercent: -60 }, { yPercent: 0, duration: 0.22, ease: ease.land });
      }
      if (d.getMinutes() === lastMin) return;
      lastMin = d.getMinutes();
      if (nowEl) nowEl.textContent = hm(d);
      if (live) live.textContent = template.replace('{now}', hm(d)).replace('{deadline}', responseDeadline(d));
      if (ticketNow) ticketNow.textContent = hm(d);
      if (ticketDeadline) ticketDeadline.textContent = responseDeadline(d);
    };
    tick();
    const st = ScrollTrigger.create({
      trigger: rule,
      start: 'top bottom',
      end: 'bottom top',
      onToggle: (s) => (s.isActive ? gsap.ticker.add(tick) : gsap.ticker.remove(tick)),
    });
    if (st.isActive) gsap.ticker.add(tick);

    const select = (i: number) => {
      marks.forEach((m, j) => m.setAttribute('aria-pressed', String(i === j)));
      rule.style.setProperty('--sel', marks[i].style.getPropertyValue('--pos'));
      if (applies) applies.textContent = marks[i].dataset.markApplies ?? '';
      if (cond) cond.textContent = marks[i].dataset.markCond ?? '';
    };
    const off = marks.map((m, i) => {
      const fn = () => select(i);
      m.addEventListener('click', fn);
      m.addEventListener('pointerenter', fn);
      m.addEventListener('focus', fn);
      return () => {
        m.removeEventListener('click', fn);
        m.removeEventListener('pointerenter', fn);
        m.removeEventListener('focus', fn);
      };
    });

    if (motion) {
      const tl = gsap.timeline();
      tl.from(rule.querySelector('.rule__line'), { scaleX: 0, duration: 0.9, ease: ease.out })
        .from(rule.querySelectorAll('.rule__grad'), { autoAlpha: 0, duration: 0.4, stagger: 0.04 }, 0.2)
        .from(rule.querySelectorAll('.rule__now'), { autoAlpha: 0, duration: 0.3 }, 0.3);
      marks.forEach((m, i) => {
        const at = 0.35 + i * 0.16;
        tl.from(m, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.22, ease: ease.fall }, at);
      });
      intro.add(tl, 0.2);
    }

    return () => {
      gsap.ticker.remove(tick);
      st.kill();
      off.forEach((f) => f());
    };
  });
