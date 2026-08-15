import { Metadata } from 'next';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { companyContacts } from '@/content/brand';
import { generatePageMetadata } from '@/lib/metadata';

export const metadata: Metadata = generatePageMetadata({
  title: 'Privacy Policy | Data Protection & Governance',
  description: 'Privacy Policy and Data Protection standards of Xylarc AI regarding website visitors, consultation leads, and enterprise SaaS platforms.',
  path: '/privacy',
});

export default function PrivacyPage() {
  return (
    <main className="page-wrapper">
      <Container>
        <div style={{ maxWidth: '800px', marginInline: 'auto', marginBottom: 'var(--space-8)', textAlign: 'center' }}>
          <SectionHeading
            eyebrow="Legal & Governance"
            title="Privacy Policy"
            subtitle="How Xylarc AI collects, processes, and protects personal and business data."
          />
        </div>

        <GlassPanel style={{ padding: 'var(--space-8)', maxWidth: '900px', display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          <section>
            <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 600, color: 'var(--text-0)', marginBottom: 'var(--space-2)' }}>1. Information We Collect</h2>
            <p style={{ color: 'var(--text-1)', fontSize: 'var(--text-sm)', lineHeight: 'var(--leading-relaxed)' }}>
              When you submit a consultation request on the Xylarc AI website, we collect information including your name, business email, company name, phone number, and project description. We use this data solely to respond to your inquiries and evaluate potential technical solutions.
            </p>
          </section>

          <section>
            <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 600, color: 'var(--text-0)', marginBottom: 'var(--space-2)' }}>2. Data Minimization & Usage</h2>
            <p style={{ color: 'var(--text-1)', fontSize: 'var(--text-sm)', lineHeight: 'var(--leading-relaxed)' }}>
              Xylarc AI adheres to data minimization principles. We do not sell, lease, or monetize user data to third-party data brokers. Technical payloads submitted during product operations (e.g., CallMedex or Kriya AI) are processed strictly according to customer data agreements.
            </p>
          </section>

          <section>
            <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 600, color: 'var(--text-0)', marginBottom: 'var(--space-2)' }}>3. Security Controls</h2>
            <p style={{ color: 'var(--text-1)', fontSize: 'var(--text-sm)', lineHeight: 'var(--leading-relaxed)' }}>
              We implement industry-standard encryption protocols (TLS 1.3 in transit, AES-256 for credentials), access controls, and rate limiting to protect stored consultation leads and system logs from unauthorized access.
            </p>
          </section>

          <section>
            <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 600, color: 'var(--text-0)', marginBottom: 'var(--space-2)' }}>4. Contact & Inquiries</h2>
            <p style={{ color: 'var(--text-1)', fontSize: 'var(--text-sm)', lineHeight: 'var(--leading-relaxed)' }}>
              For privacy requests, data deletion inquiries, or regulatory questions, contact us at:
            </p>
            <div style={{ marginTop: 'var(--space-2)', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--blue-1)' }}>
              <a href={companyContacts.company.phoneHref} style={{ color: 'var(--blue-1)', textDecoration: 'none' }}>{companyContacts.company.phone}</a> | {companyContacts.company.address} <br />
              <span style={{ color: 'var(--text-3)' }}>Product Inquiries:</span>{' '}
              <a href={companyContacts.products.callmedex.emailHref} style={{ color: 'var(--blue-1)', textDecoration: 'none' }}>{companyContacts.products.callmedex.email}</a> &bull;{' '}
              <a href={companyContacts.products.kriyaAI.emailHref} style={{ color: 'var(--cyan)', textDecoration: 'none' }}>{companyContacts.products.kriyaAI.email}</a>
            </div>
          </section>
        </GlassPanel>
      </Container>
    </main>
  );
}
