/**
 * XYLARC AI — Product Truth & Entity Architecture
 * Source: CLAUDE.md §17-20, §50-54
 * Single source of truth for CallMedex, Kriya AI, and Custom Systems.
 */

export interface ProductFeature {
  title: string;
  description: string;
  status: 'verified' | 'config-dependent' | 'partial' | 'prototype' | 'planned';
  category?: string;
}

export interface Product {
  id: string;
  name: string;
  tagline: string;
  headline: string;
  subheadline: string;
  description: string;
  entityType: 'Healthcare Technology Business' | 'Hospital AI SaaS Platform' | 'Custom Engineering Systems';
  relationship: string;
  badge: string;
  href: string;
  externalUrl?: string;
  color: string;
  accentColor: string;
  icon: string;
  features: ProductFeature[];
  differentiators: string[];
  targetAudience: string;
  stats?: { value: string; label: string }[];
}

export const callmedex: Product = {
  id: 'callmedex',
  name: 'CallMedex',
  tagline: 'Healthcare Technology, Reimagined.',
  headline: 'A Major Healthcare Technology Business Engineered by Xylarc AI',
  subheadline:
    'AI-native healthcare orchestration connecting diagnostics, home healthcare, telemedicine, pharmacy fulfillment and connected digital health workflows.',
  description:
    'CallMedex is a standalone healthcare technology platform engineered and designed by Xylarc AI. It unifies clinical dispatch, diagnostics, phlebotomist tracking, telemedicine, pharmacy routing, and ABDM interoperability into one continuous digital health ecosystem.',
  entityType: 'Healthcare Technology Business',
  relationship: 'Engineered by Xylarc AI',
  badge: 'Flagship Healthcare Business',
  href: '/products/callmedex',
  externalUrl: 'https://www.callmedex.com',
  color: '#168cff',
  accentColor: '#55dcff',
  icon: 'healthcare',
  targetAudience:
    'Diagnostic lab networks, hospital systems, pharmacy chains, telemedicine providers, and home healthcare organizations seeking unified operational workflows.',
  stats: [
    { value: '6-in-1', label: 'Ecosystem Orchestration' },
    { value: 'ABDM/FHIR', label: 'Interoperable Architecture' },
    { value: 'PostGIS', label: 'Real-Time Spatial Dispatch' },
    { value: 'Dual Door', label: 'Web + WhatsApp Access' },
  ],
  features: [
    { title: 'Real-Time Spatial Dispatch', description: 'PostGIS-powered real-time phlebotomist dispatch with proximity matching and route intelligence.', status: 'verified', category: 'Logistics' },
    { title: 'Specimen Chain-of-Custody', description: 'End-to-end specimen tracking from collection to diagnostic processing with tamper-evident workflow.', status: 'verified', category: 'Diagnostics' },
    { title: 'AI Certificate Verification', description: 'OCR-powered healthcare provider certificate verification for onboarding compliance against registry records.', status: 'verified', category: 'Compliance' },
    { title: 'Dark-Store Pharmacy Matching', description: 'Geofenced pharmacy fulfillment with nearest-pharmacy matching and rapid delivery coordination.', status: 'verified', category: 'Pharmacy' },
    { title: 'DrugShield Safety Checks', description: 'Automated pharmaceutical safety validation including interaction checks and Schedule X enforcement.', status: 'verified', category: 'Pharmacy' },
    { title: 'Telemedicine Workflow', description: 'Video consultation infrastructure with e-prescription generation and clinical workflow integration.', status: 'verified', category: 'Consultation' },
    { title: 'AI Lab Report Interpretation', description: 'AI-powered lab report analysis providing patient-accessible summaries and clinical insights.', status: 'verified', category: 'Diagnostics' },
    { title: 'WhatsApp Dual Front Door', description: 'Full service access through both web application and WhatsApp, enabling patients to book and manage healthcare services via messaging.', status: 'verified', category: 'Patient Portal' },
    { title: 'AI Voice Intake', description: 'Voice-based symptom collection with interactive body map for guided patient intake.', status: 'verified', category: 'Patient Portal' },
    { title: 'Razorpay Payment Integration', description: 'Integrated payment processing for services, consultations, and pharmacy orders.', status: 'verified', category: 'Financial' },
    { title: 'DPDP Consent Engine', description: 'Data Protection and Privacy compliance with granular consent management and audit trails.', status: 'verified', category: 'Compliance' },
    { title: 'ABDM/FHIR Integration', description: 'Health data interoperability with ABDM M1/M2 flows and FHIR-compatible data exchange.', status: 'verified', category: 'Interoperability' },
    { title: 'ABDM M3 Record Pulling', description: 'Patient health record retrieval from ABDM-connected facilities.', status: 'partial', category: 'Interoperability' },
    { title: 'NHCX Claims Processing', description: 'National Health Claims Exchange integration for insurance claim automation.', status: 'prototype', category: 'Financial' },
    { title: 'Masked Calling', description: 'Privacy-preserving communication between patients and providers.', status: 'config-dependent', category: 'Logistics' },
    { title: 'Role-Based Onboarding', description: 'Multi-role onboarding for patients, providers, phlebotomists, and pharmacies with KYC verification.', status: 'verified', category: 'Compliance' },
  ],
  differentiators: [
    'Real-time spatial dispatch with PostGIS intelligence',
    'End-to-end chain-of-custody workflow for diagnostics',
    'Healthcare-specific regulatory workflow compliance',
    'ABDM/FHIR interoperability architecture',
    'Dual web + WhatsApp service access',
    'AI-powered lab report interpretation',
    'Geofenced pharmacy fulfillment with DrugShield safety',
  ],
};

