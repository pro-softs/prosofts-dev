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
  { n: '$40K', t: 'tracked sales in one month across 24 brands on Pipr', href: '/work/pipr' },
];

// Client quotes. Add real ones only: { quote, name, title, company }. The section stays hidden while this is empty.
export const TESTIMONIALS: { quote: string; name: string; title: string; company: string }[] = [];

// Homepage results a visitor can check (the Pipr number has its own section). Facts already stated in src/data/work.ts.
export const STATS = [
  { n: '5×', t: 'growth with zero downtime on the Eqaro backend I architected' },
  { n: '21 days', t: 'from idea to first paying user at FanFliQ, as founder and CTO' },
];

// Homepage services. Every proof line restates a fact from src/data/work.ts.
export const SERVICES = [
  { name: 'Mobile apps',
    what: 'React Native apps for iOS and Android, built from your Figma, with releases and store review handled.',
    tags: ['React Native', 'iOS + Android', 'Figma to app', 'releases'],
    proof: 'I build the Updraft app from their Figma design system and run its releases. The tash app reached the App Store on deadline.' },
  { name: 'AI engineering',
    what: 'AI agents and LLM workflows that work on real customer data: retrieval, tool calls, rules enforced in code, evals and replay before every release, and a fallback when the model is wrong.',
    tags: ['AI agents', 'LLM workflows', 'RAG', 'evals', 'WhatsApp + Instagram'],
    proof: 'Pipr\'s sales agents: 24 brands, about $40K in tracked sales in one month. At Eqaro: LLM KYC checks, a WhatsApp agent and an AI claims platform.' },
  { name: 'Backends and production',
    what: 'Node.js and Python backends, payments, KYC and integrations, then the part after launch: monitoring, on-call and fixes.',
    tags: ['Node.js', 'Python', 'payments', 'KYC', 'on-call'],
    proof: 'Moved Eqaro from a fragile monolith to modular services through 5× growth. Built brokerage and payments integrations for tash.' },
];

// Homepage story: five beats, each from entries in src/data/work.ts.
export const STORY = [
  { when: '2014–18', title: 'Shipping before graduating',
    text: 'Freelance MVPs for early-stage startups while studying computer science at NIT Jamshedpur, then co-founder of oJam, a music collaboration app: all of the tech, 138,000+ installs.' },
  { when: '2019–22', title: 'Early engineer at startups',
    text: 'Emtropy Labs, later acquired by SupportLogic. Founding engineer at GoalTeller, a fintech, where releases went from every 2 weeks to every 2 days.' },
  { when: '2022–25', title: 'Running a consultancy',
    text: 'Founded WeDigIT as fractional CTO: 10+ production apps for fintech, AI and real-estate startups. Architected the Eqaro Guarantees backend and built its LLM KYC checks and AI claims platform.' },
  { when: '2024–26', title: 'Founder and CTO',
    text: 'FanFliQ, music streaming for independent artists: idea to first paying user in 21 days. Then Pipr, AI sales agents for D2C brands on Instagram and WhatsApp: 24 brands, about $40K in tracked sales in one month.' },
  { when: 'Now', title: 'Product engineer',
    text: 'Lead engineer on contract for tash (YC), then the Updraft app, which I build today. Also building tools that keep AI-built software reliable.' },
];

// Homepage Pipr section. Features are the ones listed on heypipr.com (read 26 Dec 2026); the build details are from the Pipr case study.
export const AGENT_WORK = [
  { k: 'Sells', v: 'Answers DMs and comments from live stock and policies, then sends the checkout link.' },
  { k: 'Follows up', v: 'Recovers abandoned carts and confirms cash-on-delivery orders on WhatsApp.' },
  { k: 'Stays correct', v: 'Rules enforced in code, facts checked before sending, real past chats replayed before every release.' },
  { k: 'Knows its limits', v: 'Hands the chat to a person when it is unsure.' },
];

// Homepage "What I can build for you". Every proof line restates a fact from src/data/work.ts or gallery.ts.
export const OUTCOMES = [
  { name: 'Increase revenue', what: 'Agents that answer customers in minutes, follow up on lost orders and close the sale. Apps your customers buy through.',
    proof: 'Pipr: about $40K in tracked sales in one month for 24 brands.' },
  { name: 'Cut costs', what: 'Replace a costly tool with one you own, and see where the money goes.',
    proof: 'EazyEmailer: bulk email from your own server for about $5 a month.' },
  { name: 'Remove manual work', what: 'Automations that read documents, check them, update your systems and ask a person only when needed.',
    proof: 'Eqaro: AI checks for KYC, a WhatsApp agent and a claims platform.' },
];
