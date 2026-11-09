// Company facts. Every `null` is a placeholder the owner must fill in; the UI renders it as a visible
// placeholder instead of inventing a value.
const address = {
  streetAddress: 'Športová 542/5',
  postalCode: '922 21',
  addressLocality: 'Moravany nad Váhom',
  addressCountry: 'SK',
};

export const site = {
  name: 'Kurogan',
  legalName: 'Cerny Systems s. r. o.',
  founder: {
    name: 'Matej Černý',
    linkedin: 'https://linkedin.com/in/cernymatej',
    photo: '/matej-cerny.jpg' as string | null,
  },
  url: 'https://kurogan.com',
  address,
  areaServed: ['SK', 'CZ', 'AT', 'DE', 'CH'],
  seat: `${address.streetAddress}, ${address.postalCode} ${address.addressLocality}`,
  ico: '57816662',
  dic: '2123317262',
  register: 'Obchodný register Okresného súdu Trnava, oddiel Sro, vložka č. 64563/T',
  email: 'info@kurogan.com',
  calLink: 'https://cal.com/matej-cerny-3qdxg3/30min',
  contactEndpoint: '/api/contact', // src/worker.ts emails the contact form
  cfBeaconToken: null as string | null, // Cloudflare Web Analytics token (cookieless)
  socials: [] as { label: string; href: string }[],
};

export const services = [
  'audit',
  'prevzatie',
  'refaktor',
  'platforma',
  'eshop',
  'integracia',
  'automatizacia',
  'ai-integracia',
  'ai-skolenie',
  'podpora',
] as const;
export type Service = (typeof services)[number];