export const kriyaAI: Product = {
  id: 'kriya-ai',
  name: 'Kriya AI',
  tagline: 'The AI Operating Layer for Hospitals.',
  headline: 'An AI-Powered WhatsApp Hospital Operating System Engineered by Xylarc AI',
  subheadline:
    'Automating patient communication, appointment booking, payment gating, reminders, lab-report retrieval, and clinical workflows with a deterministic clinical safety architecture.',
  description:
    'Kriya AI is a specialized healthcare SaaS platform engineered by Xylarc AI. It transforms hospital patient communication into a structured, automated operating system running natively over WhatsApp with deterministic clinical safety controls.',
  entityType: 'Hospital AI SaaS Platform',
  relationship: 'Engineered by Xylarc AI',
  badge: 'Hospital AI SaaS',
  href: '/products/kriya-ai',
  color: '#54d59a',
  accentColor: '#00e5ff',
  icon: 'whatsapp',
  targetAudience:
    'Hospitals, specialty clinics, and multi-branch healthcare organizations seeking automated patient engagement through WhatsApp with zero hallucination guarantees.',
  stats: [
    { value: 'Zero-LLM', label: 'Clinical Safety Firewall' },
    { value: 'WhatsApp', label: 'Native Patient OS' },
    { value: 'Non-Invasive', label: 'EMR Browser Integration' },
    { value: 'Multi-Lingual', label: 'EN / HI / TE Support' },
  ],
  features: [
    { title: 'WhatsApp Appointment Booking', description: 'Interactive appointment scheduling with doctor recommendation, slot selection, and confirmation through WhatsApp.', status: 'verified' },
    { title: 'Zero-LLM Clinical Safety Firewall', description: 'Deterministic safety layer that validates all patient-facing outputs without LLM dependency, preventing hallucinated medical advice.', status: 'verified' },
    { title: 'EMR Browser Automation', description: 'Non-invasive browser automation that integrates with legacy EMR systems without requiring EMR vendor cooperation or API access.', status: 'verified' },
    { title: 'Payment & Deposit Gating', description: 'Razorpay-integrated payment collection with configurable deposit requirements before appointment confirmation.', status: 'verified' },
    { title: 'Automated Reminders', description: 'Scheduled appointment reminders and follow-up messages through WhatsApp with configurable timing.', status: 'verified' },
    { title: 'Doctor Leave & Slot Cancellation', description: 'Automated slot management when doctors mark leave, with patient notification and rescheduling.', status: 'verified' },
    { title: 'Family Member Booking', description: 'Patients can book appointments for family members through their WhatsApp account.', status: 'verified' },
    { title: 'Queue Token Generation', description: 'Digital queue token generation for walk-in and scheduled patients.', status: 'verified' },
    { title: 'Lab Report Retrieval & AI Summaries', description: 'Automated lab report delivery through WhatsApp with AI-generated patient-friendly summaries.', status: 'verified' },
    { title: 'Multilingual Support', description: 'Patient interaction in English, Hindi, and Telugu with language detection and switching.', status: 'verified' },
    { title: 'Multi-Tenant Administration', description: 'Multi-branch hospital management with tenant-isolated data, configurations, and workflows.', status: 'verified' },
    { title: 'DPDP Data Lifecycle Controls', description: 'Data retention, consent management, and privacy controls aligned with DPDP requirements.', status: 'verified' },
    { title: 'Real-Time Admin Dashboard', description: 'Live operational dashboard for hospital administrators with appointment analytics and system health.', status: 'verified' },
    { title: 'FHIR R4 Endpoints', description: 'FHIR R4-compatible API endpoints for healthcare data interoperability.', status: 'verified' },
    { title: 'Voice Bot Integration', description: 'Voice-based patient interaction for appointment booking and inquiries.', status: 'planned' },
    { title: 'Native Payment SDKs', description: 'Apple Pay and Google Pay integration for in-app payments.', status: 'planned' },
  ],
  differentiators: [
    'Deterministic zero-LLM clinical safety firewall',
    'WhatsApp-native hospital operations',
    'Non-invasive EMR browser automation',
    'Payment and deposit gating workflow',
    'Multilingual Indian patient engagement',
    'DPDP-oriented data lifecycle controls',
  ],
};

