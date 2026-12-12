import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { readFileSync } from 'node:fs';
import { SHOW_DRAFTS } from '../../data/site';

const font = (w: number) => readFileSync(`node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-${w}-normal.woff`);
const fonts = [
  { name: 'Plex', data: font(400), weight: 400 as const, style: 'normal' as const },
  { name: 'Plex', data: font(600), weight: 600 as const, style: 'normal' as const },
];

export async function getStaticPaths() {
  const posts = await getCollection('writing', (p) => SHOW_DRAFTS || !p.data.draft);
  const work = await getCollection('work');
  return [
    { params: { slug: 'home' }, props: { kicker: '[ 00 · whoami ]', title: 'From vibe-coded to production-ready.' } },
    { params: { slug: 'writing' }, props: { kicker: '[ 05 · writing ]', title: 'Notes from building things that have to work.' } },
    ...posts.map((p) => ({ params: { slug: `writing-${p.id}` }, props: { kicker: `[ writing · ${p.data.readingTime} ]`, title: p.data.title } })),
    ...work.map((w) => ({ params: { slug: `work-${w.id}` }, props: { kicker: `[ ~/work/${w.id} ]`, title: w.data.title } })),
  ];
}

const h = (type: string, style: Record<string, unknown>, children?: unknown) => ({ type, props: { style, children } });

export const GET: APIRoute = async ({ props }) => {
  const { kicker, title } = props as { kicker: string; title: string };
  const tree = h('div', {
    width: 1200, height: 630, display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
    padding: '72px 80px', background: '#0a0b0d', color: '#e8e6e1', fontFamily: 'Plex',
    backgroundImage: 'radial-gradient(circle at 100% 0%, rgba(255,178,36,0.14), rgba(10,11,13,0) 55%)',
  }, [
    h('div', { display: 'flex', fontSize: 28, color: '#ffb224' }, kicker),
    h('div', { display: 'flex', fontSize: title.length > 48 ? 58 : 70, fontWeight: 600, letterSpacing: '-0.04em', lineHeight: 1.1, maxWidth: 1000 }, title),
    h('div', { display: 'flex', justifyContent: 'space-between', fontSize: 26, color: '#a3a39e', borderTop: '1px solid #2a2e36', paddingTop: 28 }, [
      h('div', { display: 'flex' }, [h('span', { color: '#ffb224' }, 'pro'), h('span', {}, 'softs.dev')]),
      h('div', { display: 'flex' }, 'Proshanto Gupta · Bengaluru'),
    ]),
  ]);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const svg = await satori(tree as any, { width: 1200, height: 630, fonts });
  const png = new Resvg(svg).render().asPng();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
