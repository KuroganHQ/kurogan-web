// Company facts. Every `null` is a placeholder the owner must fill in; the UI renders it as a visible
// placeholder instead of inventing a value.
export const site = {
  name: 'Kurogan',
  legalName: 'Cerny Systems s. r. o.',
  url: 'https://kurogan.com',
  seat: 'Športová 542/5, 922 21 Moravany nad Váhom',
  ico: '57816662',
  dic: '2123317262',
  register: 'Obchodný register Okresného súdu Trnava, oddiel Sro, vložka č. 64563/T',
  email: 'info@kurogan.com',
  calLink: 'https://cal.com/matej-cerny-3qdxg3/30min',
  contactEndpoint: 'https://contact.kurogan.com/', // Cloudflare Worker in worker/ that emails the contact form
  cfBeaconToken: null as string | null, // Cloudflare Web Analytics token (cookieless)
  socials: [] as { label: string; href: string }[],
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
