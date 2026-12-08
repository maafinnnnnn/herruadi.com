// Copy for /services, verbatim from SERVICES.md. No em dashes anywhere.
// The page markup and its JSON-LD both read from here so they never drift.
import type { ImageMetadata } from 'astro';
import type { InquiryFormCopy } from './site';
import adibPhoto from '../assets/services/Adib Rosli.png';
import ayceLogo from '../assets/services/ayce-logo.svg';
import bamouLogo from '../assets/services/bamou-logo.svg';
import vantageLogo from '../assets/services/vantage-logo.svg';

export const OFFERS = {
  sprint: 'AI Feature Sprint',
  partner: 'Design Partner',
  diagnosis: 'Service Diagnosis',
  audit: 'Product Audit',
  unsure: 'Not sure yet',
} as const;

export const servicesMeta = {
  title: 'Services · Herru Adi',
  description:
    'Strategic product design for dashboards, ERPs and internal tools. Three ways to work together: a 10-day AI Feature Sprint, an ongoing Design Partner engagement, or a Service Diagnosis.',
  summary:
    'Herru Adi designs the systems teams run their business on: dashboards, ERPs, internal tools and the operations behind them. Offers: AI Feature Sprint (10 working days, from $1,500), Design Partner (monthly, from $2,000 / month), Service Diagnosis (2 to 3 weeks, from $1,800), and a 3-day Product Audit (from $450). Based in Bandung, Indonesia (GMT+7).',
};

export const hero = {
  eyebrow: 'Services',
  headline: "Your operations are complex. Your product shouldn't be.",
  /** Trailing words of the headline that get the orange highlight block. */
  highlight: "shouldn't be.",
  /** Right-hand meta column, mirroring the homepage hero. */
  side: [
    { label: 'Founding rate', value: '2 slots per offer' },
    { label: 'Response', value: 'Within 2 business days' },
    { label: 'Based in', value: 'Bandung, GMT+7' },
  ],
  sub: 'I design the systems teams run their business on: dashboards, ERPs, internal tools, and the operations behind them. I ask the uncomfortable questions first. Then I design.',
  primaryCta: 'Start with a Sprint →',
  secondaryCta: 'See all ways to work together',
};

export const fit = {
  title: 'Who this is for',
  goodTitle: 'A good fit',
  good: [
    'B2B SaaS, dashboards and data-heavy products',
    'ERP, property management and internal tools',
    'Teams whose real problem lives behind the screen: handoffs, approvals, workflows nobody has mapped',
    'Founders and product leads deciding what to build next',
  ],
  notTitle: 'Probably not a fit',
  not: [
    'Logo or branding work on its own',
    '"Just make it look nicer" with no room to question the brief',
    'Screens billed by the hour',
  ],
};

export interface ServiceOffer {
  id: string;
  number: string;
  kicker?: string;
  name: string;
  tagline: string;
  forWhom: string;
  includes: string[];
  meta: { label: string; value: string }[];
  cta: string;
  offer: string;
  /** For JSON-LD. */
  priceFrom: number;
  unitText?: string;
  featured?: boolean;
}

export const offers: ServiceOffer[] = [
  {
    id: 'sprint',
    number: '01',
    kicker: 'Start here',
    name: 'AI Feature Sprint',
    tagline: 'One AI feature, from idea to working prototype, in 10 days.',
    forWhom: 'For teams who keep postponing that AI feature because nobody has defined what "good" looks like.',
    includes: [
      'Problem framing and success criteria, agreed before anything is built',
      'A spec that covers edge cases and what happens when the AI gets it wrong',
      'A working prototype shaped around your real data',
      'A handoff session so your team can take it to production',
    ],
    meta: [
      { label: 'Not included', value: 'Production backend and third-party integrations.' },
      { label: 'Timeline', value: '10 working days' },
      { label: 'Investment', value: 'Founding rate $1,500 for the first 2 teams, then $2,500.' },
    ],
    cta: 'Book a Sprint →',
    offer: OFFERS.sprint,
    priceFrom: 1500,
    featured: true,
  },
  {
    id: 'partner',
    number: '02',
    name: 'Design Partner',
    tagline: 'Ongoing strategic design for teams building operational products.',
    forWhom: 'For teams shipping continuously who need someone thinking upstream, not just closing tickets.',
    includes: [
      'Problem framing before every major feature',
      'Flows, information architecture, UI and design system',
      'Design QA before every release',
      'A seat in product decisions, not just design reviews',
    ],
    meta: [
      { label: 'Commitment', value: 'monthly, minimum 2 months' },
      { label: 'Investment', value: 'Founding rate from $2,000 / month for the first 2 teams, then $3,000.' },
    ],
    cta: "Let's talk →",
    offer: OFFERS.partner,
    priceFrom: 2000,
    unitText: 'MON',
  },
  {
    id: 'diagnosis',
    number: '03',
    name: 'Service Diagnosis',
    tagline: 'Map the operation before anything gets designed.',
    forWhom:
      'For established teams in manufacturing, education or service businesses, where the product problem is really an operations problem.',
    includes: [
      'Interviews with the people who run the operation',
      'A service blueprint of what customers see and what happens behind it',
      'A prioritized map of what to build, what to fix, and what to leave alone',
    ],
    meta: [
      { label: 'Timeline', value: '2 to 3 weeks' },
      { label: 'Investment', value: 'Founding rate from $1,800 for the first 2 teams, then $2,800. Fixed scope.' },
    ],
    cta: 'Request a diagnosis →',
    offer: OFFERS.diagnosis,
    priceFrom: 1800,
  },
];

