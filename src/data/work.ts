// Only facts supplied by Proshanto. Unknowns are marked TODO CONFIRM and shown as [blanks].
export type Status = 'active' | 'pilot' | 'building' | 'live' | 'shipped' | 'done' | 'retired' | 'tbc';
export interface Project {
  slug: string;
  no: string;
  name: string;
  line: string;
  when: string;
  part: string;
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
  { slug: 'nexus', name: 'Nexus', status: 'active', when: '[yr]', part: 'founder', caseStudy: true,
    line: 'Self-maintaining software. An AI maintenance team that notices production problems, fixes them, proves the fix, and ships it after a human approves.',
    confirm: 'Nexus: start year, public link' },
  { slug: 'halo', name: 'Project Halo', status: 'pilot', when: '[yr]', part: 'founder',
    line: 'AI agents that test mobile apps 24/7 on real devices, check UI against Figma, trace crashes to root cause and send fix PRs that senior engineers verify.',
    confirm: 'Halo: year, link' },
  { slug: 'reliability', name: 'Agent Reliability Platform', status: 'building', when: '[yr]', part: 'founder',
    line: "Rules enforced in the request path, fact checks, a teach loop, evals, simulation and a replay gate. Built from lessons running Pipr's agents.",
    confirm: 'Reliability platform: year' },
  { slug: 'tash', name: 'tash', status: 'shipped', when: '2026', part: 'built the app', caseStudy: true,
    line: 'US investing app (YC S26). From first designs to the App Store before Demo Day.',
    confirm: 'tash: permission to name, role title, link' },
  { slug: 'yc-exchange', name: 'YC exchange app', status: 'shipped', when: '[yr]', part: 'design + build, end to end',
    line: 'An exchange where customers own fractions of vaulted assets, for a Y Combinator startup (name withheld). The founders kept my redesign over their own; the investor portal shipped in 4 days.',
    confirm: 'YC exchange app: is this the same company as tash? If so, merge the two entries' },
  { slug: 'pipr', name: 'Pipr', status: 'live', when: '[yr]–', part: 'co-founder, CTO', caseStudy: true,
    line: 'AI workspace that helps D2C brands answer customers on Instagram and WhatsApp and turn chats into sales.',
    link: { href: 'https://heypipr.com', label: 'heypipr.com' }, confirm: 'Pipr: start year' },
  { slug: 'servx24', name: 'ServX24', status: 'shipped', when: '[yr]', part: 'built the mobile app',
    line: 'Cab app for a corporate fleet ERP: employees book rides, drivers run trips, live map tracking, SOS and trip sharing. A working app on their real backend 1 day after the project started.',
    confirm: 'ServX24: year' },
  { slug: 'updraft', name: 'Updraft', status: 'live', when: '[yr]', part: 'mobile app & releases', caseStudy: true,
    line: 'UK fintech app with 1M+ members, FCA-regulated. 50 screens in one week, straight from their Figma design system.',
    confirm: 'Updraft: year, and status (live site says past work; brief said you still build and run it)' },
  { slug: 'fanfliq', name: 'FanFliQ', status: 'live', when: '[yr]', part: 'founding engineer',
    line: 'A fan app and an artist app for independent musicians. Exclusive music and video, paid access. Idea to first paying user in 21 days.',
    link: { href: 'https://play.google.com/store/apps/details?id=app.fliqmedia.fanfliq', label: 'Google Play' }, confirm: 'FanFliQ: year' },
  { slug: 'eqaro', name: 'Eqaro', status: 'shipped', when: '[yr]', part: 'backend + AI systems', caseStudy: true,
    line: 'Rental bond company. Ran the backend through 5× growth with zero downtime. Built LLM KYC, a WhatsApp agent and an AI claims platform.',
    confirm: 'Eqaro: year' },
  { slug: 'goalteller', name: 'GoalTeller', status: 'done', when: '[yr]', part: 'first engineer',
    line: 'Fintech. Cut the release cycle from every 2 weeks to every 2 days.', confirm: 'GoalTeller: year, one-line description' },
  { slug: 'chip-copilot', name: 'Chip-design copilot', status: 'done', when: '2023–24', part: 'built the pilot',
    line: 'Procurement and chip-design copilot pilot for an Indian chip procurement and manufacturing company.' },
  { slug: 'plainsight', name: 'Plainsight', status: 'tbc', when: '[yr]', part: 'built',
    line: '[one line]. Built in Python.', confirm: 'Plainsight: one-liner, year, status, link' },
  { slug: 'eazyemailer', name: 'EazyEmailer', status: 'tbc', when: '[yr]', part: 'built',
    line: '[one line]', link: { href: 'https://eazyemailer.com', label: 'eazyemailer.com' }, confirm: 'EazyEmailer: one-liner, year, status' },
  { slug: 'wedigit', name: 'WeDigIT', status: 'done', when: '[yr]', part: 'founder & CTO',
    line: 'Tech consultancy.', confirm: 'WeDigIT: years, one more line' },
  { slug: 'wejammin', name: 'WeJammin', status: 'retired', when: '[yr]', part: 'only engineer',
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
