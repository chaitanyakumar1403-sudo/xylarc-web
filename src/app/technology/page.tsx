import { Metadata } from 'next';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { PrimaryButton } from '@/components/ui/Button';
import { SceneWrapper } from '@/components/3d/SceneWrapper';
import { ArchitectureScene } from '@/components/3d/ArchitectureScene';
import { generatePageMetadata } from '@/lib/metadata';

export const metadata: Metadata = generatePageMetadata({
  title: 'Technology Architecture & Engineering Credibility',
  description: 'Technical architecture of Xylarc AI systems: AI agents, LLM orchestration, workflow execution engines, browser automation, RPA, and secure API integration mesh.',
  path: '/technology',
});

export default function TechnologyPage() {
  const stackLayers = [
    {
      title: '01. Experience & Interface Layer',
      tech: ['Next.js App Router', 'React 19', 'Three.js / R3F', 'WhatsApp Cloud API', 'Webhooks', 'REST / GraphQL APIs'],
      description: 'Unified user & system intake channels ensuring low-latency communication across multi-tenant touchpoints.',
    },
    {
      title: '02. AI & Rule Engine Gate',
      tech: ['Deterministic Rule Firewall', 'LLM Orchestration', 'Custom Prompt Guard', 'JSON Schema Validation'],
      description: 'Zero-hallucination intake routing that filters non-probabilistic requests before invoking AI model inference.',
    },
    {
      title: '03. Workflow Orchestration Engine',
      tech: ['State Machine Engine', 'Distributed Queue (Redis/BullMQ)', 'Event-Driven Bus', 'Task Boundary Guard'],
      description: 'Reliable transaction processing, retries, and state persistence for asynchronous background executions.',
    },
    {
      title: '04. Integration & Tool Execution Mesh',
      tech: ['Playwright Browser Automation', 'Custom RPA Drivers', 'REST/SOAP Integration', 'OCR / Vision Pipeline'],
      description: 'Direct interface with legacy software, headless browsers, enterprise ERPs, and third-party APIs.',
    },
    {
      title: '05. Data Governance & Security Shield',
      tech: ['PostgreSQL / Prisma', 'Role-Based Access Control (RBAC)', 'AES-256 Encryption', 'Audit Trail Logging'],
      description: 'Strict tenant isolation, credential vaulting, and compliance-aware data minimization.',
    },
  ];

  return (
    <main className="page-wrapper">
      <div className="bg-illumination" />

      <Container>
        {/* Header */}
        <div style={{ maxWidth: '900px', marginInline: 'auto', marginBottom: 'var(--space-12)', textAlign: 'center' }}>
          <SectionHeading
            eyebrow="System Architecture"
            title="Engineered for Deterministic Action"
            subtitle="How Xylarc AI bridges high-level AI reasoning with low-level enterprise execution engines."
          />
        </div>

        {/* 3D Architecture Visualizer */}
        <div className="grid-12" style={{ marginBottom: 'var(--space-20)' }}>
          <div className="col-span-6">
            <h2 style={{ fontSize: 'var(--text-3xl)', fontWeight: 600, color: 'var(--text-0)', marginBottom: 'var(--space-4)' }}>
              Layered Technical Pipeline
            </h2>
            <p style={{ color: 'var(--text-1)', fontSize: 'var(--text-sm)', lineHeight: 'var(--leading-relaxed)', marginBottom: 'var(--space-6)' }}>
              Our architecture isolates intelligence from execution. By decoupling decision logic from system integrations, Xylarc systems deliver zero-hallucination reliability across critical business processes.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
              <div style={{ padding: 'var(--space-4)', borderRadius: 'var(--radius-md)', background: 'var(--surface)', border: '1px solid var(--line)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--blue-1)' }}>Inputs & Events</span>
                <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-2)' }}>&rarr; Deterministic Rule Check</span>
              </div>
              <div style={{ padding: 'var(--space-4)', borderRadius: 'var(--radius-md)', background: 'var(--surface)', border: '1px solid var(--line)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--cyan)' }}>AI / Reasoning</span>
                <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-2)' }}>&rarr; Structured Tool Output</span>
              </div>
              <div style={{ padding: 'var(--space-4)', borderRadius: 'var(--radius-md)', background: 'var(--surface)', border: '1px solid var(--line)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--success)' }}>Execution</span>
                <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-2)' }}>&rarr; API / Browser / RPA Action</span>
              </div>
            </div>
          </div>

          <div className="col-span-6" style={{ height: '400px', borderRadius: 'var(--radius-xl)', border: '1px solid var(--line)', background: 'var(--surface-card)', overflow: 'hidden' }}>
            <SceneWrapper fallback={<div style={{ padding: 'var(--space-8)', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--text-2)' }}>3D Architecture Visualizer</div>}>
              <ArchitectureScene />
            </SceneWrapper>
          </div>
        </div>

        {/* Stack Layers List */}
        <div style={{ marginBottom: 'var(--space-20)' }}>
          <SectionHeading
            eyebrow="Technical Stack Breakdown"
            title="Five-Tier Architecture Stack"
            subtitle="Deep technical transparency into how Xylarc builds production software."
          />

          <div className="grid-3" style={{ marginTop: 'var(--space-8)' }}>
            {stackLayers.map((layer, idx) => (
              <GlassPanel key={idx} hover style={{ padding: 'var(--space-6)' }}>
                <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 600, color: 'var(--text-0)', marginBottom: 'var(--space-2)' }}>{layer.title}</h3>
                <p style={{ color: 'var(--text-2)', fontSize: 'var(--text-xs)', lineHeight: 'var(--leading-relaxed)', marginBottom: 'var(--space-4)' }}>{layer.description}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)', paddingTop: 'var(--space-3)', borderTop: '1px solid var(--line)' }}>
                  {layer.tech.map((t, tIdx) => (
                    <span key={tIdx} className="badge-tag" style={{ fontSize: '10px' }}>
                      {t}
                    </span>
                  ))}
                </div>
              </GlassPanel>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div style={{ textAlign: 'center', maxWidth: '650px', marginInline: 'auto' }}>
          <h2 style={{ fontSize: 'var(--text-3xl)', fontWeight: 600, color: 'var(--text-0)', marginBottom: 'var(--space-3)' }}>Review Our Technical Specifications</h2>
          <p style={{ color: 'var(--text-2)', fontSize: 'var(--text-sm)', marginBottom: 'var(--space-8)' }}>
            Schedule a technical deep dive with our engineering team to review system diagrams, security protocols, and integration feasibility.
          </p>
          <Link href="/contact">
            <PrimaryButton size="lg">Book Architecture Review</PrimaryButton>
          </Link>
        </div>
      </Container>
    </main>
  );
}
