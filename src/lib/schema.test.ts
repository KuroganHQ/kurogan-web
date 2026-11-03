import { describe, expect, it } from 'vite-plus/test';
import { articleLd } from './schema';

const base = {
  type: 'Article' as const,
  title: 'Gyron: Dotypos and WooCommerce',
  description: 'd',
  published: new Date('2026-10-30'),
};

describe('articleLd', () => {
  it('names an image, the modified date, a person as author and the language', () => {
    const ld = articleLd({ ...base, lang: 'en', href: '/case-studies/gyron/', modified: new Date('2026-11-03') });
    expect(ld).toMatchObject({
      '@type': 'Article',
      '@id': 'https://kurogan.com/case-studies/gyron/#article',
      image: 'https://kurogan.com/og-en.png',
      datePublished: '2026-10-30T00:00:00.000Z',
      dateModified: '2026-11-03T00:00:00.000Z',
      inLanguage: 'en',
      author: { '@type': 'Person', name: 'Matej Černý', worksFor: { '@id': 'https://kurogan.com/#org' } },
      publisher: { '@id': 'https://kurogan.com/#org' },
    });
  });

  it('falls back to the publish date when the entry was never updated', () => {
    expect(articleLd({ ...base, lang: 'sk', href: '/sk/x/' }).dateModified).toBe('2026-10-30T00:00:00.000Z');
  });

  it('links the EN and SK versions of the same entry', () => {
    const en = articleLd({ ...base, lang: 'en', href: '/case-studies/gyron/', twin: '/sk/pripadove-studie/gyron/' });
    const sk = articleLd({ ...base, lang: 'sk', href: '/sk/pripadove-studie/gyron/', twin: '/case-studies/gyron/' });
    expect(en).toMatchObject({ translationOfWork: { '@id': 'https://kurogan.com/sk/pripadove-studie/gyron/#article' } });
    expect(sk).toMatchObject({ workTranslation: { '@id': 'https://kurogan.com/case-studies/gyron/#article' } });
    expect(articleLd({ ...base, lang: 'en', href: '/x/' })).not.toHaveProperty('translationOfWork');
  });
});
