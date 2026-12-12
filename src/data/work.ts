// Only facts supplied by Proshanto. Unknowns are marked TODO CONFIRM and shown as [blanks].
export type Status = 'active' | 'pilot' | 'building' | 'live' | 'shipped' | 'done' | 'acquired' | 'oss' | 'archived' | 'retired' | 'tbc';
export interface Project {
  slug: string;
  no: string;
  name: string;
  line: string;
  when: string;
  part: string;   // role title, shown first
  scope?: string; // what I owned
  status: Status;
  link?: { href: string; label: string };
  caseStudy?: boolean;
  confirm?: string;
}

export const STATUS_TONE: Record<Status, 'r' | 'b' | 'k'> = {
  active: 'r', pilot: 'r', building: 'r', live: 'b', shipped: 'b', done: 'k', acquired: 'b', 'oss': 'b', archived: 'k', retired: 'k', tbc: 'k',
};

// newest first
// newest first; entry numbers are assigned from this order
const LIST: Omit<Project, 'no'>[] = [
  { slug: 'nexus', name: 'Nexus', status: 'live', when: '[yr]', part: 'Founder & architect', scope: 'architecture, agents, runner and product', caseStudy: true,
    line: 'Self-maintaining software. An AI maintenance team that notices production problems, fixes them, proves the fix, and ships it after a human approves.',
    link: { href: 'https://nexus.prosofts.dev', label: 'nexus.prosofts.dev' }, confirm: 'Nexus: start year' },
  { slug: 'halo', name: 'Project Halo', status: 'pilot', when: '[yr]', part: 'Founder & architect', scope: 'agents and product',
    line: 'AI agents that test mobile apps 24/7 on real devices, check UI against Figma, trace crashes to root cause and send fix PRs that senior engineers verify.',
    link: { href: 'https://halo.prosofts.dev', label: 'halo.prosofts.dev' }, confirm: 'Halo: year' },
  { slug: 'reliability', name: 'Agent Reliability Platform', status: 'building', when: '[yr]', part: 'Founder & architect', scope: 'design and build',
    line: "Rules enforced in the request path, fact checks, a teach loop, evals, simulation and a replay gate. Built from lessons running Pipr's agents.",
    confirm: 'Reliability platform: year; role title wording' },
  { slug: 'tash', name: 'tash', status: 'active', when: '2026–', part: 'Lead engineer (contract)', scope: 'design, app and backend, plus brokerage and payments integrations', caseStudy: true,
    line: 'US investing and trading platform (YC S26) where customers own fractions of vaulted assets. The founders kept my redesign over their own, the investor portal shipped in 4 days, and the app reached the App Store before Demo Day. I still build it.',
    confirm: 'tash: link' },
  { slug: 'pipr', name: 'Pipr', status: 'live', when: '[yr]–', part: 'Co-founder & CTO', scope: 'architecture, AI agents, engineering', caseStudy: true,
    line: 'AI sales workspace that helps D2C brands answer customers on Instagram and WhatsApp and turn chats into sales. 24 brands; about ₹36 lakh (~$40K) in tracked sales in one month.',
    link: { href: 'https://heypipr.com', label: 'heypipr.com' }, confirm: 'Pipr: start year' },
  { slug: 'updraft', name: 'Updraft', status: 'active', when: '[yr]–', part: 'Product engineer', scope: 'mobile app and releases', caseStudy: true,
    line: 'UK fintech app with 1M+ members, FCA-regulated. 50 screens in one week, straight from their Figma design system.',
    confirm: 'Updraft: start year' },
  { slug: 'servx24', name: 'ServX24', status: 'shipped', when: '[yr]', part: 'Mobile engineer, end to end', scope: 'built the app on their backend (89 of 97 commits)',
    line: 'Cab app for a corporate fleet ERP: employees book rides, drivers run trips, live map tracking, SOS and trip sharing. A working app on their real backend 1 day after the project started.',
    confirm: 'ServX24: year; role title wording' },
  { slug: 'fanfliq', name: 'FanFliQ', status: 'live', when: '2024–26', part: 'Founder & CTO', scope: 'led a 4-person team across backend, apps and web',
    line: 'Music streaming platform for independent artists, with in-house DRM, paid access, and LLM-powered insights on fan engagement. Idea to first paying user in 21 days.',
    link: { href: 'https://play.google.com/store/apps/details?id=app.fliqmedia.fanfliq', label: 'Google Play' } },
  { slug: 'altcloud', name: 'AltCloud', status: 'live', when: '[yr]', part: 'Founder & tech lead', scope: 'built the whole product',
    line: 'Analyses AWS usage with AI, finds hidden savings and suggests migrations to cheaper alternatives. 10 founders use it for their startups. React, Node.js, Postgres, AWS.',
    confirm: 'AltCloud: year, link' },
  { slug: 'whatsapp-bot', name: 'WhatsApp support assistant', status: 'oss', when: '[yr]', part: 'Tech lead',
    line: 'WhatsApp support bot on Twilio, OpenAI and Pinecone, configured with JSON: flows, FAQs and API calls. Built for a real-estate client, then open-sourced.',
    confirm: 'WhatsApp assistant: year, repo link' },
  { slug: 'eazyemailer', name: 'EazyEmailer', status: 'live', when: '[yr]', part: 'Founder & tech lead',
    line: 'Self-hosted bulk email with campaign management: up to 500,000 emails a month for about $5 on AWS SES. Next.js, Docker.',
    link: { href: 'https://eazyemailer.com', label: 'eazyemailer.com' }, confirm: 'EazyEmailer: year' },
  { slug: 'chip-copilot', name: 'Chip-design copilot', status: 'done', when: '2023–24', part: 'Lead engineer', scope: 'built the pilot', confirm: 'Chip copilot: role title wording',
    line: 'Procurement and chip-design copilot pilot for an Indian chip procurement and manufacturing company.' },
  { slug: 'eqaro', name: 'Eqaro Guarantees', status: 'shipped', when: '2022–25', part: 'Senior engineer & tech lead (via WeDigIT)', scope: 'architected the backend: auth, KYC, underwriting, audit, claims', caseStudy: true,
    line: 'Rental guarantee platform for tenants and landlords. Moved a fragile monolith to modular services and ran it through 5× growth with zero downtime. Also built LLM KYC checks, a WhatsApp agent and an AI claims platform.' },
  { slug: 'wedigit', name: 'WeDigIT', status: 'done', when: '2022–25', part: 'Founder & fractional CTO', scope: 'architecture, deployments and dev practice for each client',
    line: 'Consultancy building MVPs and SaaS for fintech, AI and real-estate startups: Node.js and AWS backends, AI compliance tools, OCR document processing. Six-figure revenue, 10+ production apps.' },
  { slug: 'goalteller', name: 'GoalTeller', status: 'done', when: '2021–22', part: 'Founding engineer & tech lead', scope: 'architecture, frontend, CI/CD; releases from every 2 weeks to every 2 days',
    line: 'Fintech startup. Financial algorithms under a proper test suite, payment SDK integrations, and an investor-ready MVP on a tight deadline.' },
  { slug: 'kargo', name: 'Kargo Technologies', status: 'done', when: '2021', part: 'Contract frontend engineer',
    line: 'React internal tools for logistics and cargo management, a shared UI library used across teams, and GraphQL data fetching.' },
  { slug: 'emtropy', name: 'Emtropy Labs', status: 'acquired', when: '2019–20', part: 'Frontend developer',
    line: 'Customer-support analytics, acquired by SupportLogic. Built the ratings dashboard, speech-to-text and NLP pipelines on AWS, and a data-labelling platform on SageMaker.' },
  { slug: 'earlyapp', name: 'EarLyApp', status: 'archived', when: '2018–19', part: 'Android lead',
    line: 'Podcasting app for studio-quality recording and streaming. I tuned the audio pipeline for low latency.' },
  { slug: 'ojam', name: 'oJam (WeJammin)', status: 'retired', when: '2016–18', part: 'Founding engineer & co-founder', scope: 'all of the tech, backend to mobile, plus audio processing in Python',
    line: 'Music collaboration app: record a cover, add sound effects, share it with other musicians. 138,000+ installs on Google Play.',
    confirm: 'oJam and WeJammin treated as the same product (WeJammin the company, oJam the app)' },
  { slug: 'neurongym', name: 'NeuronGym (Edlogiq)', status: 'archived', when: '2015', part: 'Backend & Android developer',
    line: 'Android app. I built its server on Parse, then moved it to Node.js and MongoDB.', confirm: 'NeuronGym: one-line description' },
  { slug: 'freelance', name: 'Freelance', status: 'done', when: '2014–17', part: 'Consultant',
    line: 'Mobile apps and cloud backends for early-stage startups around the world: 10+ MVPs.' },
  { slug: 'plainsight', name: 'Plainsight', status: 'tbc', when: '[yr]', part: 'Designed and built it', scope: 'agent, data mapping, PII layer, integrations',
    line: 'AI analyst agent for MongoDB that works with your context. It maps your data to the business terms people actually use, so questions query the right fields. A built-in AI layer keeps PII out of answers. Ask from Slack, set up recurring reports, and connect your code so answers match how the system really works. Built in Python.',
    confirm: 'Plainsight: year, status, link' },
];
export const PROJECTS: Project[] = LIST.map((p, i) => ({ ...p, no: String(LIST.length - i).padStart(3, '0') }));
const by = (slugs: string[]) => slugs.map((s) => PROJECTS.find((p) => p.slug === s)!).filter(Boolean);
// Jobs and companies, newest first; tash leads as the highlight.
export const EXPERIENCE = by(['tash', 'updraft', 'pipr', 'fanfliq', 'servx24', 'chip-copilot', 'eqaro', 'wedigit', 'goalteller', 'kargo', 'emtropy', 'earlyapp', 'ojam', 'neurongym', 'freelance']);
// Things I design and build myself.
export const SIDE = by(['nexus', 'plainsight', 'halo', 'reliability', 'altcloud', 'eazyemailer', 'whatsapp-bot']);
export const HIGHLIGHT = 'tash';

// Nexus loop, as Proshanto wrote it.
export const NEXUS_LOOP = [
  ['triage', 'Triage the problem.'],
  ['reproduce', 'Reproduce the bug.'],
  ['plan', 'Plan the fix in plain language. Ask the right person if design or details are missing.'],
  ['fix', 'Fix it in an isolated environment.'],
  ['test', 'Test it, with before and after screenshots.'],
  ['review', 'Review the change with a second agent.'],
  ['ship', 'Ship after the owner approves, through staging or as a hotfix.'],
  ['confirm', 'Confirm the error has stopped in production. Reopen if it comes back.'],
] as const;
