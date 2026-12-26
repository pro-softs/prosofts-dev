// One page per kind of person Proshanto writes to (26 Dec 2026; /ai added the same day). Every proof line restates a fact already on this
// site (src/data/work.ts, gallery.ts, site.ts). No prices. No JustRelease or Nexus. First person.
export type Offer = {
  slug: string; eyebrow: string; title: string; sub: string; firstLabel: string;
  first: { name: string; what: string }[]; proof: { name: string; what: string }[]; steps: { k: string; v: string }[]; note?: string; read?: { href: string; label: string };
};

const P = {
  tash: { name: 'tash (YC)', what: 'Lead engineer on contract for a YC-backed trading exchange: onboarding, identity checks, order flow and the ledger behind it.' },
  updraft: { name: 'Updraft', what: 'Today I build the Updraft app, a UK finance app, in React Native.' },
  pipr: { name: 'Pipr', what: 'Co-founder and CTO. Its AI agents brought in about $40K in tracked sales in one month across 24 brands.' },
  fanfliq: { name: 'FanFliQ', what: '21 days from idea to first paying user, as founder and CTO.' },
  ojam: { name: 'oJam', what: '138,000+ installs, where I built all of the tech.' },
  years: { name: '10+ years', what: 'First engineer or CTO at startups, from the first commit to live users.' },
};
const HOW = [
  { k: 'A 15-minute call', v: 'You tell me what you need. I tell you plainly if I am the right person.' },
  { k: 'One fixed piece of work', v: 'A small, real task with a clear end, so you judge me on work, not on a CV.' },
  { k: 'Month to month', v: 'If it works, we continue monthly. No long contract.' },
];

export const OFFERS: Offer[] = [
  {
    slug: 'founders', eyebrow: 'For founders of small, funded teams',
    title: "The senior engineer you can't hire yet.",
    sub: 'You have raised, the roadmap is full, and a good senior hire takes months. I join on contract, own the app and the backend, and ship from the first week.',
    firstLabel: 'Your first two weeks:',
    first: [
      { name: 'Something shipped', what: 'I read the code and ship one real fix or feature in week one, so you see how I work.' },
      { name: 'A written plan', what: 'What to build, in what order, and what will break first if nobody looks at it.' },
      { name: 'Releases you can trust', what: 'A fixed release rhythm, with each build tested before your users get it.' },
    ],
    proof: [P.tash, P.updraft, P.pipr], steps: HOW,
  },
  {
    slug: 'cto', eyebrow: 'For founders without a technical partner',
    title: 'A CTO for your first 90 days.',
    sub: 'You have money, customers or a pilot, and nobody technical you trust. I choose the stack, build the first version, set up how releases work, and hire the person who replaces me.',
    firstLabel: 'What the 90 days cover:',
    first: [
      { name: 'Decisions in plain English', what: 'Stack, hosting and what to buy instead of build, written down so an investor or a new hire can read it.' },
      { name: 'A first version in use', what: 'Built for real users to try, in weeks, not quarters.' },
      { name: 'My replacement', what: 'I write the role, interview the candidates and hand over cleanly.' },
    ],
    proof: [P.fanfliq, P.pipr, P.years], steps: HOW,
  },
  {
    slug: 'fix', eyebrow: 'For teams with a broken release or a store deadline',
    title: 'Your release, fixed this week.',
    sub: 'An update broke login or payments, the app crashes for some users, or a store deadline is close. I find the cause, ship the fix, and leave you with a release process that catches it next time.',
    firstLabel: 'What happens first:',
    first: [
      { name: 'The cause, in days', what: 'I reproduce the problem on the same kind of phone and tell you what is wrong, before you commit to anything more.' },
      { name: 'The fix, in both stores', what: 'Shipped to the App Store and Google Play, with the review steps handled.' },
      { name: 'It stays fixed', what: 'A check is added to your releases so the same problem cannot ship twice.' },
    ],
    proof: [P.updraft, P.tash, { name: 'Client apps', what: 'More than ten production apps built and kept running for clients.' }], steps: HOW,
    note: 'Google Play deadline: from 1 February 2027, apps with native code that do not support 16 KB memory pages cannot publish updates. I can check your app for this.',
  },
  {
    slug: 'studios', eyebrow: 'For design studios',
    title: 'You design it. I build it.',
    sub: 'For studios whose clients ask "can you build it too?". I build the iOS and Android app and the backend from your approved designs, inside your process, so your client deals with one team.',
    firstLabel: 'How we would start:',
    first: [
      { name: 'An estimate before you quote', what: 'Send an approved design. I tell you how long the build takes and what in it will be slow or costly.' },
      { name: 'Built to the design', what: 'Every screen compared with your file at each screen size, not "close enough".' },
      { name: 'Weekly builds', what: 'Your client installs a new build every week and sees progress on a real phone.' },
    ],
    proof: [{ name: '50 screens, two weeks', what: 'I rebuilt a 50-screen app in two weeks.' }, P.ojam, P.updraft],
    steps: [
      { k: 'A 15-minute call', v: 'We look at one of your projects and how you work with clients.' },
      { k: 'One estimate, free', v: 'I size a real design of yours, so you can see how I think.' },
      { k: 'One project together', v: 'We do one client build. If it goes well, we do the next.' },
    ],
  },
  {
    slug: 'ai', eyebrow: 'For AI startups and teams that run on agents',
    title: 'The AI engineer who stays after the demo.',
    sub: 'You sell an AI agent, or your business now runs on a few, and a good AI engineer takes months to hire. I build the agent, connect it to your customer\'s real systems and keep its flows working, on contract from Bengaluru.',
    firstLabel: 'What I take on:',
    first: [
      { name: 'Build the agent', what: 'Retrieval, tool calls, and the rules it must never break, enforced in code and not only in a prompt.' },
      { name: 'Deploy it at your customer', what: 'I work with your customer\'s team and data, connect WhatsApp, Instagram, payments or their own systems, and get the agent into daily use.' },
      { name: 'Run the flows', what: 'Each change is replayed against past conversations before it ships. When an answer goes wrong, you hear it from me first, with the fix.' },
    ],
    proof: [
      { name: 'Pipr · live', what: 'Co-founder and CTO. Its AI agents answer shoppers on Instagram and WhatsApp for online stores: about $40K in tracked sales in one month across 24 brands.' },
      { name: 'Eqaro', what: 'For a rental guarantee company I built LLM identity checks, a WhatsApp agent and an AI claims platform.' },
      { name: 'Agent reliability platform', what: 'What I am building now, from lessons running Pipr\'s agents: rules enforced in the request path, fact checks, evals, simulation and a replay gate.' },
    ],
    steps: [
      HOW[0],
      { k: 'One fixed piece of work', v: 'One agent flow built end to end, or a test set for the agent you already have, so you judge me on work.' },
      HOW[2],
    ],
    read: { href: '/writing/how-to-test-an-ai-agent', label: 'Read: how to test an AI agent →' },
    note: 'Hours: I work from Bengaluru. That covers the full working day in India, Dubai and Singapore, the full UK day, and about four hours with US Pacific.',
  },
];
