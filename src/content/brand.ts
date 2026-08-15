/**
 * XYLARC AI — Brand Truth
 * Source: CLAUDE.md §1, §2, §3, §18-20, §75
 * Single source of truth for brand constants and entity architecture.
 */

export const brand = {
  name: 'XYLARC AI',
  nameSentence: 'Xylarc AI',
  tagline: 'Intelligence, Engineered for Action.',
  signature: 'AUTOMATE. INTELLIGENTLY. TRANSFORM.',
  statement: 'We engineer intelligent systems that automate complex business operations.',
  category: 'Intelligent Systems & Automation Engineering',
  description:
    'Xylarc AI is a technology engineering organization that builds proprietary technology businesses, intelligent SaaS platforms, and enterprise automation infrastructure.',
  relationshipRules: {
    callmedexEndorsement: 'Engineered by Xylarc AI',
    callmedexEcosystem: 'An Xylarc AI healthcare technology business',
    kriyaAiEndorsement: 'Engineered by Xylarc AI',
    kriyaAiEcosystem: 'A Xylarc AI healthcare SaaS platform',
    ecosystemTagline: 'Part of the Xylarc AI technology ecosystem',
  },
} as const;

export const companyContacts = {
  company: {
    name: 'Xylarc AI',
    phone: '+91 94933 86498',
    phoneHref: 'tel:+919493386498',
    location: 'Visakhapatnam, Andhra Pradesh, India',
    locationShort: 'Vizag, India',
    address: 'Visakhapatnam, Andhra Pradesh, India',
    consultationHref: '/contact',
    email: 'connect@xylarcai.com',
    emailHref: 'mailto:connect@xylarcai.com',
  },
  products: {
    callmedex: {
      id: 'callmedex',
      name: 'CallMedex',
      label: 'CallMedex Inquiries',
      email: 'callmedex@xylarcai.com',
      emailHref: 'mailto:callmedex@xylarcai.com',
      description: 'Healthcare platform inquiries, clinical workflow architecture discussions, and deployment specifications.',
      cta: 'Contact CallMedex',
      externalUrl: 'https://www.callmedex.com',
      externalLabel: 'Visit CallMedex.com',
      relationship: 'Engineered by Xylarc AI',
    },
    kriyaAI: {
      id: 'kriya-ai',
      name: 'Kriya AI',
      label: 'Kriya AI Inquiries',
      email: 'kriyaai@xylarcai.com',
      emailHref: 'mailto:kriyaai@xylarcai.com',
      description: 'Hospital WhatsApp operating system demonstrations, zero-LLM safety reviews, and deployment inquiries.',
      cta: 'Contact Kriya AI',
      relationship: 'Engineered by Xylarc AI',
    },
  },
} as const;

export const contact = {
  phone: companyContacts.company.phone,
  phoneHref: companyContacts.company.phoneHref,
  location: companyContacts.company.location,
  locationShort: companyContacts.company.locationShort,
  address: companyContacts.company.address,
  consultationHref: companyContacts.company.consultationHref,
  products: companyContacts.products,
} as const;

export const seo = {
  title: 'Xylarc AI | Intelligent Systems, SaaS & Business Automation',
  description:
    'Xylarc AI engineers intelligent systems, proprietary technology businesses, and automation solutions that connect workflows, integrate business systems, and turn complex operations into scalable technology.',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://xylarc.ai',
} as const;

export const navigation = [
  {
    label: 'Products',
    href: '/products',
    children: [
      {
        label: 'CallMedex',
        href: '/products/callmedex',
        description: 'Major healthcare technology business engineered by Xylarc AI',
        badge: 'Healthcare Business',
      },
      {
        label: 'Kriya AI',
        href: '/products/kriya-ai',
        description: 'Hospital WhatsApp operating system SaaS platform',
        badge: 'Hospital SaaS',
      },
    ],
  },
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
    { label: 'CallMedex (Healthcare Platform)', href: '/products/callmedex' },
    { label: 'CallMedex.com (Live Portal ↗)', href: 'https://www.callmedex.com', external: true },
    { label: 'Kriya AI (Hospital OS)', href: '/products/kriya-ai' },
  ],
  legal: [
    { label: 'Privacy', href: '/privacy' },
    { label: 'Terms', href: '/terms' },
    { label: 'Cookies', href: '/cookies' },
  ],
} as const;

export const cta = {
  primary: { label: 'Request a Solution', href: '/contact' },
  secondary: { label: 'Explore Our Platforms', href: '/products' },
  callmedex: { label: 'Explore CallMedex', href: '/products/callmedex' },
  callmedexExternal: { label: 'Visit CallMedex.com ↗', href: 'https://www.callmedex.com' },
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