/** Full-width strip under the three cards. */
export const auditStrip = {
  label: 'Not ready for a Sprint?',
  title: 'Product Audit',
  meta: '3 days · from $450',
  body: "A written diagnosis of your product's biggest UX and workflow problems, plus wireframe directions to fix them.",
  cta: 'Request an audit →',
};

/** Indonesian audience (Indonesian on purpose). The hero line scrolls to the
 *  block, which sits right after the "Which one fits you" table at #indonesia. */
export const indonesia = {
  heroLine: 'Tim di Indonesia? Ada tarif lokal →',
  label: 'Untuk tim di Indonesia',
  title: 'Ada tarif lokal untuk tim di Indonesia',
  body: 'Audit, Sprint, Diagnosis, atau Design Partner, dengan scope dan harga yang disesuaikan.',
  cta: 'Tanya tarif lokal →',
};

export const fitTable = {
  title: 'Which one fits you',
  columns: ['AI Feature Sprint', 'Design Partner', 'Service Diagnosis'],
  rows: [
    { label: 'You have', values: ['One AI feature stuck in the backlog', 'A product shipping every sprint', 'An operation that feels broken, but nobody knows where'] },
    { label: 'You need', values: ['Proof it works, fast', 'Steady strategic design', 'Clarity before you spend on building'] },
    { label: 'Duration', values: ['10 days', '2 months or more', '2 to 3 weeks'] },
    { label: 'You walk away with', values: ['Spec and working prototype', 'A product that keeps getting sharper', 'A blueprint and a priority list'] },
    { label: 'Investment', values: ['From $1,500', 'From $2,000 / month', 'From $1,800'] },
  ],
};

export const process = {
  title: 'How I work',
  steps: [
    { number: '01', name: 'Diagnose.', body: 'I interrogate the brief before designing anything: who is affected, what it costs, and what "done" actually means.' },
    { number: '02', name: 'Rebuild.', body: 'Flows, interface and spec, tested with the people who will use them.' },
    { number: '03', name: 'Hand over.', body: 'Your team leaves with the reasoning, not just the files.' },
  ],
};

export const proof = {
  title: "Problems I've diagnosed and rebuilt",
  recentTitle: 'Recent work (2026)',
  recent: ['Project management system for a SaaS team', 'ERP for small and medium businesses'],
  /** One outcome line per case study, keyed by work-collection id. Only where we have a real metric. */
  outcomes: { ayce: 'Operator workflow time down 30%' } as Record<string, string>,
};

// ---------- Testimonials ----------
// Images live in src/assets/services and render through astro:assets <Image>.
// Leave `photo` or `logo` undefined when a file is missing: the card falls back
// to an initials avatar / the company name. `photo: null` means "no photo on
// purpose" and also renders the initials avatar.
export const SHOW_TESTIMONIALS = true;

export interface Testimonial {
  quote: string;
  name: string;
  title: string;
  company: string;
  photo?: ImageMetadata | null;
  logo?: ImageMetadata;
  /** Optional outbound link. Only rendered where the page opts in (/jasa-website); /services ignores it. */
  href?: string;
}

