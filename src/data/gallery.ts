// Homepage "Things I built": a picture, one plain line and the links for each product.
// Pictures live in public/work/. Store and site pictures are the products' own listing images; nexus.svg is a diagram, not a screenshot.
export interface Shot { src: string; alt: string; w: number; h: number }
export interface Built {
  slug: string;
  name: string;
  tag?: string;                      // small label next to the name
  what: string;                      // what the product is, in plain words
  mine: string;                      // what I did
  kind: 'phones' | 'wide';
  shots: Shot[];
  links: { href: string; label: string }[];
  caseStudy?: boolean;
}

export const BUILT: Built[] = [
  { slug: 'updraft', name: 'Updraft', what: 'A UK app that helps people pay off credit card debt.',
    mine: 'I build the app and run its releases.', kind: 'phones', // no case study: removed 21 Dec, /work/updraft redirects to /#work
    shots: [
      { src: '/work/updraft-1.jpg', alt: 'Updraft app: opening screen', w: 460, h: 996 },
      { src: '/work/updraft-2.jpg', alt: 'Updraft app: credit score screen', w: 460, h: 996 },
      { src: '/work/updraft-3.jpg', alt: 'Updraft app: borrowings screen', w: 460, h: 996 },
    ],
    links: [
      { href: 'https://apps.apple.com/gb/app/updraft/id1373018727', label: 'App Store' },
      { href: 'https://play.google.com/store/apps/details?id=com.updraft.app', label: 'Google Play' },
    ] },
  { slug: 'pipr', name: 'Pipr', what: 'An AI assistant that answers shoppers on Instagram and WhatsApp for online stores, and closes the sale.',
    mine: 'Co-founder and CTO. 24 brands, about $40K in sales in one month.', kind: 'phones', caseStudy: true,
    shots: [{ src: '/work/pipr-1.jpg', alt: 'Pipr inbox: the AI answers a shopper and she pays online', w: 460, h: 996 }],
    links: [{ href: 'https://heypipr.com', label: 'heypipr.com' }] },
  { slug: 'tash', name: 'tash', tag: 'YC', what: 'A US platform for investing in trading cards.',
    mine: 'Lead engineer on contract: design, app and backend. The app reached the App Store on deadline.', kind: 'wide', caseStudy: true,
    shots: [{ src: '/work/tash.jpg', alt: 'tash: the investment platform for trading cards', w: 1120, h: 630 }],
    links: [{ href: 'https://tradetash.com', label: 'tradetash.com' }] },
  { slug: 'fanfliq', name: 'FanFliQ', what: 'A music app where independent artists sell their music straight to fans.',
    mine: 'Founder and CTO. Idea to first paying user in 21 days.', kind: 'phones',
    shots: [
      { src: '/work/fanfliq-1.jpg', alt: 'FanFliQ: opening screen', w: 460, h: 818 },
      { src: '/work/fanfliq-2.jpg', alt: 'FanFliQ: an artist page with exclusive tracks', w: 460, h: 818 },
    ],
    links: [{ href: 'https://play.google.com/store/apps/details?id=app.fliqmedia.fanfliq', label: 'Google Play' }] },
  { slug: 'justrelease', name: 'JustRelease', what: 'AI that tests your mobile app before every release and tells you what broke.',
    mine: 'My own product.', kind: 'wide',
    shots: [{ src: '/work/justrelease.jpg', alt: 'JustRelease home page', w: 1280, h: 720 }],
    links: [{ href: 'https://justrelease.app', label: 'justrelease.app' }] },
  { slug: 'nexus', name: 'Nexus', what: 'AI that notices a bug in a live app, fixes it, and ships the fix after you approve.',
    mine: 'My own product, built for software agencies.', kind: 'wide', caseStudy: true,
    shots: [{ src: '/work/nexus.svg', alt: 'How Nexus works: notices, fixes, proves, you approve, ships', w: 1280, h: 720 }],
    links: [{ href: '/work/nexus', label: 'how it works' }] },
  { slug: 'eazyemailer', name: 'EazyEmailer', what: 'Send bulk email from your own server for about $5 a month.',
    mine: 'I built and sell it.', kind: 'wide',
    shots: [{ src: '/work/eazyemailer.jpg', alt: 'EazyEmailer dashboard', w: 1280, h: 715 }],
    links: [{ href: 'https://eazyemailer.com', label: 'eazyemailer.com' }] },
];

// What I do, in plain words.
export const DO = [
  { name: 'Mobile apps', what: 'iPhone and Android apps, from the design to the app stores.' },
  { name: 'AI agents', what: 'AI that answers your customers and does real tasks, tested so it does not go wrong.' },
  { name: 'Backends', what: 'The servers, payments and logins behind an app, and keeping them running after launch.' },
];

// Homepage, section 2: what I am building for the focus. One card per guardrail.
export const GUARD: (Built & { rail: string })[] = [
  { rail: 'Guardrail 1 · testing', slug: 'justrelease', name: 'JustRelease', kind: 'wide',
    what: 'AI agents use your mobile app like a real person before every release, on 20+ screen sizes, and tell you what broke and why.',
    mine: 'They compare screens with your Figma designs and can reproduce a crash reported in Sentry.',
    shots: [{ src: '/work/justrelease.jpg', alt: 'JustRelease home page', w: 1280, h: 720 }],
    links: [{ href: 'https://justrelease.app', label: 'justrelease.app' }] },
  { rail: 'Guardrail 2 · review and maintenance', slug: 'nexus', name: 'Nexus', kind: 'wide', caseStudy: true,
    what: 'A maintenance team made of AI agents. It notices a problem in production, writes the fix, has a separate agent review it and proves the fix works.',
    mine: 'It ships only after a person approves. Nothing merges without an approved review.',
    shots: [{ src: '/work/nexus.svg', alt: 'How Nexus works: notices, fixes, proves, you approve, ships', w: 1280, h: 720 }],
    links: [{ href: '/work/nexus', label: 'how it works' }] },
  { rail: 'Guardrail 3 · keeping AI agents in line', slug: 'reliability', name: 'Agent reliability', kind: 'wide',
    what: 'The checks I built while running Pipr\'s sales agents for 24 brands: rules enforced in code so the model cannot skip them, and fact checks on answers.',
    mine: 'Before every release, real past conversations are replayed, so a regression is caught before a customer sees it.',
    shots: [{ src: '/work/reliability.svg', alt: 'Agent reliability: rules in code, fact checks, replay before release', w: 1280, h: 720 }],
    links: [{ href: '/work/pipr', label: 'where it came from' }] },
];

// Homepage, section 4: four projects with pictures, each opening its own page where one exists.
export const SELECTED = ['updraft', 'tash', 'pipr', 'fanfliq'].map((s) => BUILT.find((b) => b.slug === s)!);
// Slugs already shown above the grid; the "everything I've shipped" grid lists the rest.
export const SHOWN = ['updraft', 'tash', 'pipr', 'fanfliq', 'justrelease', 'nexus', 'reliability'];

// Homepage, last section: three ways to work with me.
export const HIRE = [
  { name: 'Build it', what: 'A mobile app from first screen to both app stores, with the backend.' },
  { name: 'Fix it', what: 'Take over an app that AI or a previous team built, find what is broken, and make it safe to ship.' },
  { name: 'Keep it working', what: 'Releases, testing and fixes every month, with every release checked before users see it.' },
];
