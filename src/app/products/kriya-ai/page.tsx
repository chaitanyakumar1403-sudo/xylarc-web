import { Metadata } from 'next';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { PrimaryButton, SecondaryButton } from '@/components/ui/Button';
import { SceneWrapper } from '@/components/3d/SceneWrapper';
import { KriyaHospitalScene } from '@/components/3d/KriyaHospitalScene';
import { kriyaAiData } from '@/content/products';
import { companyContacts } from '@/content/brand';
import { generatePageMetadata } from '@/lib/metadata';
import styles from '../callmedex/callmedex.module.css';

export const metadata: Metadata = generatePageMetadata({
  title: 'Kriya AI | WhatsApp Hospital Operating System',
  description:
    'Kriya AI is a specialized hospital operating system SaaS platform engineered by Xylarc AI, automating patient scheduling, payment gating, reminders, and EMR synchronization over WhatsApp with a zero-LLM clinical safety firewall.',
  path: '/products/kriya-ai',
});

export default function KriyaAiPage() {
  return (
    <main className="page-wrapper">
      <div className="bg-illumination" />

      <Container>
        {/* ═══ HERO SECTION ═══ */}
        <div className={styles.heroGrid}>
          <div className={styles.heroContent}>
            <div className={styles.heroTagRow}>
              <span className="badge-tag" style={{ background: 'rgba(84, 213, 154, 0.15)', borderColor: 'rgba(84, 213, 154, 0.35)', color: 'var(--success)' }}>
                {kriyaAiData.entityType}
              </span>
              <div className={styles.endorsementBadge} style={{ background: 'rgba(84, 213, 154, 0.12)', borderColor: 'rgba(84, 213, 154, 0.35)', color: 'var(--success)' }}>
                <span className={styles.endorsementDot} style={{ background: '#54d59a', boxShadow: '0 0 8px #54d59a' }} aria-hidden="true" />
                {kriyaAiData.relationship}
              </div>
            </div>

            <h1 className={styles.heroTitle}>
              {kriyaAiData.name}
            </h1>

            <p className={styles.heroTagline} style={{ color: 'var(--success)' }}>
              {kriyaAiData.tagline}
            </p>

            <p className={styles.heroDesc}>
              {kriyaAiData.subheadline}
            </p>

            <div className={styles.heroCtas}>
              <a href="#safety-architecture">
                <PrimaryButton style={{ background: 'var(--success)', borderColor: 'var(--success)' }}>
                  Explore Safety Architecture ↓
                </PrimaryButton>
              </a>
              <Link href="/contact">
                <SecondaryButton>
                  Book Hospital Demo
                </SecondaryButton>
              </Link>
            </div>

            <div className={styles.heroQuickMeta}>
              <span>Direct Channel:</span>
              <a href={companyContacts.products.kriyaAI.emailHref} style={{ color: 'var(--success)' }}>
                {companyContacts.products.kriyaAI.email}
              </a>
            </div>
          </div>

          <div className={styles.heroVisual} style={{ borderColor: 'rgba(84, 213, 154, 0.25)' }}>
            <SceneWrapper
              fallback={
                <div style={{ padding: 'var(--space-8)', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--text-2)' }}>
                  Kriya AI Hospital Operating Layer Visualizer
                </div>
              }
            >
              <KriyaHospitalScene />
            </SceneWrapper>
          </div>
        </div>

        {/* ═══ ARCHITECTURE METRICS STRIP ═══ */}
        <div className={styles.metricsStrip} style={{ borderColor: 'rgba(84, 213, 154, 0.2)', background: 'linear-gradient(90deg, rgba(8, 24, 20, 0.6) 0%, rgba(5, 16, 13, 0.8) 100%)' }}>
          {kriyaAiData.stats?.map((stat, i) => (
            <div key={i} className={styles.metricItem}>
              <span className={styles.metricVal} style={{ color: '#54d59a' }}>{stat.value}</span>
              <span className={styles.metricLabel}>{stat.label}</span>
            </div>
          ))}
        </div>

        {/* ═══ MAJOR DIFFERENTIATOR: ZERO-LLM CLINICAL SAFETY FIREWALL ═══ */}
        <GlassPanel id="safety-architecture" style={{ padding: 'var(--space-8)', marginBottom: 'var(--space-20)', borderColor: 'rgba(84, 213, 154, 0.35)', scrollMarginTop: '100px' }}>
          <div style={{ maxWidth: '850px' }}>
            <span className="badge-tag" style={{ marginBottom: 'var(--space-3)', background: 'rgba(84, 213, 154, 0.15)', color: 'var(--success)', borderColor: 'rgba(84, 213, 154, 0.3)' }}>
              Core Technical Differentiator
            </span>
            <h2 style={{ fontSize: 'var(--text-2xl)', fontWeight: 600, color: 'var(--text-0)', marginBottom: 'var(--space-3)' }}>
              Zero-LLM Clinical Safety Firewall
            </h2>
            <p style={{ color: 'var(--text-1)', fontSize: 'var(--text-sm)', lineHeight: 'var(--leading-relaxed)', marginBottom: 'var(--space-6)' }}>
              Kriya AI employs a deterministic rule engine before any generative AI processing. Patient booking, medical emergency routing, red-flagging, and clinical data intake are handled via validated, non-probabilistic decision trees to prevent hallucination risk during patient triage.
            </p>

            <div className="grid-3">
              <div style={{ padding: 'var(--space-4)', borderRadius: 'var(--radius-md)', background: 'var(--surface)', border: '1px solid var(--line)' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--cyan)', marginBottom: '4px' }}>01. Intake Gate</div>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-1)' }}>Deterministic Keyword & Intent Triage</div>
              </div>
              <div style={{ padding: 'var(--space-4)', borderRadius: 'var(--radius-md)', background: 'var(--surface)', border: '1px solid var(--line)' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: '#54d59a', marginBottom: '4px' }}>02. Rule Validation</div>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-1)' }}>Strict Protocol Match before LLM Formatting</div>
              </div>
              <div style={{ padding: 'var(--space-4)', borderRadius: 'var(--radius-md)', background: 'var(--surface)', border: '1px solid var(--line)' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--blue-1)', marginBottom: '4px' }}>03. Secure Execution</div>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-1)' }}>EMR Write Verification & Audit Trails</div>
              </div>
            </div>
          </div>
        </GlassPanel>

        {/* ═══ VERIFIED CAPABILITIES ═══ */}
        <div style={{ marginBottom: 'var(--space-20)' }}>
          <SectionHeading
            eyebrow="WhatsApp Operating Capabilities"
            title="Hospital Patient Orchestration Modules"
            subtitle="Features engineered specifically for hospital networks, specialty clinics, and diagnostic centers."
          />

          <div className="grid-3" style={{ marginTop: 'var(--space-8)' }}>
            {kriyaAiData.verifiedCapabilities.map((cap, i) => (
              <GlassPanel key={i} hover>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-3)' }}>
                  <span className="badge-tag" style={{ fontSize: '10px' }}>
                    WhatsApp Module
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

        {/* ═══ MATURITY & QUALIFIED MATRIX ═══ */}
        <div style={{ marginBottom: 'var(--space-20)' }}>
          <SectionHeading
            eyebrow="Technical Transparency"
            title="Deployment & Feature Status Matrix"
            subtitle="Clear classification of verified production features versus configuration-dependent options."
          />

          <div className="grid-3" style={{ marginTop: 'var(--space-8)' }}>
            {kriyaAiData.qualifiedCapabilities.map((qual, i) => (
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

        {/* ═══ KRIYA AI DIRECT CHANNEL ═══ */}
        <div className={styles.kriyaContactModule}>
          <div className={styles.contactGrid}>
            <div>
              <div className={styles.contactLabel}>{companyContacts.products.kriyaAI.label}</div>
              <a
                href={companyContacts.products.kriyaAI.emailHref}
                className={`${styles.contactEmailLink} ${styles.kriyaEmailLink}`}
                aria-label="Email Kriya AI team"
              >
                <span>✉</span> {companyContacts.products.kriyaAI.email}
              </a>
              <p className={styles.contactDesc}>
                {companyContacts.products.kriyaAI.description}
              </p>
            </div>
            <div className={styles.contactActions}>
              <a href={companyContacts.products.kriyaAI.emailHref}>
                <PrimaryButton style={{ width: '100%', justifyContent: 'center', background: 'var(--success)', borderColor: 'var(--success)' }}>
                  Email Kriya AI Team
                </PrimaryButton>
              </a>
              <Link href="/contact">
                <SecondaryButton style={{ width: '100%', justifyContent: 'center' }}>
                  Book Hospital Demo
                </SecondaryButton>
              </Link>
            </div>
          </div>
        </div>

        {/* ═══ CTA ═══ */}
        <div style={{ textAlign: 'center', maxWidth: '650px', marginInline: 'auto' }}>
          <h2 style={{ fontSize: 'var(--text-3xl)', fontWeight: 600, color: 'var(--text-0)', marginBottom: 'var(--space-3)' }}>Deploy Kriya AI On WhatsApp</h2>
          <p style={{ color: 'var(--text-2)', fontSize: 'var(--text-sm)', marginBottom: 'var(--space-8)' }}>
            Transform your hospital patient communication into a structured, automated operating system.
          </p>
          <Link href="/contact">
            <PrimaryButton size="lg" style={{ background: 'var(--success)', borderColor: 'var(--success)' }}>
              Schedule Kriya AI Demonstration
            </PrimaryButton>
          </Link>
        </div>
      </Container>
    </main>
  );
}
