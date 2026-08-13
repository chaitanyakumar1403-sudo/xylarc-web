/**
 * XYLARC AI — Product Truth
 * Source: CLAUDE.md §17-20, §50-54
 * Only verified capabilities from product specifications.
 */

export interface ProductFeature {
  title: string;
  description: string;
  status: 'verified' | 'config-dependent' | 'partial' | 'prototype' | 'planned';
}

export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  href: string;
  color: string;
  icon: string;
  features: ProductFeature[];
  differentiators: string[];
  targetAudience: string;
}

export const callmedex: Product = {
  id: 'callmedex',
  name: 'CallMedex',
  tagline: 'AI-native healthcare orchestration and services infrastructure.',
  description:
    'A multi-sided healthcare platform connecting diagnostics, home healthcare, telemedicine, pharmacy fulfillment, and digital health workflows through intelligent orchestration.',
  href: '/products/callmedex',
  color: '#168cff',
  icon: 'healthcare',
  targetAudience: 'Diagnostic labs, hospitals, pharmacies, telemedicine providers, and home healthcare organizations seeking unified operational workflows.',
  features: [
    { title: 'Real-Time Spatial Dispatch', description: 'PostGIS-powered real-time phlebotomist dispatch with proximity matching and route intelligence.', status: 'verified' },
    { title: 'Specimen Chain-of-Custody', description: 'End-to-end specimen tracking from collection to diagnostic processing with chain-of-custody workflow.', status: 'verified' },
    { title: 'AI Certificate Verification', description: 'OCR-powered healthcare provider certificate verification for onboarding compliance.', status: 'verified' },
    { title: 'Dark-Store Pharmacy Matching', description: 'Geofenced pharmacy fulfillment with nearest-pharmacy matching and delivery coordination.', status: 'verified' },
    { title: 'DrugShield Safety Checks', description: 'Automated pharmaceutical safety validation including interaction checks and Schedule X enforcement.', status: 'verified' },
    { title: 'Telemedicine Workflow', description: 'Video consultation infrastructure with e-prescription generation and clinical workflow integration.', status: 'verified' },
    { title: 'AI Lab Report Interpretation', description: 'AI-powered lab report analysis providing patient-accessible summaries and clinical insights.', status: 'verified' },
    { title: 'WhatsApp Dual Front Door', description: 'Full service access through both web application and WhatsApp, enabling patients to book and manage healthcare services via messaging.', status: 'verified' },
    { title: 'AI Voice Intake', description: 'Voice-based symptom collection with interactive body map for guided patient intake.', status: 'verified' },
    { title: 'Razorpay Payment Integration', description: 'Integrated payment processing for services, consultations, and pharmacy orders.', status: 'verified' },
    { title: 'DPDP Consent Engine', description: 'Data Protection and Privacy compliance with granular consent management.', status: 'verified' },
    { title: 'ABDM/FHIR Integration', description: 'Health data interoperability with ABDM M1/M2 flows and FHIR-compatible data exchange.', status: 'verified' },
    { title: 'ABDM M3 Record Pulling', description: 'Patient health record retrieval from ABDM-connected facilities.', status: 'partial' },
    { title: 'NHCX Claims Processing', description: 'National Health Claims Exchange integration for insurance claim automation.', status: 'prototype' },
    { title: 'Masked Calling', description: 'Privacy-preserving communication between patients and providers.', status: 'config-dependent' },
    { title: 'Role-Based Onboarding', description: 'Multi-role onboarding for patients, providers, phlebotomists, and pharmacies with KYC verification.', status: 'verified' },
  ],
  differentiators: [
    'Real-time spatial dispatch with PostGIS intelligence',
    'End-to-end chain-of-custody workflow for diagnostics',
    'Healthcare-specific regulatory workflow compliance',
    'ABDM/FHIR interoperability architecture',
    'Dual web + WhatsApp service access',
    'AI-powered lab report interpretation',
    'Geofenced pharmacy fulfillment',
  ],
};

export const kriyaAI: Product = {
  id: 'kriya-ai',
  name: 'Kriya AI',
  tagline: 'AI-powered WhatsApp operating system for hospitals and clinics.',
  description:
    'A WhatsApp-native hospital operating system that automates patient communication, appointment booking, payment gating, reminders, lab-report retrieval, and clinical workflows with a deterministic clinical safety architecture.',
  href: '/products/kriya-ai',
  color: '#54d59a',
  icon: 'whatsapp',
  targetAudience: 'Hospitals, clinics, and multi-branch healthcare organizations seeking automated patient engagement through WhatsApp with clinical safety guarantees.',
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
  badge: 'SaaS Platform',
};

export const kriyaAiData = {
  ...kriyaAI,
  verifiedCapabilities: kriyaAI.features.filter((f) => f.status === 'verified'),
  qualifiedCapabilities: kriyaAI.features.filter((f) => f.status !== 'verified').map((f) => ({
    title: f.title,
    description: f.description,
    status: f.status === 'config-dependent' ? 'Configuration Dependent' : f.status === 'partial' ? 'Partial / Upcoming' : 'Planned',
  })),
  badge: 'WhatsApp OS',
};

export const productsData = [callMedexData, kriyaAiData];
export const products = [callmedex, kriyaAI];



