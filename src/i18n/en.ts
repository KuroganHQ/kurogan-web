import type { Dict } from './sk';

export const en: Dict = {
  lang: 'en',
  locale: 'en-GB',
  ogLocale: 'en_GB',
  routes: {
    home: '/',
    studies: '/case-studies/',
    blog: '/blog/',
    services: '/services/',
    privacy: '/privacy/',
    accessibility: '/accessibility/',
  },
  meta: {
    title: 'Kurogan | Fixes and new features for your existing software',
    description:
      'We take over your existing software on any stack, fix bugs and add features without a rewrite from scratch. Bug response within 30 minutes, 24/7.',
  },
  ui: {
    skip: 'Skip to content',
    theme: 'Dark mode',
    menu: 'Menu',
    close: 'Close',
    navLabel: 'Main navigation',
    langSwitch: { label: 'SK', aria: 'Slovenská verzia' },
    cta: 'Describe your problem',
    home: 'Home',
    placeholder: 'Not published',
    draftBanner: 'Draft. This content is not published and will not appear in production.',
    backHome: 'Back to the homepage',
  },
  nav: [
    { label: 'Services', href: '/#services' },
    { label: 'How we work', href: '/#how-we-work' },
    { label: 'Case studies', href: '/case-studies/' },
    { label: 'Blog', href: '/blog/' },
  ],
  hero: {
    title: ['Broken in the morning.', 'Fixed by the afternoon.'],
    sub: 'Kurogan fixes, connects and builds business systems. We respond to reported bugs within 30 minutes, 24/7. And you always see what we are working on.',
    secondary: 'How we work',
    footnote: 'For systems we maintain. Timing depends on scope and inputs.',
    ticket: {
      label: 'If you reported a bug right now',
      reported: 'Reported now',
      by: 'response no later than',
      note: 'Nights and weekends too.',
    },
  },
  rule: {
    label: 'Timeline of our promises, from a reported bug to a first product version',
    now: 'now',
    ticks: [
      { minutes: 60, label: '1 h' },
      { minutes: 1440, label: '1 day' },
      { minutes: 10080, label: '1 week' },
    ],
    live: (now: string, deadline: string) => `It is ${now}. A bug reported now gets a response by ${deadline}.`,
    liveStatic: 'A bug reported now gets a response within 30 minutes.',
    appliesTo: 'Applies to',
    foreign: 'For a system we did not build: an audit first, then these times.',
    promises: [
      {
        minutes: 30,
        pre: 'within',
        value: '30 min',
        tag: '24/7',
        label: 'response to a reported bug',
        appliesTo: 'systems we maintain',
        condition: 'We pick up a reported bug right away and start the analysis, at night and on weekends too.',
      },
      {
        minutes: 240,
        pre: 'within',
        value: 'hours',
        label: 'fix for a critical bug',
        appliesTo: 'systems we built or maintain',
        condition:
          'A critical bug in production, 24/7, as agreed in the SLA. A person reviews every fix before it ships.',
      },
      {
        minutes: 2880,
        pre: 'in',
        value: '2 days',
        label: 'most new features',
        appliesTo: 'a system we know',
        condition: 'We split a bigger feature. The first usable part ships within 2 days.',
      },
      {
        minutes: 20160,
        pre: 'in',
        value: '2 weeks',
        label: 'first usable product version',
        appliesTo: 'MVP',
        condition: 'Fixed time, flexible scope. We design the MVP to fit into 2 weeks.',
      },
    ],
  },
  pain: {
    title: 'Sound familiar?',
    items: [
      [
        'You report a bug and your vendor schedules it for the next sprint.',
        'Meanwhile your customers run into it every day.',
      ],
      ['A bug on Friday evening means a ruined weekend.', 'Your vendor gets back to you on Monday.'],
      ['You do not know what your vendor is working on.', 'You find out when you ask. The invoice arrives anyway.'],
      ['Nobody knows how the old system works any more.', 'Every change breaks something, so nothing gets changed.'],
      [
        'People retype data from one system into another.',
        'Hours every week, with typos someone has to hunt down later.',
      ],
      [
        'The whole company runs on a spreadsheet you are afraid to touch.',
        'One person understands it. When they are on holiday, everyone waits.',
      ],
      [
        'The quote for your new product says six months and six figures.',
        'And you still do not know if customers want it.',
      ],
      [
        'Leadership wants AI, the team does not know where to start.',
        'And nobody wants to send company data into the unknown.',
      ],
      [
        'You do not know if your system is secure or who has access to what.',
        'NIS2 may apply to you and nobody has checked.',
      ],
    ],
    close:
      'If you nodded even once, get in touch. In 30 minutes we will tell you what to do about it and what it costs.',
  },
  kumiba: {
    title: 'Always know where things stand.',
    intro: 'Every client gets access to Kumiba, our client system.',
    points: [
      ['Report a bug or request a feature directly.', 'No emails, calls or “I will forward it to a colleague”.'],
      ['See the status of every request.', 'What is new, what is in progress, what is done and deployed.'],
      ['Know what we are working on right now.', 'No need to ask how it is going.'],
    ],
    states: ['New', 'In progress', 'Done', 'Deployed'],
    statesLabel: 'The path of a request in Kumiba',
    close: 'No waiting for a status meeting. Open Kumiba and you know.',
    zoom: 'Enlarge screenshot',
    viewsLabel: 'Kumiba views',
    views: [
      {
        tab: 'Overview',
        alt: 'Kumiba client overview: an open invoice, a request waiting for the client and three projects with progress and status.',
      },
      {
        tab: 'Project',
        alt: 'Kumiba project board: milestones and requests in the columns New, In progress, Done and Deployed.',
      },
      {
        tab: 'Report',
        alt: 'Kumiba monthly delivery report: what was delivered in October, by project, and what is still in progress.',
      },
    ],
  },
  services: {
    title: 'What we do',
    columns: ['Situation', 'What we do', 'What you get'],
    studies: (n: number) => (n === 1 ? '1 case study' : `Case studies (${n})`),
    items: {
      audit: {
        name: 'System audit',
        situation:
          'You do not know what state your system is in, where the security holes are or what it costs to run.',
        action: 'We go through the code, infrastructure, access and processes.',
        outcome:
          'A list of risks ranked by impact, an estimate of what fixing them costs and a plan for what to tackle first.',
      },
      prevzatie: {
        name: 'Software takeover',
        situation: 'The developer or vendor who built the system is gone, and nobody else knows it.',
        action: 'We go through the code on any stack, take over access and deployment, and fill in what is missing.',
        outcome: 'A system that keeps running and can change again, without a rewrite from scratch.',
      },
      refaktor: {
        name: 'Refactoring and modernisation',
        situation: 'The old system works, but every change takes weeks and breaks something.',
        action:
          'We cover it with tests and change it piece by piece, without a rewrite from scratch and without downtime.',
        outcome: 'A system you can safely change again.',
      },
      platforma: {
        name: 'Platforms and internal tools',
        situation: 'The company runs on spreadsheets, email and the memory of a few people.',
        action: 'We build a tool around your exact process: orders, stock, a client portal, an admin.',
        outcome: 'An app your team uses every day, and code that belongs to you.',
      },
      eshop: {
        name: 'E-commerce development',
        situation:
          'You need an online shop, or yours has outgrown its template, and it has to work with your stock, POS and invoicing.',
        action: 'We build it on WooCommerce, Shopify or to measure, connected to your systems from the first order.',
        outcome: 'A shop that sells without anyone retyping orders, and code and data that belong to you.',
      },
      integracia: {
        name: 'System integrations',
        situation: 'Your CRM, invoicing, online shop and warehouse do not know about each other.',
        action: 'We connect them so data is entered once and holds true everywhere.',
        outcome: 'One source of truth instead of three spreadsheets.',
      },
      automatizacia: {
        name: 'Automation',
        situation: 'People do something by hand that repeats every day.',
        action: 'We automate it: reports, invoices, notifications, processing of emails and documents.',
        outcome: 'Hours back every week and fewer retyping errors.',
      },
      'ai-integracia': {
        name: 'AI integrations',
        situation: 'AI makes sense where it saves time on a specific task, not as a chatbot on your website for show.',
        action:
          'We put it into your processes: sorting enquiries, answers from your documents, invoice processing, a phone receptionist.',
        outcome: 'AI in the processes where it saves time. Your data stays under control and in the EU.',
      },
      'ai-skolenie': {
        name: 'AI training for teams',
        situation: 'Your team has ChatGPT or Claude and does not use it, or uses it badly.',
        action: 'We run a workshop on your real tasks, not a general lecture.',
        outcome: 'Your team leaves with working routines and tools it keeps.',
      },
      podpora: {
        name: 'Support and fixes',
        situation: 'The system has to run and a bug cannot wait a week.',
        action: 'We take over operations, monitoring and fixes.',
        outcome: 'Critical bugs handled within hours of being reported.',
      },
    },
  },
  serviceIndex: {
    title: 'Services',
    description:
      'Software maintenance and takeover, modernisation without a rewrite, system integration, automation and more: what Kurogan does for small and mid-size companies.',
    intro: 'Each service starts from a problem you already have. Pick the one closest to yours.',
    all: 'All services',
    summary: 'Summary on the homepage',
  },
  servicePage: {
    crumbs: 'Breadcrumb',
    posts: 'Related articles',
  },
  why: {
    title: 'Why we can be this fast',
    items: [
      ['A senior works on your project directly.', 'No account manager, no hand-off to a junior.'],
      [
        'An AI agent watches your system 24/7.',
        'It picks up a reported bug within minutes, finds the cause and prepares a fix. A person reviews it before it ships.',
      ],
      ['Your request goes straight to a developer.', 'You file it in Kumiba and it does not wait in somebody’s inbox.'],
      ['You talk directly to the person writing the code.', 'A question does not wait for the next status meeting.'],
      ['We use AI to write code, not as a slogan.', 'It makes us faster.'],
      ['Automated tests and deployment.', 'A fix reaches production in minutes, not after the weekly release.'],
      [
        'Small steps.',
        'We split a big thing into parts that ship in a few days. You see a working version right away, not after three months.',
      ],
    ],
  },
  founder: {
    title: 'Who you will talk to',
    lead: "I'm Matej, founder of Kurogan. Before I write any code, I want to understand how your company works.",
    text: [
      "For years I built software at agencies and for their clients. Projects rarely failed because of the code. They failed because of everything around it: a request sat in someone's inbox for a week, the client had no idea where things stood, and a finished fix waited for the next release. I started Kurogan so it works differently: your request goes straight to the person doing it, you see its status in Kumiba, and a fix ships as soon as it's done.",
      'Most of the work often happens before the first line of code. On a time-and-attendance module for a large company, writing the code was not the hard part. The hard part was working out exactly how Slovak labour law treats breaks, rest periods and night work. We wrote out hundreds of concrete situations, and each one is now an automated test. When a rule changes, we see right away what needs to change.',
    ],
    facts: [
      ['Experience', 'since 2017; online shops, booking and payment systems, internal applications, AI'],
      ['Code', 'TypeScript, Rust, PHP/Laravel'],
      ['Infrastructure', 'PostgreSQL, Cloudflare, AWS, Docker'],
      ['Languages', 'Slovak, English'],
    ],
    linkedin: 'Matej on LinkedIn',
    photo: 'Photo of Matej Černý',
  },
  start: {
    title: 'How we start',
    steps: [
      ['A free 30 min call', 'You describe the problem, we tell you whether we can solve it.'],
      [
        'An audit or a short analysis',
        'For a system we did not build, we go through it first. You get a plan and a price.',
      ],
      ['Delivery', 'Short rounds, regular demos. You follow the progress in Kumiba.'],
      ['Maintenance', 'If you want, we take over the system and watch it. You file new bugs and features in Kumiba.'],
    ],
  },
  dont: {
    title: 'What we do not do',
    items: [
      ['We will not bring a slide deck about AI strategy.', 'We bring a working system.'],
      ['We will not lock you in.', 'The code, the data and the access are yours.'],
      [
        'We will not promise a deadline we cannot keep.',
        'If the project is bigger, we say so right away and split it into parts.',
      ],
    ],
  },
  references: {
    title: 'References',
    all: 'All case studies',
  },
  faq: {
    title: 'Questions',
    items: [
      [
        'How can you respond within 30 minutes, even at night?',
        'An AI agent watches the systems we maintain 24/7. It picks up a bug reported in Kumiba right away, finds the cause and prepares a fix. A developer reviews and deploys it. The contract (SLA) sets the exact times.',
      ],
      [
        'Does the AI deploy a fix on its own, without review?',
        'No. The agent analyses the bug and prepares a fix; only a person lets it into production, after review and tests.',
      ],
      [
        'How can you fix a bug within hours?',
        'For systems we maintain, we know the code and have automated tests and deployment. We start on a critical bug right away and ship the fix the same day.',
      ],
      ['And for a system you did not build?', 'We go through it in an audit first. After that, the same times apply.'],
      [
        'An MVP in 2 weeks, really?',
        'Yes, because the time is fixed and the scope adapts. Together we choose what the first version must do so you can show it to customers. The rest comes in later rounds. If even the essentials would take longer, we tell you before we start, not at the end.',
      ],
      [
        'What if a feature is bigger than 2 days?',
        'We split it into smaller parts. You get the first usable part within 2 days and the rest follows step by step. You get the date for the whole in advance.',
      ],
      [
        'How do I report a bug or request a feature?',
        'In Kumiba, our client system. You file it directly and see when work starts and when it is done.',
      ],
      ['Who owns the code?', 'You do. Including access and documentation.'],
      [
        'Is AI safe for our data?',
        'We choose models and hosting by how sensitive the data is, including operation in the EU and a data processing agreement.',
      ],
      ['What companies do you work for?', 'Small and mid-size companies in Slovakia, Czechia and the DACH region.'],
    ],
  },
  contact: {
    title: 'What is slowing you down today?',
    text: 'Write us one sentence about the problem. We reply to new enquiries within 24 hours with a proposal for solving it. The 30-minute response, 24/7, applies to systems we maintain: you report their bugs in Kumiba.',
    problem: 'One sentence about the problem',
    problemHint: 'For example: we retype online shop invoices into our accounting by hand.',
    email: 'Work email',
    name: 'Name and company (optional)',
    submit: 'Send description',
    sending: 'Sending…',
    sent: 'Thank you. We will get back to you with a proposal within 24 hours.',
    failed: 'Sending failed. Please try again.',
    notConnected: 'The form is not connected to a Cloudflare Worker yet. Form target to be added.',
    call: 'Prefer a call?',
    callLink: 'Book a free 30 min call',
    callPlaceholder: 'Cal.com link for the 30 min call',
    privacyNote: 'We use your details only to answer your enquiry.',
    mail: 'Prefer email?',
  },
  footer: {
    company: 'Company details',
    name: 'Company',
    authority: 'Supervisory authority',
    authorityName: 'Slovak Trade Inspection (Slovenská obchodná inšpekcia), Bajkalská 21/A, 827 99 Bratislava',
    seat: 'Registered office',
    register: 'Registered',
    ico: 'Company ID (IČO)',
    dic: 'Tax ID (DIČ)',
    email: 'Email',
    privacy: 'Privacy',
    accessibility: 'Accessibility statement',
    legalLabel: 'Legal',
    analytics: 'Analytics without cookies.',
    sitemapLabel: 'Pages',
  },
  studies: {
    title: 'Case studies',
    description:
      'Kurogan case studies: the problem, what we did and the number that changed. Published only with the client’s consent.',
    intro:
      'The problem, what we did and the number that changed. We publish every case study only with the client’s consent.',
    empty:
      'We are writing the first case studies with our clients. Until they are ready, we are happy to talk you through a similar problem on a call.',
    client: 'Client',
    anonymous: 'Anonymised client',
    industry: 'Industry',
    service: 'Service',
    timeline: 'Timeline',
    tech: 'Technologies',
    problem: 'Problem',
    whatWeDid: 'What we did',
    result: 'Result',
    published: 'Published',
    next: 'Next case study',
    relatedService: 'Related service',
    open: 'Open case study',
  },
  blog: {
    title: 'Blog',
    description:
      'Articles about the problems companies have with their systems: security, legacy code, spreadsheets, integrations, MVPs and AI.',
    intro: 'Articles about the problems companies have with their systems. Less about tools, more about the fix.',
    empty: 'The first articles are on their way.',
    published: 'Published',
    updated: 'Updated',
    category: 'Category',
    endTitle: 'Dealing with something similar?',
    endText: 'Write us one sentence about the problem. We reply to new enquiries within 24 hours with a proposal.',
    relatedService: 'Related service',
    relatedStudies: 'Related case studies',
    rss: 'RSS',
    readingTime: (min: number) => `${min} min read`,
  },
  accessibility: {
    title: 'Accessibility statement',
    description:
      'How the Kurogan website is accessible to people with disabilities, how we checked it and where to report a barrier.',
  },
  privacy: {
    title: 'Privacy',
    description: 'How Kurogan (Cerny Systems s. r. o.) processes personal data from the contact form and analytics.',
  },
  notFound: {
    title: 'Off the scale.',
    text: 'This page does not exist. The link is wrong or we moved the page.',
    scale: 'off the scale',
  },
};
