import { site } from '../data/site';
import type { Lang } from '../i18n';

export const ogImage = (lang: Lang) => (lang === 'en' ? '/og-en.png' : '/og.png');

type Entry = {
  type: 'Article' | 'BlogPosting';
  lang: Lang;
  href: string;
  twin?: string;
  title: string;
  description: string;
  published: Date;
  modified?: Date;
};

export function articleLd(e: Entry) {
  const abs = (path: string) => new URL(path, site.url).href;
  const org = { '@id': `${site.url}/#org` };
  // EN is the site's main language, so the SK version is its translation.
  const translation = e.twin && {
    [e.lang === 'en' ? 'workTranslation' : 'translationOfWork']: { '@id': `${abs(e.twin)}#article` },
  };
  return {
    '@context': 'https://schema.org',
    '@type': e.type,
    '@id': `${abs(e.href)}#article`,
    headline: e.title,
    description: e.description,
    image: abs(ogImage(e.lang)),
    datePublished: e.published.toISOString(),
    dateModified: (e.modified ?? e.published).toISOString(),
    inLanguage: e.lang,
    mainEntityOfPage: abs(e.href),
    author: { '@type': 'Person', name: site.founder, worksFor: org },
    publisher: org,
    ...translation,
  };
}
