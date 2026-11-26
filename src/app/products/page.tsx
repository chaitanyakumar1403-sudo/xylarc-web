import { Metadata } from 'next';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { PrimaryButton, SecondaryButton } from '@/components/ui/Button';
import { SceneWrapper } from '@/components/3d/SceneWrapper';
import { EcosystemScene } from '@/components/3d/EcosystemScene';
import { callMedexData, customSystems } from '@/content/products';
import { companyContacts } from '@/content/brand';
import { generatePageMetadata } from '@/lib/metadata';
import styles from './products.module.css';

export const metadata: Metadata = generatePageMetadata({
  title: 'Technology Businesses & Systems | CallMedex',
  description:
    'Explore technology businesses and intelligent automation systems engineered by Xylarc AI, featuring CallMedex healthcare orchestration.',
  path: '/products',
});

export default function ProductsPage() {
  return (
    <main className="page-wrapper">
      <div className="bg-illumination" />

      <Container>
        {/* Header & Shared Ecosystem Scene */}
        <div className={styles.ecosystemSection}>
          <div className={styles.sectionHeader}>
            <SectionHeading
              eyebrow="Proprietary Technology Businesses"
              title="Technology Platforms Engineered by Xylarc AI"
              subtitle="Xylarc AI does not merely consult. We engineer standalone technology businesses, specialized SaaS platforms, and intelligent automation systems."
            />
          </div>

          <div style={{ maxWidth: '1000px', marginInline: 'auto', marginBottom: 'var(--space-12)' }}>
            <SceneWrapper
              fallback={
                <div style={{ padding: 'var(--space-8)', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--text-2)' }}>
                  Xylarc AI Technology Ecosystem Visualizer
                </div>
              }
            >
              <EcosystemScene />
            </SceneWrapper>
          </div>
        </div>

        {/* ═══ SECTION 1: PROPRIETARY TECHNOLOGY BUSINESSES ═══ */}
        <div style={{ marginBottom: 'var(--space-16)' }}>
          <div className={styles.categoryHeading}>
            <h2 className={styles.categoryTitle}>Proprietary Technology Businesses</h2>
            <span className={styles.categoryBadge}>Technology Platforms</span>
          </div>

          {/* ── CALLMEDEX: High Visual Weight Standalone Business ── */}
          <article className={styles.flagshipCard} aria-labelledby="callmedex-title">
            <div className={styles.flagshipGlow} aria-hidden="true" />

            <div className={styles.flagshipBadgeRow}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <span className="badge-tag" style={{ background: 'rgba(22, 140, 255, 0.2)', borderColor: 'rgba(22, 140, 255, 0.4)' }}>
                  {callMedexData.entityType}
                </span>
                <span className="status-tag active">Production Business</span>
              </div>
              <div className={styles.endorsementPill}>
                <span className={styles.endorsementDot} aria-hidden="true" />
                {callMedexData.relationship}
              </div>
            </div>

            <h3 id="callmedex-title" className={styles.flagshipTitle}>
              {callMedexData.name}
            </h3>

            <p className={styles.flagshipTagline}>
              {callMedexData.tagline}
            </p>

            <p className={styles.flagshipDesc}>
              {callMedexData.description}
            </p>

            {/* Architecture Metrics */}
            <div className={styles.statsGrid}>
              {callMedexData.stats?.map((stat, i) => (
                <div key={i} className={styles.statItem}>
                  <span className={styles.statVal}>{stat.value}</span>
                  <span className={styles.statLabel}>{stat.label}</span>
                </div>
              ))}
            </div>

            {/* Core Capability Pillars */}
            <div className={styles.pillarsGrid}>
              {callMedexData.verifiedCapabilities.slice(0, 4).map((cap, i) => (
                <div key={i} className={styles.pillarCard}>
                  <div className={styles.pillarTitle}>✦ {cap.title}</div>
                  <p className={styles.pillarDesc}>{cap.description}</p>
                </div>
              ))}
            </div>

            {/* CTAs & Direct Contact */}
            <div className={styles.flagshipCtaRow}>
              <div className={styles.ctaButtons}>
                <Link href={callMedexData.href}>
                  <PrimaryButton>Explore CallMedex Platform →</PrimaryButton>
                </Link>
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
              </div>

              <a
                href={companyContacts.products.callmedex.emailHref}
                className={styles.directEmailLink}
                aria-label="Email CallMedex team"
              >
                <span>✉ Direct Channel:</span>
                <strong>{companyContacts.products.callmedex.email}</strong>
              </a>
            </div>
          </article>
        </div>

        {/* ═══ SECTION 2: CUSTOM AI & AUTOMATION SYSTEMS ═══ */}
        <section className={styles.customPanel} aria-labelledby="custom-heading">
          <div className={styles.customHeader}>
            <div>
              <span className="badge-tag" style={{ background: 'rgba(139, 92, 246, 0.2)', borderColor: 'rgba(139, 92, 246, 0.4)', color: '#c4b5fd', marginBottom: 'var(--space-2)' }}>
                {customSystems.badge}
              </span>
              <h2 id="custom-heading" style={{ fontSize: 'var(--text-3xl)', fontWeight: 600, color: 'var(--text-0)', marginBottom: 'var(--space-2)' }}>
                {customSystems.name}
              </h2>
              <p style={{ color: 'var(--text-1)', fontSize: 'var(--text-sm)', maxWidth: '70ch', lineHeight: 'var(--leading-relaxed)' }}>
                {customSystems.tagline}
              </p>
            </div>
            <Link href={customSystems.href}>
              <PrimaryButton style={{ background: 'linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)', borderColor: '#8b5cf6' }}>
                Discuss Your System →
              </PrimaryButton>
            </Link>
          </div>

          <div className={styles.customCapabilitiesGrid}>
            {customSystems.capabilities.map((cap, i) => (
              <div key={i} className={styles.customCapBox}>
                <div className={styles.customCapTitle} style={{ color: '#c4b5fd' }}>⬡ {cap.title}</div>
                <p className={styles.customCapDesc}>{cap.description}</p>
              </div>
            ))}
          </div>
        </section>
      </Container>
    </main>
  );
}
