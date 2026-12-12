import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SHOW_DRAFTS } from '../data/site';
export async function GET(context) {
  const posts = (await getCollection('writing', (p) => SHOW_DRAFTS || !p.data.draft)).sort((a, b) => +b.data.date - +a.data.date);
  return rss({
    title: 'Prosofts · writing',
    description: 'Notes from building things that have to work. By Proshanto Gupta.',
    site: context.site,
    items: posts.map((p) => ({ title: p.data.title, description: p.data.description, pubDate: p.data.date, link: `/writing/${p.id}` })),
  });
}
