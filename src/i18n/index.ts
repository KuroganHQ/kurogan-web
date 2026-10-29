import { en } from './en';
import { sk } from './sk';

export type Lang = 'sk' | 'en';
export type Alternates = Record<Lang, string>;

export const t = (lang: Lang) => (lang === 'sk' ? sk : en);

export const routeAlternates = (route: keyof typeof en.routes): Alternates => ({
  en: en.routes[route],
  sk: sk.routes[route],
});

export const ids = {
  sk: { services: 'sluzby', how: 'ako-pracujeme', contact: 'kontakt', faq: 'otazky', references: 'referencie' },
  en: { services: 'services', how: 'how-we-work', contact: 'contact', faq: 'questions', references: 'references' },
} as const;

export const contactHref = (lang: Lang) => `${t(lang).routes.home}#${ids[lang].contact}`;
export const serviceHref = (lang: Lang, service: string) => `${t(lang).routes.home}#${ids[lang].services}-${service}`;
