/**
 * XYLARC AI — Services Truth
 * Source: CLAUDE.md §5, §21
 * Service portfolio organized by discipline.
 */

export interface Service {
  id: string;
  title: string;
  shortTitle: string;
  discipline: string;
  description: string;
  problem: string;
  builds: string;
  mechanisms: string[];
  outcomes: string[];
}

export const serviceDisciplines = [
  { id: 'ai', title: 'AI Engineering', icon: 'brain' },
  { id: 'automation', title: 'Automation Engineering', icon: 'workflow' },
  { id: 'integration', title: 'Integration Engineering', icon: 'connect' },
  { id: 'product', title: 'Product Engineering', icon: 'layers' },
  { id: 'healthcare', title: 'Healthcare Automation', icon: 'health' },
] as const;

export const services: Service[] = [
  {
    id: 'ai-agents',
    title: 'AI Agent Development',
    shortTitle: 'AI Agents',
    discipline: 'ai',
    description: 'Purpose-built AI agents that understand context, make decisions, and execute multi-step business workflows autonomously.',
    problem: 'Manual processes require constant human intervention for decisions that follow repeatable patterns.',
    builds: 'Xylarc engineers AI agents that observe business events, reason about context, and trigger operational actions across connected systems.',
    mechanisms: ['LLM orchestration', 'tool-use patterns', 'memory systems', 'guardrails', 'workflow integration', 'observability'],
    outcomes: ['Autonomous task execution', 'Reduced manual coordination', 'Consistent decision-making', 'Scalable operations'],
  },
  {
    id: 'ai-chatbots',
    title: 'AI Chatbot Development',
    shortTitle: 'AI Chatbots',
    discipline: 'ai',
    description: 'Intelligent conversational systems that go beyond FAQ — connecting to business logic, databases, and operational workflows.',
    problem: 'Generic chatbots provide scripted responses without understanding business context or triggering real actions.',
    builds: 'Xylarc engineers chatbots with domain-specific knowledge, safety controls, workflow triggers, and system integrations.',
    mechanisms: ['NLU pipelines', 'intent classification', 'safety firewalls', 'workflow orchestration', 'multi-channel deployment'],
    outcomes: ['Automated customer interaction', 'Reduced support load', 'Structured data capture', 'Integrated workflow triggers'],
  },
  {
    id: 'voice-ai',
    title: 'Voice AI',
    shortTitle: 'Voice AI',
    discipline: 'ai',
    description: 'Voice-powered interfaces that capture, process, and act on spoken information within business workflows.',
    problem: 'Voice data remains unstructured and disconnected from operational systems.',
    builds: 'Xylarc engineers voice intake systems, transcription pipelines, and voice-triggered workflow automation.',
    mechanisms: ['Speech-to-text', 'voice intent recognition', 'structured data extraction', 'workflow triggers', 'multilingual support'],
    outcomes: ['Hands-free data capture', 'Voice-activated workflows', 'Accessible user interfaces', 'Reduced data entry'],
  },
  {
    id: 'document-ai',
    title: 'Document AI / OCR',
    shortTitle: 'Document AI',
    discipline: 'ai',
    description: 'Intelligent document processing that extracts, validates, and routes information from unstructured documents into business systems.',
    problem: 'Manual document processing is slow, error-prone, and creates operational bottlenecks.',
    builds: 'Xylarc engineers document pipelines with OCR, classification, extraction, validation, and system integration.',
    mechanisms: ['OCR engines', 'document classification', 'field extraction', 'validation rules', 'system routing', 'audit trails'],
    outcomes: ['Automated document processing', 'Reduced manual entry', 'Faster operations', 'Audit-ready data'],
  },
  {
    id: 'workflow-automation',
    title: 'Business Workflow Automation',
    shortTitle: 'Workflow Automation',
    discipline: 'automation',
    description: 'End-to-end workflow automation that connects people, systems, and decisions into observable, reliable execution.',
    problem: 'Business operations rely on fragmented manual steps, spreadsheets, and disconnected tools.',
    builds: 'Xylarc designs workflow engines that orchestrate tasks, enforce business rules, manage state, and produce operational visibility.',
    mechanisms: ['State machines', 'event-driven triggers', 'rule engines', 'task orchestration', 'notifications', 'dashboards'],
    outcomes: ['Automated multi-step processes', 'Reduced errors', 'Operational visibility', 'Scalable execution'],
  },
  {
    id: 'whatsapp-automation',
    title: 'WhatsApp Automation',
    shortTitle: 'WhatsApp Automation',
    discipline: 'automation',
    description: 'Business-grade WhatsApp automation for customer communication, appointment booking, notifications, and transactional workflows.',
    problem: 'Customer communication through WhatsApp remains manual, inconsistent, and disconnected from business systems.',
    builds: 'Xylarc engineers WhatsApp Business API integrations with structured flows, payment collection, CRM sync, and operational triggers.',
    mechanisms: ['WhatsApp Business API', 'interactive message flows', 'payment integration', 'CRM sync', 'template management', 'analytics'],
    outcomes: ['Automated customer engagement', 'Payment collection through chat', 'Reduced response time', 'Integrated operations'],
  },
  {
    id: 'browser-automation',
    title: 'Browser Automation',
    shortTitle: 'Browser Automation',
    discipline: 'automation',
    description: 'Programmatic browser control for systems that lack APIs — extracting data, filling forms, and executing workflows through web interfaces.',
    problem: 'Legacy systems and third-party platforms offer no API, forcing manual browser-based work.',
    builds: 'Xylarc engineers headless browser automation with error recovery, session management, and data extraction pipelines.',
    mechanisms: ['Headless browsers', 'DOM interaction', 'session management', 'error recovery', 'data extraction', 'scheduled execution'],
    outcomes: ['Automated legacy system interaction', 'Data extraction without APIs', 'Reduced manual data entry', 'System integration without vendor cooperation'],
  },
  {
    id: 'rpa',
    title: 'Robotic Process Automation',
    shortTitle: 'RPA',
    discipline: 'automation',
    description: 'Structured automation of repetitive digital tasks across desktop, web, and enterprise applications.',
    problem: 'High-volume repetitive tasks consume staff time and introduce human errors.',
    builds: 'Xylarc implements RPA solutions that replicate manual digital workflows with reliability, scheduling, and exception handling.',
    mechanisms: ['Process recording', 'task scheduling', 'exception handling', 'audit logging', 'dashboard monitoring', 'credential management'],
    outcomes: ['Eliminated repetitive tasks', 'Consistent execution', 'Reduced labor costs', 'Audit-ready operations'],
  },
  {
    id: 'integration-engineering',
    title: 'CRM / ERP Integration',
    shortTitle: 'CRM / ERP Integration',
    discipline: 'integration',
    description: 'Connecting CRM, ERP, and business systems into unified data flows that eliminate manual synchronization.',
    problem: 'Business systems operate in silos, causing duplicate data, sync failures, and operational blind spots.',
    builds: 'Xylarc engineers integration layers with bi-directional sync, conflict resolution, and unified data models.',
    mechanisms: ['API connectors', 'webhook pipelines', 'data mapping', 'conflict resolution', 'sync scheduling', 'error handling'],
    outcomes: ['Unified business data', 'Eliminated manual sync', 'Real-time system updates', 'Single source of truth'],
  },
  {
    id: 'api-integration',
    title: 'API Integration',
    shortTitle: 'API Integration',
    discipline: 'integration',
    description: 'Custom API development and third-party API integration for seamless system connectivity.',
    problem: 'Disconnected systems require manual data transfer and prevent automated workflows.',
    builds: 'Xylarc designs RESTful APIs, webhook systems, and integration middleware that connect internal and external platforms.',
    mechanisms: ['REST APIs', 'GraphQL', 'webhook management', 'authentication', 'rate limiting', 'monitoring', 'documentation'],
    outcomes: ['Connected systems', 'Automated data flow', 'Third-party integration', 'Scalable architecture'],
  },
  {
    id: 'custom-saas',
    title: 'Custom SaaS Development',
    shortTitle: 'Custom SaaS',
    discipline: 'product',
    description: 'Purpose-built SaaS platforms designed for specific business domains with multi-tenancy, security, and scalability.',
    problem: 'Generic software fails to address domain-specific workflows, compliance requirements, and operational patterns.',
    builds: 'Xylarc engineers multi-tenant SaaS platforms with domain-specific workflows, role-based access, and integration capabilities.',
    mechanisms: ['Multi-tenant architecture', 'domain modeling', 'RBAC', 'API design', 'billing integration', 'deployment automation'],
    outcomes: ['Domain-specific software', 'Multi-tenant operations', 'Scalable infrastructure', 'Revenue-ready platform'],
  },
  {
    id: 'healthcare-automation',
    title: 'Healthcare Automation',
    shortTitle: 'Healthcare Automation',
    discipline: 'healthcare',
    description: 'Specialized automation for healthcare organizations — patient workflows, clinical communication, diagnostics, and compliance.',
    problem: 'Healthcare operations involve complex regulatory workflows, fragmented systems, and manual patient coordination.',
    builds: 'Xylarc engineers healthcare automation with clinical safety controls, FHIR interoperability, patient communication, and compliance workflows.',
    mechanisms: ['Clinical safety firewalls', 'FHIR/ABDM integration', 'patient communication', 'workflow orchestration', 'compliance controls', 'audit trails'],
    outcomes: ['Automated patient workflows', 'Clinical safety controls', 'Healthcare interoperability', 'Operational efficiency'],
  },
];

export const servicesByDiscipline = serviceDisciplines.map(d => ({
  ...d,
  services: services.filter(s => s.discipline === d.id),
}));

export const servicesData = services.map((s) => ({
  ...s,
  shortDescription: s.description,
  whatWeBuild: s.builds,
}));

