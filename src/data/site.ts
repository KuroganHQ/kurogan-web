// Company facts. Every `null` is a placeholder the owner must fill in; the UI renders it as a visible
// placeholder instead of inventing a value.
export const site = {
  name: 'Kurogan',
  legalName: 'Cerny Systems s.r.o.',
  url: 'https://kurogan.sk',
  enUrl: 'https://kurogan.sk/en/',
  seat: null as string | null,
  ico: null as string | null,
  dic: null as string | null,
  icDph: null as string | null,
  register: null as string | null, // "Obchodný register Mestského súdu …, oddiel Sro, vložka č. …"
  email: null as string | null,
  calLink: null as string | null, // Cal.com booking URL for the 30 min call
  contactEndpoint: null as string | null, // Cloudflare Worker URL that receives the contact form
  cfBeaconToken: null as string | null, // Cloudflare Web Analytics token (cookieless)
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/kurogan' },
    { label: 'GitHub', href: 'https://github.com/kuroganhq' },
    { label: 'Instagram', href: 'https://www.instagram.com/kuroganhq' },
    { label: 'X', href: 'https://x.com/kuroganhq' },
  ],
};

export const services = [
  'audit',
  'refaktor',
  'platforma',
  'integracia',
  'automatizacia',
  'ai-integracia',
  'ai-skolenie',
  'podpora',
] as const;
export type Service = (typeof services)[number];
