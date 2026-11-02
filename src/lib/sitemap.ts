const attr = (tag: string, name: string) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];

export function sitemapEntry<T extends { url: string }>(item: T, html: string) {
  if (/<meta name="robots" content="noindex"/.test(html)) return undefined;
  const links = (html.match(/<link [^>]*>/g) ?? [])
    .filter((tag) => attr(tag, 'rel') === 'alternate' && attr(tag, 'hreflang'))
    .map((tag) => ({ lang: attr(tag, 'hreflang')!, url: attr(tag, 'href')! }));
  return links.length ? { ...item, links } : item;
}
