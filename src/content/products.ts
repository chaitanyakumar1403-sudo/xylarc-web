/**
 * XYLARC AI — Product Truth & Entity Architecture
 * Source: CLAUDE.md §17-20, §50-54
 * Single source of truth for CallMedex and Custom Systems.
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
  entityType: 'Healthcare Technology Business' | 'Custom Engineering Systems';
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

export const proprietaryBusinesses = [callMedexData];
export const productsData = [callMedexData];
export const products = [callmedex];
