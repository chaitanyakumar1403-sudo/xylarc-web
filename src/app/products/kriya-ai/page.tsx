import { Metadata } from 'next';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { PrimaryButton, SecondaryButton } from '@/components/ui/Button';
import { SceneWrapper } from '@/components/3d/SceneWrapper';
import { SecurityShield } from '@/components/3d/SecurityShield';
import { kriyaAiData } from '@/content/products';
import { companyContacts } from '@/content/brand';
import { generatePageMetadata } from '@/lib/metadata';
import styles from '../callmedex/callmedex.module.css';

export const metadata: Metadata = generatePageMetadata({
  title: 'Kriya AI | WhatsApp Hospital Operating System',
  description: kriyaAiData.description,
  path: '/products/kriya-ai',
});

export default function KriyaAiPage() {
  return (
    <main className="page-wrapper">
      <div className="bg-illumination" />

      <Container>
        {/* Hero Section */}
        <div className="grid-12" style={{ marginBottom: 'var(--space-20)' }}>
          <div className="col-span-7">
            <div className={styles.heroTagRow}>
              <span className="badge-tag">WhatsApp Hospital OS</span>
              <span className="status-tag active">{kriyaAiData.badge}</span>
            </div>

            <h1 className={styles.heroTitle}>
              {kriyaAiData.name}
            </h1>

            <p className={styles.heroTagline}>
              {kriyaAiData.tagline}
            </p>

            <p className={styles.heroDesc}>
              {kriyaAiData.description}
            </p>

            <div className={styles.heroCtas}>
              <Link href="/contact">
                <PrimaryButton>Request Kriya AI Technical Overview</PrimaryButton>
              </Link>
              <Link href="/security">
                <SecondaryButton>Safety Architecture</SecondaryButton>
              </Link>
            </div>
          </div>

          <div className={`col-span-5 ${styles.heroVisual}`}>
            <SceneWrapper fallback={<div style={{ padding: 'var(--space-8)', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--text-2)' }}>Zero-LLM Safety Firewall Visualizer</div>}>
              <SecurityShield />
            </SceneWrapper>
          </div>
        </div>

        {/* Major Differentiator: Zero-LLM Clinical Safety Firewall */}
        <GlassPanel style={{ padding: 'var(--space-8)', marginBottom: 'var(--space-20)', borderColor: 'rgba(85, 220, 255, 0.3)' }}>
          <div style={{ maxWidth: '800px' }}>
            <span className="badge-tag" style={{ marginBottom: 'var(--space-3)' }}>
              Core Technical Differentiator
            </span>
            <h2 style={{ fontSize: 'var(--text-2xl)', fontWeight: 600, color: 'var(--text-0)', marginBottom: 'var(--space-3)' }}>
              Zero-LLM Clinical Safety Firewall
            </h2>
            <p style={{ color: 'var(--text-1)', fontSize: 'var(--text-sm)', lineHeight: 'var(--leading-relaxed)', marginBottom: 'var(--space-6)' }}>
              Kriya AI employs a deterministic rule engine before any generative AI processing. Patient booking, medical emergency routing, and clinical data intake are handled via validated, non-probabilistic decision trees to prevent hallucination risk during patient triage.
            </p>

            <div className="grid-3">
              <div style={{ padding: 'var(--space-4)', borderRadius: 'var(--radius-md)', background: 'var(--surface)', border: '1px solid var(--line)' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--cyan)', marginBottom: '4px' }}>01. Intake Gate</div>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-1)' }}>Deterministic Keyword & Intent Filtering</div>
              </div>
              <div style={{ padding: 'var(--space-4)', borderRadius: 'var(--radius-md)', background: 'var(--surface)', border: '1px solid var(--line)' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--blue-1)', marginBottom: '4px' }}>02. Rule Validation</div>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-1)' }}>Strict Protocol Match before LLM Processing</div>
              </div>
              <div style={{ padding: 'var(--space-4)', borderRadius: 'var(--radius-md)', background: 'var(--surface)', border: '1px solid var(--line)' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--success)', marginBottom: '4px' }}>03. Secure Execution</div>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-1)' }}>EMR Write Validation & Audit Logged</div>
              </div>
            </div>
          </div>
        </GlassPanel>

        {/* Verified Capabilities */}
        <div style={{ marginBottom: 'var(--space-20)' }}>
          <SectionHeading
            eyebrow="WhatsApp Operating Capabilities"
            title="Hospital Patient Orchestration Modules"
            subtitle="Features engineered specifically for hospital networks, clinics, and diagnostic centers."
          />

          <div className="grid-3" style={{ marginTop: 'var(--space-8)' }}>
            {kriyaAiData.verifiedCapabilities.map((cap, i) => (
              <GlassPanel key={i} hover>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-3)' }}>
                  <span className="badge-tag" style={{ fontSize: '10px' }}>
                    WhatsApp Module
                  </span>
                  <span className="status-tag active">
                    Verified
                  </span>
                </div>
                <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 600, color: 'var(--text-0)', marginBottom: 'var(--space-2)' }}>{cap.title}</h3>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-2)', lineHeight: 'var(--leading-relaxed)' }}>{cap.description}</p>
              </GlassPanel>
            ))}
          </div>
        </div>

        {/* Qualified & Roadmap Transparency */}
        <div style={{ marginBottom: 'var(--space-20)' }}>
          <SectionHeading
            eyebrow="Technical Transparency"
            title="Deployment & Feature Status Matrix"
            subtitle="Clear classification of production features versus custom enterprise options."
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

        {/* Kriya AI Product Contact & Demonstration Inquiries */}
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
                <PrimaryButton style={{ width: '100%', justifyContent: 'center' }}>
                  Email Kriya AI Team
                </PrimaryButton>
              </a>
              <Link href="/contact">
                <SecondaryButton style={{ width: '100%', justifyContent: 'center' }}>
                  Book Demonstration
                </SecondaryButton>
              </Link>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div style={{ textAlign: 'center', maxWidth: '650px', marginInline: 'auto' }}>
          <h2 style={{ fontSize: 'var(--text-3xl)', fontWeight: 600, color: 'var(--text-0)', marginBottom: 'var(--space-3)' }}>Deploy Kriya AI On WhatsApp</h2>
          <p style={{ color: 'var(--text-2)', fontSize: 'var(--text-sm)', marginBottom: 'var(--space-8)' }}>
            Transform your hospital patient communication into a structured, automated operating system.
          </p>
          <Link href="/contact">
            <PrimaryButton size="lg">Book Kriya AI Demonstration</PrimaryButton>
          </Link>
        </div>
      </Container>
    </main>
  );
}
