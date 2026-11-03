import { site } from '../data/site';
import type { Lang } from '../i18n';

const originalLang: Lang = 'sk';

export const ogImage = (lang: Lang) => (lang === 'en' ? '/og-en.png' : '/og.png');

type Founder = typeof site.founder;

export function founderLd(f: Founder = site.founder) {
  return {
    '@type': 'Person',
    '@id': `${site.url}/#founder`,
    name: f.name,
    jobTitle: 'Founder',
    worksFor: { '@id': `${site.url}/#org` },
    sameAs: [f.linkedin],
    ...(f.photo && { image: new URL(f.photo, site.url).href }),
  };
}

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
  const translation = e.twin && {
    [e.lang === originalLang ? 'workTranslation' : 'translationOfWork']: { '@id': `${abs(e.twin)}#article` },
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
    author: { '@type': 'Person', '@id': `${site.url}/#founder`, name: site.founder.name, worksFor: org },
    publisher: org,
    ...translation,
  };
}
