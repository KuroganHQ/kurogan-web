import { getCollection, type CollectionEntry } from 'astro:content';
import { services, type Service } from '../data/site';
import { serviceHref, t, type Alternates, type Lang } from '../i18n';
import { isPublished } from './publish';

export const showDrafts = process.env.SHOW_DRAFTS === 'true';

export const slugOf = (id: string) => id.split('/').pop() ?? id;

export const studyHref = (lang: Lang, id: string) => `${t(lang).routes.studies}${slugOf(id)}/`;
export const postHref = (lang: Lang, id: string) => `${t(lang).routes.blog}${slugOf(id)}/`;
export const servicePageHref = (lang: Lang, id: string) => `${t(lang).routes.services}${slugOf(id)}/`;

export async function getStudies(lang: Lang, { publishedOnly = false } = {}) {
  const all = await getCollection(
    'studies',
    (e) => e.data.lang === lang && (isPublished(e) || (!publishedOnly && showDrafts)),
  );
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getPosts(lang: Lang) {
  const all = await getCollection('blog', (e) => e.data.lang === lang && (!e.data.draft || showDrafts));
  return all.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export const getServicePages = (lang: Lang) =>
  getCollection('services', (e) => e.data.lang === lang && (!e.data.draft || showDrafts));

export async function serviceLinks(lang: Lang): Promise<Record<Service, string>> {
  const pages = await getServicePages(lang);
  return Object.fromEntries(
    services.map((key) => {
      const page = pages.find((e) => e.data.service === key);
      return [key, page ? servicePageHref(lang, page.id) : serviceHref(lang, key)];
    }),
  ) as Record<Service, string>;
}

export async function servicePageAlternates(entry: CollectionEntry<'services'>): Promise<Alternates> {
  const other: Lang = entry.data.lang === 'sk' ? 'en' : 'sk';
  const twin = (await getServicePages(other)).find((e) => e.data.translationKey === entry.data.translationKey);
  const self = servicePageHref(entry.data.lang, entry.id);
  const pair = twin ? servicePageHref(other, twin.id) : t(other).routes.services;
  return entry.data.lang === 'sk' ? { sk: self, en: pair } : { sk: pair, en: self };
}

export async function studyAlternates(entry: CollectionEntry<'studies'>): Promise<Alternates> {
  const other: Lang = entry.data.lang === 'sk' ? 'en' : 'sk';
  const twin = (await getStudies(other)).find((e) => e.data.translationKey === entry.data.translationKey);
  const self = studyHref(entry.data.lang, entry.id);
  const pair = twin ? studyHref(other, twin.id) : t(other).routes.studies;
  return entry.data.lang === 'sk' ? { sk: self, en: pair } : { sk: pair, en: self };
}

export async function postAlternates(entry: CollectionEntry<'blog'>): Promise<Alternates> {
  const other: Lang = entry.data.lang === 'sk' ? 'en' : 'sk';
  const twin = (await getPosts(other)).find((e) => e.data.translationKey === entry.data.translationKey);
  const self = postHref(entry.data.lang, entry.id);
  const pair = twin ? postHref(other, twin.id) : t(other).routes.blog;
  return entry.data.lang === 'sk' ? { sk: self, en: pair } : { sk: pair, en: self };
}

export const readingTime = (body = '') => Math.max(1, Math.round(body.split(/\s+/).length / 200));

export const formatDate = (lang: Lang, d: Date) =>
  d.toLocaleDateString(t(lang).locale, { day: 'numeric', month: 'long', year: 'numeric' });