export const testimonials = {
  title: 'What founders say',
  items: [
    {
      quote:
        'Herru went beyond his role. He even reached out to cafes and restaurants to help AYCE however he could. It genuinely felt like he cared about what we were trying to build.',
      name: 'Adib Rosli',
      title: 'CEO & Co-founder',
      company: 'AYCE',
      href: 'https://ayce.app/',
      photo: adibPhoto,
      logo: ayceLogo,
    },
    {
      quote:
        "You really understood what we're building and brought great thinking to the table. I'd gladly recommend working with you.",
      name: 'Christoph',
      title: 'Founder',
      company: 'Bamou',
      href: 'https://dribbble.com/herruadi/reviews',
      photo: null, // no photo on purpose: initials avatar
      logo: bamouLogo,
    },
    {
      quote:
        'His ability to turn complex requirements into clean, intuitive user experiences made a real impact on our product.',
      name: 'Kingsley Hause',
      title: 'Founder',
      company: 'Vantagelab',
      href: 'https://vantagelab.app/',
      // The only photo we have is a wide scenic shot; at 48px the face isn't
      // recognisable, so use initials until a proper headshot arrives.
      photo: null,
      logo: vantageLogo,
    },
  ] as Testimonial[],
};

export const faq = {
  title: 'FAQ',
  items: [
    {
      question: 'Why hire you when we could just use AI?',
      answer:
        "Use AI. I do too, every day, including to build Sprint prototypes. What AI won't do is question your brief, talk to your users, or tell you which of its ten outputs will confuse them. You're not paying for the screens. You're paying for knowing which ones are worth building.",
    },
    {
      question: 'Do you only work with startups?',
      answer: 'No. I work with teams from early-stage startups to established organizations. What matters is that the problem is worth diagnosing.',
    },
    {
      question: 'Can you just do the UI?',
      answer: 'Yes, when the problem is already clear. I will still ask questions first. If the brief holds up, we move fast.',
    },
    {
      question: 'What happens after the Sprint?',
      answer: 'You keep everything: the spec, the prototype and the reasoning. Some teams continue with a Design Partner engagement. There is no obligation.',
    },
    {
      question: 'Do you write production code?',
      answer: 'I build working prototypes. Production engineering stays with your team, and I make sure they have what they need to build it.',
    },
    {
      question: 'Where are you based, and do you work across time zones?',
      answer: 'Bandung, Indonesia (GMT+7). I have worked with teams in Singapore, the UK, Saudi Arabia and Brunei, mostly async with a few overlapping hours each week.',
    },
    {
      question: 'How do payments work?',
      answer: 'Fixed-scope work (Sprint and Diagnosis): 50% upfront, 50% on delivery. Design Partner: billed monthly in advance.',
    },
    {
      question: 'How many clients do you take at once?',
      answer: "A small number, so every project gets real attention. If I don't have room, I'll tell you when I will.",
    },
    {
      question: 'What do you need from me to start?',
      answer: 'A short description of the problem, access to the people who know it best, and a 30-minute call.',
    },
    {
      question: "What's the difference between the free audit and the paid one?",
      answer:
        'The free one is a short video walkthrough I record when I spot something worth fixing in your product. The paid Product Audit is a full written diagnosis, with prioritized problems and wireframe directions your team can act on.',
    },
    {
      question: 'Do you offer rates for Indonesian teams?',
      answer: "Yes. Teams based in Indonesia can ask for local rates, with scope adjusted to match. Get in touch and I'll send them over.",
    },
  ],
};

export const closing = {
  title: 'Got a problem worth diagnosing?',
  sub: "If the brief needs interrogating before it needs designing, that's the conversation to start.",
  response: 'Response within 2 business days · GMT+7',
  direct: "You'll talk to me directly. No account managers, no handoffs.",
};

export const servicesModal = {
  title: 'Got a problem worth diagnosing?',
  close: 'Close',
};

export const servicesForm: { offers: string[]; defaultOffer: string; copy: InquiryFormCopy } = {
  offers: [OFFERS.sprint, OFFERS.partner, OFFERS.diagnosis, OFFERS.audit, OFFERS.unsure],
  defaultOffer: OFFERS.unsure,
  copy: {
    fromName: 'herruadi.com services form',
    subjectPrefix: 'New inquiry: ',
    labels: {
      name: 'Name',
      contact: 'How should I reach you?',
      offer: 'Offer',
      message: 'What are you trying to solve?',
      indonesia: "I'm based in Indonesia (ask about local rates)",
    },
    contactPlaceholder: 'Email or WhatsApp number',
    messagePlaceholder: "A few sentences is enough. What's broken, and what happens if it stays that way?",
    submit: 'Send it over →',
    sending: 'Sending…',
    footnote: "No pitch deck needed. I'll reply within 2 business days.",
    success: "Got it. I'll read it properly and reply within 2 business days. If it's urgent, message me on WhatsApp.",
    error: 'Something went wrong on my side. Email me at hello@herruadi.com instead.',
    waPrompt: 'Prefer WhatsApp?',
    waMessage: 'Hi Herru, I have a quick question about your services.',
  },
};
