// /apps: the page for founders and business owners who are not technical (28 Dec 2026, Proshanto: "showcasing only apps
// and the design screens and backend, in a way that these people understand"). Plain words only. No prices, no product
// names that are kept off this site. Every fact restates one already in gallery.ts, offers.ts or site.ts.
export interface AppShot { src: string; alt: string; w: number; h: number }
export interface AppCase {
  slug: string;
  name: string;
  tag?: string;
  what: string;                       // what the app is, in one plain line
  result: string;                     // the number or outcome a visitor can check
  did: string[];                      // which parts were mine: Design, App, Behind the app, Launch, AI
  kind: 'phones' | 'wide';
  shots: AppShot[];
  links: { href: string; label: string }[];
}

export const APPS: AppCase[] = [
  { slug: 'updraft', name: 'Updraft', what: 'A UK app that helps people pay off credit card debt.',
    result: 'Over a million users. I build the app and run every release.',
    did: ['App', 'Launch'], kind: 'phones',
    shots: [
      { src: '/work/updraft-1.jpg', alt: 'Updraft app: opening screen', w: 460, h: 996 },
      { src: '/work/updraft-2.jpg', alt: 'Updraft app: credit score screen', w: 460, h: 996 },
      { src: '/work/updraft-3.jpg', alt: 'Updraft app: borrowings screen', w: 460, h: 996 },
    ],
    links: [
      { href: 'https://apps.apple.com/gb/app/updraft/id1373018727', label: 'App Store' },
      { href: 'https://play.google.com/store/apps/details?id=com.updraft.app', label: 'Google Play' },
    ] },
  { slug: 'tash', name: 'tash', tag: 'YC', what: 'A US platform for investing in trading cards.',
    result: 'Design, app and everything behind it. It reached the App Store on the deadline.',
    did: ['Design', 'App', 'Behind the app', 'Launch'], kind: 'wide',
    shots: [{ src: '/work/tash.jpg', alt: 'tash: the investment platform for trading cards', w: 1120, h: 630 }],
    links: [{ href: 'https://tradetash.com', label: 'tradetash.com' }] },
  { slug: 'pipr', name: 'Pipr', what: 'An AI assistant that answers shoppers on Instagram and WhatsApp for online stores, and closes the sale.',
    result: 'About $40K in sales in one month across 24 brands. I am its co-founder and built all of it.',
    did: ['App', 'AI', 'Behind the app'], kind: 'phones',
    shots: [{ src: '/work/pipr-1.jpg', alt: 'Pipr inbox: the AI answers a shopper and she pays online', w: 460, h: 996 }],
    links: [{ href: 'https://heypipr.com', label: 'heypipr.com' }] },
  { slug: 'fanfliq', name: 'FanFliQ', what: 'A music app where independent artists sell their music straight to fans.',
    result: 'From the idea to the first paying user in 21 days.',
    did: ['App', 'Behind the app', 'Launch'], kind: 'phones',
    shots: [
      { src: '/work/fanfliq-1.jpg', alt: 'FanFliQ: opening screen', w: 460, h: 817 },
      { src: '/work/fanfliq-2.jpg', alt: 'FanFliQ: an artist page with exclusive tracks', w: 460, h: 817 },
    ],
    links: [{ href: 'https://play.google.com/store/apps/details?id=app.fliqmedia.fanfliq', label: 'Google Play' }] },
];

// Design work: screens Proshanto designed. EMPTY ON PURPOSE until he adds his own.
// To add one: put the pictures in public/apps/ (phone screens about 460px wide, .jpg or .webp; a screen recording as .mp4
// or .webm works too) and add an entry here. The section appears on the page as soon as this list has one entry.
//   { name: 'Cafe ordering app', what: 'Order ahead and pay at the table.', shots: [
//       { src: '/apps/cafe-1.jpg', alt: 'Cafe app: menu', w: 460, h: 996 },
//       { src: '/apps/cafe-2.jpg', alt: 'Cafe app: checkout', w: 460, h: 996 },
//     ], video: '/apps/cafe-flow.mp4' },
export interface DesignSet { name: string; what: string; shots: AppShot[]; video?: string }
export const DESIGNS: DesignSet[] = [];

export const NUMBERS = [
  { n: '10+ years', t: 'building apps, as first engineer or CTO' },
  { n: '1M+ users', t: 'on a finance app I build today' },
  { n: '138,000+', t: 'installs on a music app where I built all the tech' },
  { n: '21 days', t: 'from an idea to its first paying user' },
];

export const GET = [
  { name: 'The design', what: 'Every screen drawn and shown to you before anything is built. You change what you like while it is still cheap to change.' },
  { name: 'The app', what: 'One app for iPhone and Android, built to feel fast and to keep working on old and new phones alike.' },
  { name: 'Everything behind it', what: 'Sign-in, payments, notifications, your data kept safe, and a simple page where you see orders or users.' },
  { name: 'The launch', what: 'Your store listing, the screenshots and the approval from Apple and Google. I handle the back and forth.' },
  { name: 'After launch', what: 'Fixes, updates and new features every month if you want them. The app does not get abandoned.' },
  { name: 'One person', what: 'You talk to the person who designs and builds it. No account manager, no handover between teams.' },
];

export const STEPS = [
  { k: '1. A 15-minute call', v: 'You tell me what the app should do. I tell you plainly whether I am the right person for it.' },
  { k: '2. Screens and a price', v: 'I send a list of screens, how long it takes and one fixed price. You decide with all of that in front of you.' },
  { k: '3. Design you approve', v: 'I design the screens. You see them on your own phone and ask for changes.' },
  { k: '4. A build every week', v: 'Each week you install the latest version and try it. Nothing is hidden until the end.' },
  { k: '5. Live in the stores', v: 'I submit it to Apple and Google and stay until it is approved and people are using it.' },
];
