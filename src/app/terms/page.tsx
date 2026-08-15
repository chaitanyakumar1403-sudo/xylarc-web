import { Metadata } from 'next';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { companyContacts } from '@/content/brand';
import { generatePageMetadata } from '@/lib/metadata';

export const metadata: Metadata = generatePageMetadata({
  title: 'Terms of Service | Website & Service Agreement',
  description: 'Terms of Service governing the use of Xylarc AI corporate website, SaaS platforms, and custom automation services.',
  path: '/terms',
});

export default function TermsPage() {
  return (
    <main className="page-wrapper">
      <Container>
        <div style={{ maxWidth: '800px', marginInline: 'auto', marginBottom: 'var(--space-8)', textAlign: 'center' }}>
          <SectionHeading
            eyebrow="Legal & Governance"
            title="Terms of Service"
            subtitle="Terms governing use of Xylarc AI website, platforms, and technical consultations."
          />
        </div>

        <GlassPanel style={{ padding: 'var(--space-8)', maxWidth: '900px', display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          <section>
            <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 600, color: 'var(--text-0)', marginBottom: 'var(--space-2)' }}>1. Acceptance of Terms</h2>
            <p style={{ color: 'var(--text-1)', fontSize: 'var(--text-sm)', lineHeight: 'var(--leading-relaxed)' }}>
              By accessing the Xylarc AI website, requesting consultations, or utilizing our software platforms, you agree to comply with these Terms of Service.
            </p>
          </section>

          <section>
            <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 600, color: 'var(--text-0)', marginBottom: 'var(--space-2)' }}>2. Intellectual Property</h2>
            <p style={{ color: 'var(--text-1)', fontSize: 'var(--text-sm)', lineHeight: 'var(--leading-relaxed)' }}>
              All proprietary logos, 3D visual assets, software architecture documentation, and platform code (including CallMedex and Kriya AI) remain the exclusive intellectual property of Xylarc AI.
            </p>
          </section>

          <section>
            <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 600, color: 'var(--text-0)', marginBottom: 'var(--space-2)' }}>3. Professional Disclaimer</h2>
            <p style={{ color: 'var(--text-1)', fontSize: 'var(--text-sm)', lineHeight: 'var(--leading-relaxed)' }}>
              Xylarc AI provides technology engineering, workflow automation, and SaaS orchestration software. We do not provide medical diagnosis, legal advice, or guaranteed financial outcomes. Clinical workflows built using CallMedex or Kriya AI are subject to institution-level healthcare oversight.
            </p>
          </section>

          <section>
            <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 600, color: 'var(--text-0)', marginBottom: 'var(--space-2)' }}>4. Governing Law</h2>
            <p style={{ color: 'var(--text-1)', fontSize: 'var(--text-sm)', lineHeight: 'var(--leading-relaxed)' }}>
              These terms are governed by the laws of India, with jurisdiction in Visakhapatnam, Andhra Pradesh.
            </p>
            <div style={{ marginTop: 'var(--space-2)', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--text-2)' }}>
              {companyContacts.company.phone} | {companyContacts.company.location}
            </div>
          </section>
        </GlassPanel>
      </Container>
    </main>
  );
}
