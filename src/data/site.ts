// Single source for contact details and links.
export const SITE = {
  tagline: 'I build software that has to keep working after the demo.',
  name: 'Prosofts',
  person: 'Proshanto Gupta',
  url: 'https://prosofts.dev',
  email: 'hello@prosofts.dev', // TODO CONFIRM: mailbox hello@prosofts.dev exists and is monitored
  cal: 'https://cal.com/prosofts/intro', // TODO CONFIRM: Cal.com booking link (placeholder)
  linkedin: 'https://www.linkedin.com/in/proshantogupta', // TODO CONFIRM: LinkedIn URL
  x: 'https://x.com/proguptaX', // TODO CONFIRM: X handle @proguptaX
  github: 'https://github.com/prosofts', // TODO CONFIRM: GitHub URL
  description:
    'Proshanto Gupta, independent senior engineer in Bengaluru. Mobile apps, backends and AI agents for US and UK startups. From vibe-coded to production-ready.',
};

// Posts are drafts until Proshanto signs them off. While true, drafts are listed
// (with a "draft" label) so the site can be reviewed end to end.
export const SHOW_DRAFTS = true; // TODO CONFIRM: set to false at launch, or flip draft:false on approved posts
