// Only facts from the build spec, section 5. Anything else is marked TODO CONFIRM.
export type Kind = 'app' | 'agent' | 'automation' | 'platform' | 'tool';
export interface WorkItem {
  slug: string;
  name: string;
  status?: string;
  tags: Kind[];
  line: string;
  role: string;
  facts: string[];
  stack: string[];
  link?: { href: string; label: string };
  caseStudy?: boolean;
  confirm?: string; // note for TODO_CONFIRM.md (rendered as an HTML comment)
}

export const FILTERS: ('all' | Kind)[] = ['all', 'app', 'agent', 'automation', 'platform', 'tool'];

export const WORK: WorkItem[] = [
  {
    slug: 'pipr', name: 'Pipr', tags: ['agent', 'platform'],
    line: 'AI workspace that helps D2C brands answer customers on Instagram and WhatsApp and turn chats into sales.',
    role: 'Co-founder & CTO',
    facts: ['AI agents in production', 'Vector search with Pinecone and MongoDB'],
    stack: ['AI agents', 'Pinecone', 'MongoDB'],
    link: { href: 'https://heypipr.com', label: 'heypipr.com' }, caseStudy: true,
  },
  {
    slug: 'tash', name: 'tash', status: 'YC S26', tags: ['app'],
    line: 'US investing app, from first designs to the App Store before Demo Day.',
    role: 'Engineer, built the app',
    facts: ['Brokerage and payments integrations (North Capital, Coinflow)'],
    stack: ['React Native', 'Expo'],
    caseStudy: true,
    confirm: 'tash: role title, permission to name, OK to mention North Capital/Coinflow, public link, stack tags',
  },
  {
    slug: 'updraft', name: 'Updraft', tags: ['app'],
    line: 'UK fintech app used by 1M+ people.',
    role: 'Built and run the mobile app and releases',
    facts: ['1M+ users'],
    stack: ['React Native'],
    caseStudy: true,
    confirm: 'Updraft: public link and stack tags',
  },
  {
    slug: 'eqaro', name: 'Eqaro', tags: ['agent', 'automation'],
    line: 'Rental bond company. LLM-based KYC verification, a WhatsApp agent for property recommendations and claims, and an AI claims platform replacing spreadsheets, inboxes and WhatsApp threads.',
    role: 'Built the AI systems',
    facts: ['LLM KYC verification', 'WhatsApp agent', 'AI claims platform'],
    stack: ['LLMs', 'WhatsApp'],
    caseStudy: true,
    confirm: 'Eqaro: permission to name, public link',
  },
  {
    slug: 'halo', name: 'Project Halo', status: 'building', tags: ['tool', 'agent'],
    line: 'AI agents that test mobile apps 24/7 on real devices, check UI against Figma, trace crashes to root cause and send fix PRs that senior engineers verify.',
    role: 'Founder',
    facts: ['Status: in pilot'],
    stack: ['AI agents', 'Figma', 'Real devices'],
    confirm: 'Project Halo: public link',
  },
  {
    slug: 'reliability', name: 'Agent Reliability Platform', status: 'building', tags: ['platform', 'agent'],
    line: "Rules enforced in the request path, fact checks, a teach loop, evals, simulation and a replay gate. Built from lessons running Pipr's agents.",
    role: 'Founder',
    facts: ['Status: building'],
    stack: ['Evals', 'Simulation', 'Replay'],
  },
  {
    slug: 'wejammin', name: 'WeJammin', tags: ['app'],
    line: 'Music and video app with audio generation and media mixing in Python. 138,000+ installs before it came off the Play Store.',
    role: 'Built solo',
    facts: ['138K+ installs (Google Play Console)'],
    stack: ['Android', 'Python'],
  },
  {
    slug: 'chip-copilot', name: 'Procurement & chip-design copilot', tags: ['agent'],
    line: 'Pilot copilot for an Indian chip procurement and manufacturing company (2023–24).',
    role: 'Built the pilot',
    facts: [],
    stack: ['LLMs'],
  },
  {
    slug: 'eazyemailer', name: 'EazyEmailer', tags: ['tool'],
    line: '[one-liner to come]',
    role: 'Built',
    facts: [],
    stack: [],
    link: { href: 'https://eazyemailer.com', label: 'eazyemailer.com' },
    confirm: 'EazyEmailer: one-liner and stack',
  },
  {
    slug: 'plainsight', name: 'Plainsight', tags: ['tool'],
    line: '[one-liner to come]. Built in Python.',
    role: 'Built',
    facts: [],
    stack: ['Python'],
    confirm: 'Plainsight: one-liner and link',
  },
];
