import { Metadata } from 'next';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { PrimaryButton, SecondaryButton } from '@/components/ui/Button';
import { SceneWrapper } from '@/components/3d/SceneWrapper';
import { CallMedexSystemScene } from '@/components/3d/CallMedexSystemScene';
import { callMedexData } from '@/content/products';
import { companyContacts } from '@/content/brand';
import { generatePageMetadata } from '@/lib/metadata';
import styles from './callmedex.module.css';

export const metadata: Metadata = generatePageMetadata({
  title: 'CallMedex | AI-Native Healthcare Orchestration Platform',
  description:
    'CallMedex is a major healthcare technology business engineered by Xylarc AI, orchestrating diagnostics, phlebotomy spatial dispatch, telemedicine, dark-store pharmacy fulfillment, and ABDM interoperability.',
  path: '/products/callmedex',
});

export default function CallMedexPage() {
  return (
    <main className="page-wrapper">
      <div className="bg-illumination" />

      <Container>
        {/* ═══ HERO SECTION: STANDALONE BUSINESS AUTHORITY ═══ */}
        <div className={styles.heroGrid}>
          <div className={styles.heroContent}>
            <div className={styles.heroTagRow}>
              <span className="badge-tag" style={{ background: 'rgba(22, 140, 255, 0.15)', borderColor: 'rgba(22, 140, 255, 0.35)' }}>
                {callMedexData.entityType}
              </span>
              <div className={styles.endorsementBadge}>
                <span className={styles.endorsementDot} aria-hidden="true" />
                {callMedexData.relationship}
              </div>
            </div>

            <h1 className={styles.heroTitle}>
              {callMedexData.name}
            </h1>

            <p className={styles.heroTagline}>
              {callMedexData.tagline}
            </p>

            <p className={styles.heroDesc}>
              {callMedexData.subheadline}
            </p>

            <div className={styles.heroCtas}>
              <a href="#architecture">
                <PrimaryButton>Explore Architecture ↓</PrimaryButton>
              </a>
              <a
                href={companyContacts.products.callmedex.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit external CallMedex website (opens in new tab)"
              >
                <SecondaryButton>
                  Visit CallMedex.com ↗
                </SecondaryButton>
              </a>
              <Link href="/contact">
                <SecondaryButton>
                  Discuss Deployment
                </SecondaryButton>
              </Link>
            </div>

            <div className={styles.heroQuickMeta}>
              <span>Direct Channel:</span>
              <a href={companyContacts.products.callmedex.emailHref}>
                {companyContacts.products.callmedex.email}
              </a>
            </div>
          </div>

          <div className={styles.heroVisual}>
            <SceneWrapper
              fallback={
                <div style={{ padding: 'var(--space-8)', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--text-2)' }}>
                  CallMedex Healthcare Orchestration System Visualizer
                </div>
              }
            >
              <CallMedexSystemScene />
            </SceneWrapper>
          </div>
        </div>

        {/* ═══ ARCHITECTURE METRICS STRIP ═══ */}
        <div className={styles.metricsStrip}>
          {callMedexData.stats?.map((stat, i) => (
            <div key={i} className={styles.metricItem}>
              <span className={styles.metricVal}>{stat.value}</span>
              <span className={styles.metricLabel}>{stat.label}</span>
            </div>
          ))}
        </div>

        {/* ═══ THE FRAGMENTATION PROBLEM VS CALLMEDEX SOLUTION ═══ */}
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

        {/* ═══ VERIFIED SYSTEM CAPABILITIES ═══ */}
        <div id="architecture" style={{ marginBottom: 'var(--space-20)', scrollMarginTop: '100px' }}>
          <SectionHeading
            eyebrow="Verified System Capabilities"
            title="Production Orchestration Architecture"
            subtitle="Engineered and qualified modules running within the CallMedex healthcare infrastructure."
          />

          <div className="grid-3" style={{ marginTop: 'var(--space-8)' }}>
            {callMedexData.verifiedCapabilities.map((cap, i) => (
              <GlassPanel key={i} hover>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-3)' }}>
                  <span className="badge-tag" style={{ fontSize: '10px' }}>
                    {cap.category || 'Healthcare Module'}
                  </span>
                  <span className="status-tag active">
                    Verified Active
                  </span>
                </div>
                <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 600, color: 'var(--text-0)', marginBottom: 'var(--space-2)' }}>{cap.title}</h3>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-2)', lineHeight: 'var(--leading-relaxed)' }}>{cap.description}</p>
              </GlassPanel>
            ))}
          </div>
        </div>

        {/* ═══ CAPABILITY MATURITY MATRIX ═══ */}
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

        {/* ═══ EXTERNAL LIVE BUSINESS PANEL: CALLMEDEX.COM ═══ */}
        <section className={styles.externalPortalPanel} aria-labelledby="live-portal-heading">
          <div className={styles.externalPortalGlow} aria-hidden="true" />
          <div className={styles.portalGrid}>
            <div>
              <div className={styles.portalBadge}>
                <span className={styles.endorsementDot} style={{ background: '#00e5ff', boxShadow: '0 0 8px #00e5ff' }} aria-hidden="true" />
                Live Standalone Healthcare Business
              </div>
              <h2 id="live-portal-heading" className={styles.portalTitle}>
                Experience the Live CallMedex Platform
              </h2>
              <p className={styles.portalDesc}>
                CallMedex operates as its own dedicated consumer and provider healthcare ecosystem. Discover live diagnostic booking, home sample collection, video consultations, and e-pharmacy fulfillment.
              </p>

              <div className={styles.portalServicesList}>
                {['Diagnostics & Lab Tests', 'Home Phlebotomy Collection', 'Verified Doctor Video Consult', 'E-Prescription & Pharmacy', 'ABHA Health Records'].map((s, idx) => (
                  <span key={idx} className={styles.portalServicePill}>
                    ✓ {s}
                  </span>
                ))}
              </div>
            </div>

            <div className={styles.portalActions}>
              <div className={styles.portalDestinationBox}>
                <div className={styles.portalDestUrl}>www.callmedex.com</div>
                <div className={styles.portalDestSub}>
                  Direct external destination for patients, diagnostic labs, clinics, and healthcare providers.
                </div>
                <a
                  href={companyContacts.products.callmedex.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit external CallMedex website (opens in new tab)"
                  style={{ width: '100%' }}
                >
                  <PrimaryButton size="lg" style={{ width: '100%', justifyContent: 'center' }}>
                    Visit CallMedex.com ↗
                  </PrimaryButton>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ SUPPORTED INTEGRATION PROTOCOLS ═══ */}
        <GlassPanel style={{ padding: 'var(--space-8)', marginBottom: 'var(--space-20)' }}>
          <div style={{ maxWidth: '800px' }}>
            <h2 style={{ fontSize: 'var(--text-2xl)', fontWeight: 600, color: 'var(--text-0)', marginBottom: 'var(--space-3)' }}>Supported Integration Protocols</h2>
            <p style={{ color: 'var(--text-1)', fontSize: 'var(--text-sm)', marginBottom: 'var(--space-6)', lineHeight: 'var(--leading-relaxed)' }}>
              CallMedex connects to existing clinical infrastructure using industry-standard health data standards and custom secure webhooks.
            </p>
            <div className={styles.protocolGrid}>
              {['HL7 / FHIR R4', 'ABDM M1 / M2 / M3', 'DICOM / PACS', 'PostGIS REST Webhooks'].map((proto, idx) => (
                <div key={idx} className={styles.protoBox}>
                  {proto}
                </div>
              ))}
            </div>
          </div>
        </GlassPanel>

        {/* ═══ CALLMEDEX CONTACT & ARCHITECTURE INQUIRIES ═══ */}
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

        {/* ═══ DEPLOYMENT CTA ═══ */}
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
