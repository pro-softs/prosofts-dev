// Single source for contact details and links.
export const SITE = {
  tagline: 'I build software that has to keep working after the demo.',
  name: 'Prosofts',
  person: 'Proshanto Gupta',
  url: 'https://prosofts.dev',
  email: 'pro.gupta28@gmail.com', // from prosofts.dev (live site). TODO CONFIRM: switch to a hello@prosofts.dev mailbox later?
  cal: 'https://cal.com/prosofts.dev/discovery', // free 15-min call, from prosofts.dev
  linkedin: 'https://www.linkedin.com/in/progupta',
  x: 'https://x.com/proguptaX', // TODO CONFIRM: X handle (not on the live site)
  github: 'https://github.com/pro-softs',
  description:
    'Proshanto Gupta, independent senior engineer in Bengaluru. Mobile apps, backends and AI agents for US and UK startups. From vibe-coded to production-ready.',
};

// Posts are drafts until Proshanto signs them off. While true, drafts are listed
// (with a "draft" label) so the site can be reviewed end to end.
export const SHOW_DRAFTS = false; // drafts stay off the live site

// The paid offers, shown on the homepage and /prosofts. One source so prices never disagree.
export const OFFERS = [
  { id: 'audit', name: 'Launch audit', price: '$500', terms: '48 hours · credited to your build',
    for: 'Founders with an AI-built app or agent about to meet real users.',
    get: "A plain-English verdict in 48 hours: keep, fix or rebuild the risky parts. Every issue ranked. Data rules, exposed keys, payment webhooks, and Apple's and Google's top rejection reasons." },
  { id: 'sprint', name: 'Rescue or launch sprint', price: 'from $3,000', terms: 'rescue from $3,000 · 2-week launch from $6,500',
    for: 'An app that needs fixing, or a new app that needs to reach the App Store and Google Play.',
    get: 'Native iOS and Android, a Node and Supabase backend, payments, tests and the store launch. Daily builds, weekly call.' },
  { id: 'care', name: 'Care & grow', price: 'from $1,000/month', terms: 'cancel anytime',
    for: 'Apps that are live and need a senior engineer every month.',
    get: 'Releases, fixes, monitoring and new features.' },
];

// Results a visitor can check, shown near the top of the homepage.
export const PROOF = [
  { n: '138,000+', t: 'installs on oJam, as its only engineer', href: '/#work' },
  { n: '1M+', t: 'members on Updraft, an FCA-regulated UK fintech app', href: '/work/updraft' },
  { n: 'Demo Day', t: 'tash (YC S26) reached the App Store before it', href: '/work/tash' },
  { n: '₹36 lakh', t: 'tracked sales in one month across 24 brands on Pipr', href: '/work/pipr' },
];

// Client quotes. Add real ones only: { quote, name, title, company }. The section stays hidden while this is empty.
export const TESTIMONIALS: { quote: string; name: string; title: string; company: string }[] = [];
