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


## /apps (28 Dec 2026)
The page for founders and business owners who are not technical: apps with their screens, what they get, how it works.
Plain words, no prices. Data in `src/data/apps.ts`.
To add design work: put pictures (or a screen recording) in `public/apps/` and add an entry to `DESIGNS` in that file.
The "Screens I have designed" section appears by itself once the list has one entry.

## No "hire me" on the public site (29 Dec 2026, Proshanto: "Remove whole hire me from prosofts.dev")
The nav item, the /prosofts page (now redirects to /), the homepage "Work with me" section, every book-a-call button,
the prices, and the closing sales line on each note are gone. Do not add them back without his ask.
The offer pages (/founders, /cto, /fix, /studios, /ai, /apps) were taken down the same day at his ask; their addresses
redirect to the homepage. Their text is kept in src/data/offers.ts and src/data/apps.ts in case he wants them back.
