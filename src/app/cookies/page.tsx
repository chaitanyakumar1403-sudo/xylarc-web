import { Metadata } from 'next';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { generatePageMetadata } from '@/lib/metadata';

export const metadata: Metadata = generatePageMetadata({
  title: 'Cookie Policy | Essential & Analytical Cookies',
  description: 'Information about cookie usage and session handling on the Xylarc AI website.',
  path: '/cookies',
});

export default function CookiesPage() {
  return (
    <main className="page-wrapper">
      <Container>
        <div style={{ maxWidth: '800px', marginInline: 'auto', marginBottom: 'var(--space-8)', textAlign: 'center' }}>
          <SectionHeading
            eyebrow="Legal & Governance"
            title="Cookie Policy"
            subtitle="How Xylarc AI uses essential session identifiers and performance cookies."
          />
        </div>

        <GlassPanel style={{ padding: 'var(--space-8)', maxWidth: '900px', display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          <section>
            <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 600, color: 'var(--text-0)', marginBottom: 'var(--space-2)' }}>1. Essential Technical Cookies</h2>
            <p style={{ color: 'var(--text-1)', fontSize: 'var(--text-sm)', lineHeight: 'var(--leading-relaxed)' }}>
              We use minimal essential technical cookies to enable secure navigation, preserve theme preferences, and maintain session security across our web forms.
            </p>
          </section>

          <section>
            <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 600, color: 'var(--text-0)', marginBottom: 'var(--space-2)' }}>2. No Cross-Site Tracking</h2>
            <p style={{ color: 'var(--text-1)', fontSize: 'var(--text-sm)', lineHeight: 'var(--leading-relaxed)' }}>
              Xylarc AI does not deploy invasive third-party ad retargeting cookies or sell browsing behavioral data.
            </p>
          </section>

          <section>
            <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 600, color: 'var(--text-0)', marginBottom: 'var(--space-2)' }}>3. Managing Cookie Preferences</h2>
            <p style={{ color: 'var(--text-1)', fontSize: 'var(--text-sm)', lineHeight: 'var(--leading-relaxed)' }}>
              You may disable cookies through your browser settings. Essential website functions will remain operational.
            </p>
          </section>
        </GlassPanel>
      </Container>
    </main>
  );
}
