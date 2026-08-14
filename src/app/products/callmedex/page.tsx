import { Metadata } from 'next';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { PrimaryButton, SecondaryButton } from '@/components/ui/Button';
import { SceneWrapper } from '@/components/3d/SceneWrapper';
import { ProductOrbit } from '@/components/3d/ProductOrbit';
import { callMedexData } from '@/content/products';
import { companyContacts } from '@/content/brand';
import { generatePageMetadata } from '@/lib/metadata';
import styles from './callmedex.module.css';

export const metadata: Metadata = generatePageMetadata({
  title: 'CallMedex | AI-Native Healthcare Orchestration Platform',
  description: callMedexData.description,
  path: '/products/callmedex',
});

export default function CallMedexPage() {
  return (
    <main className="page-wrapper">
      <div className="bg-illumination" />

      <Container>
        {/* Hero Section */}
        <div className="grid-12" style={{ marginBottom: 'var(--space-20)' }}>
          <div className="col-span-7">
            <div className={styles.heroTagRow}>
              <span className="badge-tag">Healthcare Platform</span>
              <span className="status-tag active">{callMedexData.badge}</span>
            </div>

            <h1 className={styles.heroTitle}>
              {callMedexData.name}
            </h1>

            <p className={styles.heroTagline}>
              {callMedexData.tagline}
            </p>

            <p className={styles.heroDesc}>
              {callMedexData.description}
            </p>

            <div className={styles.heroCtas}>
              <Link href="/contact">
                <PrimaryButton>Request CallMedex Architecture Brief</PrimaryButton>
              </Link>
              <Link href="/security">
                <SecondaryButton>Review Security & Compliance</SecondaryButton>
              </Link>
            </div>
          </div>

          <div className={`col-span-5 ${styles.heroVisual}`}>
            <SceneWrapper fallback={<div style={{ padding: 'var(--space-8)', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--text-2)' }}>Healthcare Orchestration Visualizer</div>}>
              <ProductOrbit />
            </SceneWrapper>
          </div>
        </div>

        {/* Problem & Solution Block */}
        <div className="grid-2" style={{ marginBottom: 'var(--space-20)' }}>
          <GlassPanel className={styles.probCard}>
            <h2 className={styles.cardHeader}>
              <span className={styles.dotRed} aria-hidden="true" />
              The Healthcare Fragmentation Problem
            </h2>
            <p className={styles.cardText}>
              {callMedexData.problem}
            </p>
          </GlassPanel>

          <GlassPanel className={styles.solCard}>
            <h2 className={styles.cardHeader}>
              <span className={styles.dotBlue} aria-hidden="true" />
              The CallMedex Solution
            </h2>
            <p className={styles.cardText}>
              {callMedexData.solution}
            </p>
          </GlassPanel>
        </div>

        {/* Verified Capabilities */}
        <div style={{ marginBottom: 'var(--space-20)' }}>
          <SectionHeading
            eyebrow="Verified System Capabilities"
            title="Production Orchestration Modules"
            subtitle="Capabilities implemented and qualified within CallMedex architecture."
          />

          <div className="grid-3" style={{ marginTop: 'var(--space-8)' }}>
            {callMedexData.verifiedCapabilities.map((cap, i) => (
              <GlassPanel key={i} hover>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-3)' }}>
                  <span className="badge-tag" style={{ fontSize: '10px' }}>
                    Healthcare Module
                  </span>
                  <span className="status-tag active">
                    Active
                  </span>
                </div>
                <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 600, color: 'var(--text-0)', marginBottom: 'var(--space-2)' }}>{cap.title}</h3>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-2)', lineHeight: 'var(--leading-relaxed)' }}>{cap.description}</p>
              </GlassPanel>
            ))}
          </div>
        </div>

        {/* Maturity & Qualified Capabilities Breakdown */}
        <div style={{ marginBottom: 'var(--space-20)' }}>
          <SectionHeading
            eyebrow="Technical Transparency"
            title="Capability Maturity Matrix"
            subtitle="Xylarc AI maintains strict engineering disclosure. We clearly separate active production modules from configuration-dependent and roadmap capabilities."
          />

          <div className="grid-3" style={{ marginTop: 'var(--space-8)' }}>
            {callMedexData.qualifiedCapabilities.map((qual, i) => (
              <GlassPanel key={i}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-3)' }}>
                  <span style={{ fontSize: 'var(--text-xs)', fontFamily: 'var(--font-mono)', fontWeight: 600, color: 'var(--text-0)' }}>{qual.title}</span>
                  <span className={`status-tag ${qual.status === 'Configuration Dependent' ? 'warning' : ''}`}>
                    {qual.status}
                  </span>
                </div>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-2)', lineHeight: 'var(--leading-relaxed)' }}>{qual.description}</p>
              </GlassPanel>
            ))}
          </div>
        </div>

        {/* Integration Protocols */}
        <GlassPanel style={{ padding: 'var(--space-8)', marginBottom: 'var(--space-20)' }}>
          <div style={{ maxWidth: '800px' }}>
            <h2 style={{ fontSize: 'var(--text-2xl)', fontWeight: 600, color: 'var(--text-0)', marginBottom: 'var(--space-3)' }}>Supported Integration Protocols</h2>
            <p style={{ color: 'var(--text-1)', fontSize: 'var(--text-sm)', marginBottom: 'var(--space-6)', lineHeight: 'var(--leading-relaxed)' }}>
              CallMedex connects to existing clinical infrastructure using industry-standard health data standards and custom secure webhooks.
            </p>
            <div className={styles.protocolGrid}>
              {['HL7 / FHIR', 'ABDM M1/M2/M3', 'DICOM / PACS', 'REST / Webhook'].map((proto, idx) => (
                <div key={idx} className={styles.protoBox}>
                  {proto}
                </div>
              ))}
            </div>
          </div>
        </GlassPanel>

        {/* CallMedex Product Contact & Architecture Inquiries */}
        <div className={styles.contactModule}>
          <div className={styles.contactGrid}>
            <div>
              <div className={styles.contactLabel}>{companyContacts.products.callmedex.label}</div>
              <a
                href={companyContacts.products.callmedex.emailHref}
                className={styles.contactEmailLink}
                aria-label="Email CallMedex team"
              >
                <span>✉</span> {companyContacts.products.callmedex.email}
              </a>
              <p className={styles.contactDesc}>
                {companyContacts.products.callmedex.description}
              </p>
            </div>
            <div className={styles.contactActions}>
              <a href={companyContacts.products.callmedex.emailHref}>
                <PrimaryButton style={{ width: '100%', justifyContent: 'center' }}>
                  Email CallMedex Team
                </PrimaryButton>
              </a>
              <Link href="/contact">
                <SecondaryButton style={{ width: '100%', justifyContent: 'center' }}>
                  Request Solution Brief
                </SecondaryButton>
              </Link>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div style={{ textAlign: 'center', maxWidth: '650px', marginInline: 'auto' }}>
          <h2 style={{ fontSize: 'var(--text-3xl)', fontWeight: 600, color: 'var(--text-0)', marginBottom: 'var(--space-3)' }}>Deploy CallMedex For Your Network</h2>
          <p style={{ color: 'var(--text-2)', fontSize: 'var(--text-sm)', marginBottom: 'var(--space-8)' }}>
            Consult with Xylarc AI engineers to evaluate CallMedex integration for your diagnostic chain, hospital network, or healthcare ecosystem.
          </p>
          <Link href="/contact">
            <PrimaryButton size="lg">Schedule Technical Consultation</PrimaryButton>
          </Link>
        </div>
      </Container>
    </main>
  );
}
