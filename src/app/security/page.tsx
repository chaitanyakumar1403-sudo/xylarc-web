import { Metadata } from 'next';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { PrimaryButton } from '@/components/ui/Button';
import { SceneWrapper } from '@/components/3d/SceneWrapper';
import { SecurityShield } from '@/components/3d/SecurityShield';
import { generatePageMetadata } from '@/lib/metadata';

export const metadata: Metadata = generatePageMetadata({
  title: 'Security Architecture & Data Governance',
  description: 'Evidence-driven security engineering: multi-tenant isolation, Zero-LLM safety firewalls, encrypted API webhooks, audit trails, and strict credential management.',
  path: '/security',
});

export default function SecurityPage() {
  const securityPillars = [
    {
      title: 'Tenant Isolation Architecture',
      description: 'Strict logical database separation and schema partitioning ensure data from one client organization can never bleed into another.',
    },
    {
      title: 'Zero-LLM Safety Firewall',
      description: 'Non-probabilistic rule engine intercepts intake queries to eliminate AI hallucination risks in clinical and financial workflows.',
    },
    {
      title: 'Encryption & Key Vaulting',
      description: 'TLS 1.3 encryption in transit for all webhooks and APIs, paired with AES-256 static secret vaulting for legacy system credentials.',
    },
    {
      title: 'Audit Logging & Transparency',
      description: 'Immutable, timestamped event logs for every workflow execution, agent decision, and automated database transaction.',
    },
    {
      title: 'Rate Limiting & DDoS Defense',
      description: 'Granular IP and API-token rate limiting to prevent brute-force exploitation, credential stuffing, and service disruption.',
    },
    {
      title: 'Data Minimization Protocol',
      description: 'We process only the exact fields required for workflow execution, purging transient data payloads immediately after completion.',
    },
  ];

  return (
    <main className="page-wrapper">
      <div className="bg-illumination" />

      <Container>
        {/* Header */}
        <div style={{ maxWidth: '900px', marginInline: 'auto', marginBottom: 'var(--space-12)', textAlign: 'center' }}>
          <SectionHeading
            eyebrow="Security Engineering"
            title="Evidence-Driven Security Architecture"
            subtitle="We do not make exaggerated claims of absolute immunity. We build multi-layered technical controls, strict data isolation, and defensible audit logging into every system."
          />
        </div>

        {/* 3D Shield Hero */}
        <div className="grid-12" style={{ marginBottom: 'var(--space-20)' }}>
          <div className="col-span-6">
            <h2 style={{ fontSize: 'var(--text-3xl)', fontWeight: 600, color: 'var(--text-0)', marginBottom: 'var(--space-4)' }}>
              Defensible Technical Discipline
            </h2>
            <p style={{ color: 'var(--text-1)', fontSize: 'var(--text-sm)', lineHeight: 'var(--leading-relaxed)', marginBottom: 'var(--space-6)' }}>
              Xylarc AI designs intelligent automation for enterprise and healthcare environments where security is non-negotiable. Our security controls focus on data minimization, zero-trust API access, and strict isolation.
            </p>

            <div style={{ padding: 'var(--space-6)', borderRadius: 'var(--radius-lg)', background: 'var(--surface)', border: '1px solid var(--line)' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--cyan)', fontWeight: 600, marginBottom: 'var(--space-3)' }}>Core Engineering Principles</div>
              <ul style={{ fontSize: 'var(--text-xs)', color: 'var(--text-1)', display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', paddingLeft: 'var(--space-4)' }}>
                <li>Zero-trust API authorization on every endpoint</li>
                <li>No exposure of third-party API credentials on client devices</li>
                <li>Immediate transient payload destruction post-execution</li>
                <li>Strict HIPAA / ABDM alignment for healthcare software</li>
              </ul>
            </div>
          </div>

          <div className="col-span-6" style={{ height: '400px', borderRadius: 'var(--radius-xl)', border: '1px solid var(--line)', background: 'var(--surface-card)', overflow: 'hidden' }}>
            <SceneWrapper fallback={<div style={{ padding: 'var(--space-8)', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--text-2)' }}>Security Architecture Shield</div>}>
              <SecurityShield />
            </SceneWrapper>
          </div>
        </div>

        {/* Security Pillars Grid */}
        <div style={{ marginBottom: 'var(--space-20)' }}>
          <SectionHeading
            eyebrow="Technical Controls"
            title="Six Core Security Pillars"
            subtitle="Concrete implementation details governing all Xylarc software and SaaS platforms."
          />

          <div className="grid-3" style={{ marginTop: 'var(--space-8)' }}>
            {securityPillars.map((pillar, idx) => (
              <GlassPanel key={idx} hover style={{ padding: 'var(--space-6)' }}>
                <span className="badge-tag" style={{ fontSize: '10px', marginBottom: 'var(--space-3)' }}>
                  Pillar 0{idx + 1}
                </span>
                <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 600, color: 'var(--text-0)', marginBottom: 'var(--space-2)' }}>{pillar.title}</h3>
                <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-2)', lineHeight: 'var(--leading-relaxed)' }}>{pillar.description}</p>
              </GlassPanel>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div style={{ textAlign: 'center', maxWidth: '650px', marginInline: 'auto' }}>
          <h2 style={{ fontSize: 'var(--text-3xl)', fontWeight: 600, color: 'var(--text-0)', marginBottom: 'var(--space-3)' }}>Request a Security & Compliance Assessment</h2>
          <p style={{ color: 'var(--text-2)', fontSize: 'var(--text-sm)', marginBottom: 'var(--space-8)' }}>
            Our engineering team will provide detailed data flow diagrams and answer your enterprise security questionnaire.
          </p>
          <Link href="/contact">
            <PrimaryButton size="lg">Book Security Consultation</PrimaryButton>
          </Link>
        </div>
      </Container>
    </main>
  );
}
