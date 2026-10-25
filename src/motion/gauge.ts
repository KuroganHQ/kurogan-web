import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, onScroll } from '../engine';

export function startGauge() {
  const gauge = document.querySelector<HTMLElement>('[data-gauge]');
  const track = gauge?.querySelector<HTMLElement>('.gauge__track');
  const marker = gauge?.querySelector<HTMLElement>('.gauge__marker');
  const label = gauge?.querySelector<HTMLElement>('.gauge__label');
  if (!gauge || !track || !marker || !label) return;
  const setY = gsap.quickSetter(marker, 'y', 'px');
  const setLabelY = gsap.quickSetter(label, 'y', 'px');
  let p = 0;
  const place = () => {
    const y = p * (track.clientHeight - 2);
    setY(y);
    setLabelY(Math.max(0, y - label.offsetHeight / 2));
  };
  onScroll(({ progress }) => {
    p = progress;
    place();
  });
  addEventListener('resize', place, { passive: true });
  onPage(() => {
    const sections = [...document.querySelectorAll<HTMLElement>('[data-gauge-label]')];
    gauge.hidden = sections.length < 3;
    const triggers = sections.map((s) =>
      ScrollTrigger.create({
        trigger: s,
        start: 'top 50%',
        end: 'bottom 50%',
        onToggle: (self) => {
          if (!self.isActive) return;
          label.textContent = s.dataset.gaugeLabel ?? '';
          gauge.style.color = getComputedStyle(s).color;
        },
      }),
    );
    label.textContent = sections[0]?.dataset.gaugeLabel ?? '';
    if (sections[0]) gauge.style.color = getComputedStyle(sections[0]).color;
    p = 0;
    place();
    return () => triggers.forEach((t) => t.kill());
  });
}
