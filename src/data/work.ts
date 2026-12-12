// Only facts supplied by Proshanto. Unknowns are marked TODO CONFIRM and shown as [blanks].
export type Status = 'active' | 'pilot' | 'building' | 'live' | 'shipped' | 'done' | 'retired' | 'tbc';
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
  active: 'r', pilot: 'r', building: 'r', live: 'b', shipped: 'b', done: 'k', retired: 'k', tbc: 'k',
};

// newest first
// newest first; entry numbers are assigned from this order
const LIST: Omit<Project, 'no'>[] = [
  { slug: 'nexus', name: 'Nexus', status: 'active', when: '[yr]', part: 'Founder & architect', scope: 'architecture, agents, runner and product', caseStudy: true,
    line: 'Self-maintaining software. An AI maintenance team that notices production problems, fixes them, proves the fix, and ships it after a human approves.',
    confirm: 'Nexus: start year, public link; role title wording' },
  { slug: 'halo', name: 'Project Halo', status: 'pilot', when: '[yr]', part: 'Founder & architect', scope: 'agents and product',
    line: 'AI agents that test mobile apps 24/7 on real devices, check UI against Figma, trace crashes to root cause and send fix PRs that senior engineers verify.',
    confirm: 'Halo: year, link; role title wording' },
  { slug: 'reliability', name: 'Agent Reliability Platform', status: 'building', when: '[yr]', part: 'Founder & architect', scope: 'design and build',
    line: "Rules enforced in the request path, fact checks, a teach loop, evals, simulation and a replay gate. Built from lessons running Pipr's agents.",
    confirm: 'Reliability platform: year; role title wording' },
  { slug: 'tash', name: 'tash', status: 'shipped', when: '2026', part: 'Lead engineer', scope: 'the app, plus brokerage and payments integrations', caseStudy: true,
    line: 'US investing app (YC S26). From first designs to the App Store before Demo Day.',
    confirm: 'tash: permission to name, role title, link; role title wording' },
  { slug: 'yc-exchange', name: 'YC exchange app', status: 'shipped', when: '[yr]', part: 'Lead engineer', scope: 'design, app and backend, end to end',
    line: 'An exchange where customers own fractions of vaulted assets, for a Y Combinator startup (name withheld). The founders kept my redesign over their own; the investor portal shipped in 4 days.',
    confirm: 'YC exchange app: is this the same company as tash? If so, merge the two entries; role title wording' },
  { slug: 'pipr', name: 'Pipr', status: 'live', when: '[yr]–', part: 'Co-founder & CTO', scope: 'architecture, AI agents, engineering', caseStudy: true,
    line: 'AI workspace that helps D2C brands answer customers on Instagram and WhatsApp and turn chats into sales.',
    link: { href: 'https://heypipr.com', label: 'heypipr.com' }, confirm: 'Pipr: start year' },
  { slug: 'servx24', name: 'ServX24', status: 'shipped', when: '[yr]', part: 'Mobile engineer, end to end', scope: 'built the app on their backend (89 of 97 commits)',
    line: 'Cab app for a corporate fleet ERP: employees book rides, drivers run trips, live map tracking, SOS and trip sharing. A working app on their real backend 1 day after the project started.',
    confirm: 'ServX24: year; role title wording' },
  { slug: 'updraft', name: 'Updraft', status: 'live', when: '[yr]', part: 'Mobile engineer', scope: 'app screens and releases', caseStudy: true,
    line: 'UK fintech app with 1M+ members, FCA-regulated. 50 screens in one week, straight from their Figma design system.',
    confirm: 'Updraft: year, and status (live site says past work; brief said you still build and run it); role title wording' },
  { slug: 'fanfliq', name: 'FanFliQ', status: 'live', when: '[yr]', part: 'Founding engineer', scope: 'both apps, backend and analytics',
    line: 'A fan app and an artist app for independent musicians. Exclusive music and video, paid access. Idea to first paying user in 21 days.',
    link: { href: 'https://play.google.com/store/apps/details?id=app.fliqmedia.fanfliq', label: 'Google Play' }, confirm: 'FanFliQ: year' },
  { slug: 'eqaro', name: 'Eqaro', status: 'shipped', when: '[yr]', part: 'Owned the backend', scope: '5× growth, zero downtime; also built the AI systems', caseStudy: true,
    line: 'Rental bond company. LLM KYC verification, a WhatsApp agent for property recommendations and claims, and an AI claims platform.',
    confirm: 'Eqaro: year; role title wording' },
  { slug: 'goalteller', name: 'GoalTeller', status: 'done', when: '[yr]', part: 'First engineer', scope: 'cut releases from every 2 weeks to every 2 days',
    line: 'Fintech startup.', confirm: 'GoalTeller: year, one-line description' },
  { slug: 'chip-copilot', name: 'Chip-design copilot', status: 'done', when: '2023–24', part: 'Lead engineer', scope: 'built the pilot', confirm: 'Chip copilot: role title wording',
    line: 'Procurement and chip-design copilot pilot for an Indian chip procurement and manufacturing company.' },
  { slug: 'plainsight', name: 'Plainsight', status: 'tbc', when: '[yr]', part: 'Built it',
    line: '[one line]. Built in Python.', confirm: 'Plainsight: one-liner, year, status, link' },
  { slug: 'eazyemailer', name: 'EazyEmailer', status: 'tbc', when: '[yr]', part: 'Built it',
    line: '[one line]', link: { href: 'https://eazyemailer.com', label: 'eazyemailer.com' }, confirm: 'EazyEmailer: one-liner, year, status' },
  { slug: 'wedigit', name: 'WeDigIT', status: 'done', when: '[yr]', part: 'Founder & CTO', scope: 'ran the tech consultancy',
    line: 'Tech consultancy.', confirm: 'WeDigIT: years, one more line' },
  { slug: 'wejammin', name: 'WeJammin', status: 'retired', when: '[yr]', part: 'Only engineer', scope: 'all of the tech, including audio generation in Python',
    line: 'Music video app with audio generation and media mixing in Python. 138,000+ installs on Google Play.',
    confirm: 'WeJammin: year' },
];
export const PROJECTS: Project[] = LIST.map((p, i) => ({ ...p, no: String(LIST.length - i).padStart(3, '0') }));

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
