import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { readFileSync } from 'node:fs';
import { SHOW_DRAFTS } from '../../data/site';
import { OFFERS } from '../../data/offers';

const font = (w: number) => readFileSync(`node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-${w}-normal.woff`);
const fonts = [
  { name: 'Plex', data: font(400), weight: 400 as const, style: 'normal' as const },
  { name: 'Plex', data: font(600), weight: 600 as const, style: 'normal' as const },
];

export async function getStaticPaths() {
  const posts = await getCollection('writing', (p) => SHOW_DRAFTS || !p.data.draft);
  const work = await getCollection('work');
  return [
    { params: { slug: 'home' }, props: { kicker: 'Proshanto Gupta', title: 'From idea to a product people pay for. First engineer or CTO for 10+ years.' } },
    { params: { slug: 'writing' }, props: { kicker: '§ notes', title: 'Things I write down.' } },
    { params: { slug: 'for-apps' }, props: { kicker: 'Proshanto Gupta', title: 'Your app, designed, built and live in the stores.' } },
    ...OFFERS.map((o) => ({ params: { slug: `for-${o.slug}` }, props: { kicker: 'Proshanto Gupta', title: o.title } })),
    ...posts.map((p) => ({ params: { slug: `writing-${p.id}` }, props: { kicker: `§ notes · ${p.data.readingTime}`, title: p.data.title } })),
    ...work.map((w) => ({ params: { slug: `work-${w.id}` }, props: { kicker: `§ ledger · ${w.id}`, title: w.data.title } })),
  ];
}

const h = (type: string, style: Record<string, unknown>, children?: unknown) => ({ type, props: { style, children } });

export const GET: APIRoute = async ({ props }) => {
  const { kicker, title } = props as { kicker: string; title: string };
  const tree = h('div', {
    width: 1200, height: 630, display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
    padding: '72px 80px', background: '#141310', color: '#dcd6c8', fontFamily: 'Plex',
  }, [
    h('div', { display: 'flex', fontSize: 28, color: '#a6d189' }, `$ ${kicker}`),
    h('div', { display: 'flex', fontSize: title.length > 48 ? 58 : 70, fontWeight: 600, letterSpacing: '-0.04em', lineHeight: 1.1, maxWidth: 1000 }, title),
    h('div', { display: 'flex', justifyContent: 'space-between', fontSize: 26, color: '#9a9486', borderTop: '1px solid #2e2b25', paddingTop: 28 }, [
      h('div', { display: 'flex' }, [h('span', { color: '#9a9486' }, '~ '), h('span', { color: '#dcd6c8' }, 'proshanto')]),
      h('div', { display: 'flex' }, 'Proshanto Gupta · Bengaluru'),
    ]),
  ]);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const svg = await satori(tree as any, { width: 1200, height: 630, fonts });
  const png = new Resvg(svg).render().asPng();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
