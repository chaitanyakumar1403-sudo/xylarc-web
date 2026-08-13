/**
 * XYLARC AI — Industries Truth
 * Source: CLAUDE.md §22
 * Healthcare is the primary demonstrated vertical. Others are capability-framed.
 */

export interface Industry {
  id: string;
  name: string;
  description: string;
  capabilities: string[];
  evidence: 'demonstrated' | 'capability';
}

export const industries: Industry[] = [
  {
    id: 'healthcare',
    name: 'Healthcare',
    description: 'Automated patient workflows, clinical communication, diagnostic orchestration, and healthcare data interoperability — demonstrated through CallMedex and Kriya AI.',
    capabilities: [
      'Patient communication automation',
      'Diagnostic workflow orchestration',
      'Healthcare dispatch & logistics',
      'Clinical safety architecture',
      'ABDM/FHIR interoperability',
      'Pharmacy fulfillment automation',
      'EMR integration & automation',
      'Healthcare compliance workflows',
    ],
    evidence: 'demonstrated',
  },
  {
    id: 'finance',
    name: 'Financial Operations',
    description: 'Workflow automation for financial processes — document processing, compliance checks, reporting automation, and system integration.',
    capabilities: [
      'Document processing & OCR',
      'Compliance workflow automation',
      'Report generation & distribution',
      'CRM/ERP integration',
      'Payment processing automation',
      'Audit trail systems',
    ],
    evidence: 'capability',
  },
  {
    id: 'retail',
    name: 'Retail & E-Commerce',
    description: 'Customer engagement automation, inventory workflow orchestration, and multi-channel operations integration.',
    capabilities: [
      'WhatsApp commerce automation',
      'Order workflow orchestration',
      'Inventory system integration',
      'Customer communication automation',
      'Multi-channel operations',
      'Returns & fulfillment workflows',
    ],
    evidence: 'capability',
  },
  {
    id: 'logistics',
    name: 'Logistics & Supply Chain',
    description: 'Dispatch automation, tracking workflows, and coordination systems for complex logistics operations.',
    capabilities: [
      'Spatial dispatch & routing',
      'Tracking workflow automation',
      'Vendor coordination systems',
      'Document processing',
      'Real-time status orchestration',
      'Integration with logistics platforms',
    ],
    evidence: 'capability',
  },
  {
    id: 'education',
    name: 'Education',
    description: 'Administrative automation, student communication workflows, and educational process orchestration.',
    capabilities: [
      'Student communication automation',
      'Enrollment workflow orchestration',
      'Document processing & verification',
      'Scheduling & calendar automation',
      'Platform integration',
      'Notification systems',
    ],
    evidence: 'capability',
  },
  {
    id: 'professional-services',
    name: 'Professional Services',
    description: 'Client workflow automation, project management integration, and operational efficiency for service-based businesses.',
    capabilities: [
      'Client intake automation',
      'Project workflow orchestration',
      'CRM integration',
      'Document management',
      'Billing & invoicing automation',
      'Communication automation',
    ],
    evidence: 'capability',
  },
  {
    id: 'enterprise',
    name: 'Enterprise Operations',
    description: 'Cross-functional workflow automation, system integration, and operational intelligence for complex organizations.',
    capabilities: [
      'Cross-system integration',
      'Workflow automation at scale',
      'Data pipeline orchestration',
      'AI-powered decision support',
      'Multi-department coordination',
      'Compliance & audit automation',
    ],
    evidence: 'capability',
  },
];

export const industriesData = industries.map((ind) => ({
  ...ind,
  subtitle: ind.evidence === 'demonstrated' ? 'Demonstrated Vertical' : 'Target Capability',
  challenges: ['Fragmented cross-departmental tasks and legacy software silos'],
  solutions: [ind.description],
}));

