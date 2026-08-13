/**
 * XYLARC AI — Brand Truth
 * Source: CLAUDE.md §1, §2, §3, §75
 * Single source of truth for brand constants.
 */

export const brand = {
  name: 'XYLARC AI',
  nameSentence: 'Xylarc AI',
  tagline: 'Intelligence, Engineered for Action.',
  signature: 'AUTOMATE. INTELLIGENTLY. TRANSFORM.',
  statement: 'We engineer intelligent systems that automate complex business operations.',
  category: 'Intelligent Systems & Automation Engineering',
  description:
    'Xylarc AI engineers intelligent systems, SaaS platforms, and automation solutions that connect workflows, integrate business systems, and turn complex operations into scalable technology.',
} as const;

export const contact = {
  phone: '+91 94933 86498',
  phoneHref: 'tel:+919493386498',
  email: 'xylarcai@gmail.com',
  emailHref: 'mailto:xylarcai@gmail.com',
  location: 'Visakhapatnam, Andhra Pradesh, India',
  locationShort: 'Vizag, India',
  address: 'Visakhapatnam, Andhra Pradesh, India',
} as const;

export const seo = {
  title: 'Xylarc AI | Intelligent Systems, SaaS & Business Automation',
  description:
    'Xylarc AI engineers intelligent systems, SaaS platforms, and automation solutions that connect workflows, integrate business systems, and turn complex operations into scalable technology.',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://xylarc.ai',
} as const;

export const navigation = [
  { label: 'Products', href: '/products', children: [
    { label: 'CallMedex', href: '/products/callmedex', description: 'AI-native healthcare orchestration platform' },
    { label: 'Kriya AI', href: '/products/kriya-ai', description: 'AI-powered WhatsApp hospital operating system' },
  ]},
  { label: 'Services', href: '/services' },
  { label: 'Industries', href: '/industries' },
  { label: 'Technology', href: '/technology' },
  { label: 'Security', href: '/security' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
] as const;

export const footerNav = {
  navigation: [
    { label: 'Products', href: '/products' },
    { label: 'Services', href: '/services' },
    { label: 'Industries', href: '/industries' },
    { label: 'Technology', href: '/technology' },
    { label: 'Security', href: '/security' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ],
  products: [
    { label: 'CallMedex', href: '/products/callmedex' },
    { label: 'Kriya AI', href: '/products/kriya-ai' },
  ],
  legal: [
    { label: 'Privacy', href: '/privacy' },
    { label: 'Terms', href: '/terms' },
    { label: 'Cookies', href: '/cookies' },
  ],
} as const;

export const cta = {
  primary: { label: 'Request a Solution', href: '/contact' },
  secondary: { label: 'Explore Our Products', href: '/products' },
  callmedex: { label: 'Explore CallMedex', href: '/products/callmedex' },
  kriya: { label: 'Explore Kriya AI', href: '/products/kriya-ai' },
  consultation: { label: 'Book a Consultation', href: '/contact' },
  discuss: { label: 'Discuss Your Workflow', href: '/contact' },
} as const;

export const brandConfig = {
  company: {
    mission: brand.description,
    vision: brand.statement,
  },
  contact,
  positioning: {
    statement: brand.statement,
  },
  philosophies: {
    engineering: 'Deterministic workflow control before generative AI.',
    product: 'Production-grade platforms built to operate mission-critical workloads.',
    technology: 'Modular orchestration connecting legacy systems and APIs.',
  },
};

