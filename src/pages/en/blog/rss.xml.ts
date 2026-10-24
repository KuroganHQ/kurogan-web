import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { t } from '../../../i18n';
import { getPosts, postHref } from '../../../lib/content';

export async function GET(context: APIContext) {
  const d = t('en');
  const posts = (await getPosts('en')).filter((p) => !p.data.draft);
  return rss({
    title: `Kurogan ${d.blog.title}`,
    description: d.blog.description,
    site: context.site ?? 'https://kurogan.sk',
    customData: `<language>en</language>`,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.pubDate,
      link: postHref('en', p.id),
    })),
  });
}