export const customSystems = {
  id: 'custom-systems',
  name: 'Custom AI & Automation Systems',
  tagline: 'Beyond our own products, Xylarc AI engineers intelligent systems for organizations with complex operational workflows.',
  description:
    'We engineer bespoke AI agents, autonomous workflow orchestration, high-throughput integration pipelines, and private AI infrastructure designed specifically for your enterprise data and operational requirements.',
  badge: 'Custom Engineering Services',
  href: '/contact',
  color: '#8b5cf6',
  capabilities: [
    { title: 'Autonomous AI Agents', description: 'Deterministic agent loops that execute multi-step operational tasks across enterprise tools.' },
    { title: 'Legacy EMR & ERP Integration', description: 'Non-invasive browser and API connectors bridging modern AI with mission-critical legacy backends.' },
    { title: 'High-Scale Workflow Pipelines', description: 'Fault-tolerant orchestration engines managing spatial dispatch, real-time tracking, and automated fulfillment.' },
    { title: 'Enterprise Privacy & DPDP Compliance', description: 'Zero-data-retention AI gateways, on-premise deployments, and granular audit logging.' },
  ],
};

export const callMedexData = {
  ...callmedex,
  verifiedCapabilities: callmedex.features.filter((f) => f.status === 'verified'),
  qualifiedCapabilities: callmedex.features.filter((f) => f.status !== 'verified').map((f) => ({
    title: f.title,
    description: f.description,
    status: f.status === 'config-dependent' ? 'Configuration Dependent' : f.status === 'partial' ? 'Partial / Upcoming' : f.status === 'prototype' ? 'Prototype' : 'Planned',
  })),
  problem: 'Healthcare networks operate across fragmented systems—diagnostics, pharmacies, telemedicine, and home phlebotomy—leading to delayed dispatch, manual errors, and poor patient coordination.',
  solution: 'CallMedex unifies all clinical workflow touchpoints into a real-time, PostGIS-enabled spatial dispatch and ABDM/FHIR-integrated orchestration platform.',
};

export const kriyaAiData = {
  ...kriyaAI,
  verifiedCapabilities: kriyaAI.features.filter((f) => f.status === 'verified'),
  qualifiedCapabilities: kriyaAI.features.filter((f) => f.status !== 'verified').map((f) => ({
    title: f.title,
    description: f.description,
    status: f.status === 'config-dependent' ? 'Configuration Dependent' : f.status === 'partial' ? 'Partial / Upcoming' : 'Planned',
  })),
};

export const proprietaryBusinesses = [callMedexData, kriyaAiData];
export const productsData = [callMedexData, kriyaAiData];
export const products = [callmedex, kriyaAI];
