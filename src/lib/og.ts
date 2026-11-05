import { existsSync } from 'node:fs';
import { join } from 'node:path';
import type { Service } from '../data/site';
import { t, type Lang } from '../i18n';
import { getPosts, getServicePages, getStudies, postHref, servicePageHref, studyHref } from './content';

export type Card = { path: string; background: string; label: string; title: string };

export const backgroundFile = (key: string) => join(process.cwd(), 'src/assets/og', `${key}.webp`);

const firstSentence = (s: string) => s.slice(0, s.indexOf('.') + 1);
const own = (key: string, service: Service) => (existsSync(backgroundFile(key)) ? key : service);

export async function ogCards(lang: Lang): Promise<Card[]> {
  const d = t(lang);
  const about = (section: string, service: Service) => `${section} · ${d.services.items[service].name}`;
  return [
    { path: d.routes.home, background: 'home', label: d.meta.title.split(' | ')[1], title: d.hero.title.join(' ') },
    {
      path: d.routes.services,
      background: 'services',
      label: d.serviceIndex.title,
      title: firstSentence(d.serviceIndex.intro),
    },
    { path: d.routes.blog, background: 'blog', label: d.blog.title, title: firstSentence(d.blog.intro) },
    { path: d.routes.studies, background: 'studies', label: d.studies.title, title: firstSentence(d.studies.intro) },
    ...(await getServicePages(lang)).map((e) => ({
      path: servicePageHref(lang, e.id),
      background: e.data.service,
      label: about(d.serviceIndex.title, e.data.service),
      title: e.data.title,
    })),
    ...(await getPosts(lang)).map((e) => ({
      path: postHref(lang, e.id),
      background: own(e.data.translationKey, e.data.service),
      label: about(d.blog.title, e.data.service),
      title: e.data.title,
    })),
    ...(await getStudies(lang)).map((e) => ({
      path: studyHref(lang, e.id),
      background: own(e.data.translationKey, e.data.service),
      label: about(d.studies.title, e.data.service),
      title: e.data.title,
    })),
  ];
}
