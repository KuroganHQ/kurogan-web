import { describe, expect, it } from 'vite-plus/test';
import { articleLd, breadcrumbLd, founderLd, serviceLd } from './schema';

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
      image: 'https://kurogan.com/og/case-studies/gyron.jpg',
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
    expect(en).toMatchObject({
      translationOfWork: { '@id': 'https://kurogan.com/sk/pripadove-studie/gyron/#article' },
    });
    expect(sk).toMatchObject({ workTranslation: { '@id': 'https://kurogan.com/case-studies/gyron/#article' } });
    expect(articleLd({ ...base, lang: 'en', href: '/x/' })).not.toHaveProperty('translationOfWork');
  });
});

describe('founderLd', () => {
  const founder = { name: 'Matej Černý', linkedin: 'https://linkedin.com/in/cernymatej', photo: null };

  it('names the founder of the organisation and links the LinkedIn profile', () => {
    expect(founderLd(founder)).toEqual({
      '@type': 'Person',
      '@id': 'https://kurogan.com/#founder',
      name: 'Matej Černý',
      jobTitle: 'Founder',
      worksFor: { '@id': 'https://kurogan.com/#org' },
      sameAs: ['https://linkedin.com/in/cernymatej'],
    });
  });

  it('adds the photo as an absolute image once it exists', () => {
    expect(founderLd({ ...founder, photo: '/matej-cerny.jpg' })).toMatchObject({
      image: 'https://kurogan.com/matej-cerny.jpg',
    });
  });

  it('is the author of articles', () => {
    expect(articleLd({ ...base, lang: 'en', href: '/x/' }).author).toMatchObject({
      '@id': 'https://kurogan.com/#founder',
    });
  });
});

describe('breadcrumbLd', () => {
  it('lists the trail in order with absolute URLs', () => {
    expect(
      breadcrumbLd([
        { name: 'Domov', href: '/sk/' },
        { name: 'Blog', href: '/sk/blog/' },
        { name: 'Post', href: '/sk/blog/post/' },
      ]),
    ).toEqual({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Domov', item: 'https://kurogan.com/sk/' },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://kurogan.com/sk/blog/' },
        { '@type': 'ListItem', position: 3, name: 'Post', item: 'https://kurogan.com/sk/blog/post/' },
      ],
    });
  });
});

describe('serviceLd', () => {
  it('names the type, URL, language and the countries the organisation serves', () => {
    expect(
      serviceLd({ lang: 'sk', href: '/sk/sluzby/x/', name: 'H1', serviceType: 'Vývoj', description: 'd' }),
    ).toEqual({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'H1',
      serviceType: 'Vývoj',
      description: 'd',
      url: 'https://kurogan.com/sk/sluzby/x/',
      inLanguage: 'sk',
      areaServed: ['SK', 'CZ', 'AT', 'DE', 'CH'],
      provider: { '@id': 'https://kurogan.com/#org' },
    });
  });
});
