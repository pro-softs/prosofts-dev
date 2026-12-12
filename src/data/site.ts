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
export const SHOW_DRAFTS = true; // TODO CONFIRM: set to false at launch, or flip draft:false on approved posts
