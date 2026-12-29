import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://prosofts.dev',
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'always' },
  integrations: [mdx(), sitemap({ filter: (p) => !p.includes('/og/') && !/\/(founders|cto|fix|studios|ai|apps)\/?$/.test(p) })],
  markdown: { shikiConfig: { theme: 'github-dark-dimmed' } },
});
