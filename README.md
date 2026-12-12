# prosofts.dev

Astro static site. Dark, typewriter-style (IBM Plex Mono headings, Inter body), one amber accent.

```
npm install
npm run dev        # http://localhost:4321
npm run build      # → dist/  (deploy to Vercel or Cloudflare Pages as a static site)
node scripts/todo-confirm.mjs   # refresh TODO_CONFIRM.md
```

- Copy and contact details: `src/pages/index.astro`, `src/data/site.ts`
- Work cards: `src/data/work.ts` · case studies: `src/content/work/*.md`
- Posts: `src/content/writing/*.mdx` (all `draft: true`; listed while `SHOW_DRAFTS` is true)
- Design tokens and all motion: `src/styles/global.css` (motion only inside `prefers-reduced-motion: no-preference`)
- OG images are generated at build: `src/pages/og/[slug].png.ts`
