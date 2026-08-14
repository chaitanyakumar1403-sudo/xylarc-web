import { Metadata } from 'next';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { PrimaryButton, SecondaryButton } from '@/components/ui/Button';
import { productsData } from '@/content/products';
import { companyContacts } from '@/content/brand';
import { generatePageMetadata } from '@/lib/metadata';
import styles from './products.module.css';

export const metadata: Metadata = generatePageMetadata({
  title: 'SaaS Technology Platforms | CallMedex & Kriya AI',
  description: 'Production-grade intelligent SaaS platforms engineered by Xylarc AI, including CallMedex healthcare orchestration and Kriya AI WhatsApp hospital operating system.',
  path: '/products',
});

export default function ProductsPage() {
  return (
    <main className="page-wrapper">
      <div className="bg-illumination" />

      <Container>
        {/* Header */}
        <div style={{ maxWidth: '800px', marginBottom: 'var(--space-12)' }}>
          <SectionHeading
            eyebrow="Proprietary SaaS Platforms"
            title="Production-Grade Systems Built by Xylarc"
            subtitle="Xylarc AI does not merely consult. We design, build, and operate specialized technology platforms that automate mission-critical industry operations."
          />
        </div>

        {/* Products Grid */}
        <div className="grid-2" style={{ marginBottom: 'var(--space-16)' }}>
          {productsData.map((product) => (
            <GlassPanel key={product.id} hover className={styles.productCard}>
              <div>
                <div className={styles.headerRow}>
                  <span className="badge-tag">
                    {product.tagline}
                  </span>
                  <span className="status-tag active">
                    {product.badge}
                  </span>
                </div>

                <h2 className={styles.productTitle}>
                  {product.name}
                </h2>

                <p className={styles.productDesc}>
                  {product.description}
                </p>

                {/* Key Features List */}
                <div className={styles.capSection}>
                  <h3 className={styles.capHeading}>Core Technical Capabilities</h3>
                  <div className={styles.capList}>
                    {product.verifiedCapabilities.slice(0, 4).map((cap, i) => (
                      <div key={i} className={styles.capItem}>
                        <span className={styles.capDot} aria-hidden="true" />
                        <span>{cap.title}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Direct Contact Channel */}
                <div style={{ marginTop: 'var(--space-4)', paddingTop: 'var(--space-4)', borderTop: '1px solid var(--line)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
                  <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-3)', fontFamily: 'var(--font-mono)' }}>Direct Channel:</span>
                  <a
                    href={product.id === 'callmedex' ? companyContacts.products.callmedex.emailHref : companyContacts.products.kriyaAI.emailHref}
                    style={{ fontSize: 'var(--text-xs)', color: 'var(--blue-1)', fontFamily: 'var(--font-mono)', textDecoration: 'none', fontWeight: 600, wordBreak: 'break-all' }}
                    aria-label={`Email ${product.name} team directly`}
                  >
                    ✉ {product.id === 'callmedex' ? companyContacts.products.callmedex.email : companyContacts.products.kriyaAI.email}
                  </a>
                </div>
              </div>

              {/* CTAs */}
              <div className={styles.ctaRow}>
                <Link href={product.href} style={{ flex: 1 }}>
                  <PrimaryButton style={{ width: '100%', justifyContent: 'center' }}>
                    Explore {product.name}
                  </PrimaryButton>
                </Link>
                <Link href="/contact" style={{ flex: 1 }}>
                  <SecondaryButton style={{ width: '100%', justifyContent: 'center' }}>
                    Schedule Demo
                  </SecondaryButton>
                </Link>
              </div>
            </GlassPanel>
          ))}
        </div>

        {/* Product Philosophy */}
        <GlassPanel className={styles.customCard}>
          <h3 className={styles.customTitle}>Custom Enterprise Deployment</h3>
          <p className={styles.customDesc}>
            In addition to our SaaS products, Xylarc AI engineers bespoke workflow automation and agent orchestration for enterprise infrastructures.
          </p>
          <Link href="/contact">
            <PrimaryButton>Discuss Your Custom Platform</PrimaryButton>
          </Link>
        </GlassPanel>
      </Container>
    </main>
  );
}
