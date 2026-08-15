import { Metadata } from 'next';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { PrimaryButton, SecondaryButton } from '@/components/ui/Button';
import { industriesData } from '@/content/industries';
import { generatePageMetadata } from '@/lib/metadata';

export const metadata: Metadata = generatePageMetadata({
  title: 'Industry Solutions | Healthcare, Finance, Logistics & Enterprise Operations',
  description: 'Industry-agnostic intelligent automation and workflow orchestration with deep demonstrated technical capability in Healthcare.',
  path: '/industries',
});

export default function IndustriesPage() {
  return (
    <main className="page-wrapper">
      <div className="bg-illumination" />

      <Container>
        {/* Header */}
        <div style={{ maxWidth: '900px', marginInline: 'auto', marginBottom: 'var(--space-12)', textAlign: 'center' }}>
          <SectionHeading
            eyebrow="Target Industry Sectors"
            title="Engineered for Operations-Heavy Sectors"
            subtitle="Xylarc AI provides industry-agnostic automation infrastructure, with Healthcare as our primary demonstrated vertical platform."
          />
        </div>

        {/* Primary Vertical: Healthcare Highlight */}
        <GlassPanel style={{ padding: 'var(--space-8)', marginBottom: 'var(--space-16)', borderColor: 'rgba(22, 140, 255, 0.3)' }}>
          <div style={{ maxWidth: '800px' }}>
            <span className="badge-tag" style={{ marginBottom: 'var(--space-3)' }}>
              Primary Vertical Architecture
            </span>
            <h2 style={{ fontSize: 'var(--text-3xl)', fontWeight: 600, color: 'var(--text-0)', marginBottom: 'var(--space-3)' }}>Healthcare & Clinical Networks</h2>
            <p style={{ color: 'var(--text-1)', fontSize: 'var(--text-sm)', lineHeight: 'var(--leading-relaxed)', marginBottom: 'var(--space-6)' }}>
              Our flagship SaaS platforms CallMedex and Kriya AI prove our capability in strict, multi-tenant healthcare orchestration, ABDM/FHIR integration, and Zero-LLM clinical safety firewalls.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
              <Link href="/products/callmedex">
                <PrimaryButton size="sm">Explore CallMedex</PrimaryButton>
              </Link>
              <Link href="/products/kriya-ai">
                <SecondaryButton size="sm">Explore Kriya AI</SecondaryButton>
              </Link>
            </div>
          </div>
        </GlassPanel>

        {/* Industry Grid */}
        <div className="grid-3" style={{ marginBottom: 'var(--space-20)' }}>
          {industriesData.map((ind) => (
            <GlassPanel key={ind.id} hover style={{ padding: 'var(--space-6)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <span className="badge-tag" style={{ fontSize: '10px', marginBottom: 'var(--space-3)' }}>
                  {ind.subtitle}
                </span>
                <h3 style={{ fontSize: 'var(--text-xl)', fontWeight: 600, color: 'var(--text-0)', marginBottom: 'var(--space-2)' }}>{ind.name}</h3>
                <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-2)', lineHeight: 'var(--leading-relaxed)', marginBottom: 'var(--space-4)' }}>{ind.description}</p>

                {/* Challenges & Solutions */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', marginBottom: 'var(--space-6)' }}>
                  <div style={{ padding: 'var(--space-3)', borderRadius: 'var(--radius-sm)', background: 'var(--surface)', border: '1px solid var(--line)', fontSize: '11px', color: 'var(--text-1)' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--danger)', display: 'block', marginBottom: '2px' }}>Operational Bottleneck:</span>
                    {ind.challenges[0]}
                  </div>
                  <div style={{ padding: 'var(--space-3)', borderRadius: 'var(--radius-sm)', background: 'var(--surface)', border: '1px solid var(--line)', fontSize: '11px', color: 'var(--text-1)' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--success)', display: 'block', marginBottom: '2px' }}>Xylarc Automation:</span>
                    {ind.solutions[0]}
                  </div>
                </div>
              </div>

              <Link href="/contact" style={{ marginTop: 'auto', textDecoration: 'none' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--blue-1)' }}>
                  Discuss {ind.name} Automation &rarr;
                </span>
              </Link>
            </GlassPanel>
          ))}
        </div>

        {/* Call to Action */}
        <div style={{ textAlign: 'center', maxWidth: '650px', marginInline: 'auto' }}>
          <h2 style={{ fontSize: 'var(--text-3xl)', fontWeight: 600, color: 'var(--text-0)', marginBottom: 'var(--space-3)' }}>Don&apos;t See Your Specific Sector?</h2>
          <p style={{ color: 'var(--text-2)', fontSize: 'var(--text-sm)', marginBottom: 'var(--space-8)' }}>
            Xylarc AI automation engines are designed to interface with any legacy system, API, or database regardless of industry boundary.
          </p>
          <Link href="/contact">
            <PrimaryButton size="lg">Book an Industry Discovery Call</PrimaryButton>
          </Link>
        </div>
      </Container>
    </main>
  );
}
