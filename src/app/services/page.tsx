import { Metadata } from 'next';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { PrimaryButton, SecondaryButton } from '@/components/ui/Button';
import { servicesData } from '@/content/services';
import { generatePageMetadata } from '@/lib/metadata';

export const metadata: Metadata = generatePageMetadata({
  title: 'Intelligent Systems & Automation Engineering Services',
  description: 'Custom AI agent development, workflow automation, browser automation, RPA, voice AI, document intelligence, and enterprise integrations engineered by Xylarc AI.',
  path: '/services',
});

export default function ServicesPage() {
  return (
    <main className="page-wrapper">
      <div className="bg-illumination" />

      <Container>
        {/* Header */}
        <div style={{ maxWidth: '900px', marginInline: 'auto', marginBottom: 'var(--space-12)', textAlign: 'center' }}>
          <SectionHeading
            eyebrow="Custom Systems Engineering"
            title="Engineering Outcomes, Not Selling Hours"
            subtitle="We build deterministic workflow systems, autonomous AI agents, and custom software integrations that automate complex business processes."
          />
        </div>

        {/* Services List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)', marginBottom: 'var(--space-20)' }}>
          {servicesData.map((service, index) => (
            <GlassPanel key={service.id} hover style={{ padding: 'var(--space-8)' }}>
              <div className="grid-12" style={{ alignItems: 'flex-start' }}>
                {/* Left Header Info */}
                <div className="col-span-5" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                    <span className="badge-tag" style={{ fontSize: '10px' }}>
                      {`MODULE 0${index + 1}`}
                    </span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--text-2)', textTransform: 'uppercase', letterSpacing: 'var(--tracking-widest)' }}>
                      {service.id}
                    </span>
                  </div>

                  <h2 style={{ fontSize: 'var(--text-2xl)', fontWeight: 600, color: 'var(--text-0)', lineHeight: '1.2' }}>
                    {service.title}
                  </h2>

                  <p style={{ color: 'var(--text-1)', fontSize: 'var(--text-sm)', lineHeight: 'var(--leading-relaxed)' }}>
                    {service.shortDescription}
                  </p>

                  <div style={{ paddingTop: 'var(--space-2)' }}>
                    <Link href="/contact">
                      <SecondaryButton size="sm">
                        Discuss {service.title}
                      </SecondaryButton>
                    </Link>
                  </div>
                </div>

                {/* Right Detailed Module Grid */}
                <div className="col-span-7 grid-2" style={{ gap: 'var(--space-4)' }}>
                  {/* Problem & Solution */}
                  <div style={{ padding: 'var(--space-4)', borderRadius: 'var(--radius-md)', background: 'var(--surface)', border: '1px solid var(--line)' }}>
                    <h3 style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-2)', textTransform: 'uppercase', letterSpacing: 'var(--tracking-wider)', marginBottom: 'var(--space-2)' }}>
                      The Operational Challenge
                    </h3>
                    <p style={{ color: 'var(--text-1)', fontSize: 'var(--text-xs)', lineHeight: 'var(--leading-relaxed)' }}>{service.problem}</p>
                  </div>

                  <div style={{ padding: 'var(--space-4)', borderRadius: 'var(--radius-md)', background: 'var(--surface)', border: '1px solid var(--line)' }}>
                    <h3 style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--blue-1)', textTransform: 'uppercase', letterSpacing: 'var(--tracking-wider)', marginBottom: 'var(--space-2)' }}>
                      Engineered Solution
                    </h3>
                    <p style={{ color: 'var(--text-1)', fontSize: 'var(--text-xs)', lineHeight: 'var(--leading-relaxed)' }}>{service.whatWeBuild}</p>
                  </div>

                  {/* Technical Mechanisms */}
                  <div style={{ gridColumn: '1 / -1', padding: 'var(--space-4)', borderRadius: 'var(--radius-md)', background: 'var(--surface)', border: '1px solid var(--line)' }}>
                    <h3 style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-2)', textTransform: 'uppercase', letterSpacing: 'var(--tracking-wider)', marginBottom: 'var(--space-3)' }}>
                      Technical Mechanisms & Infrastructure
                    </h3>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
                      {service.mechanisms.map((mech, mIdx) => (
                        <span key={mIdx} style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-1)', background: 'rgba(255, 255, 255, 0.04)', padding: '2px 8px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--line)' }}>
                          {mech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </GlassPanel>
          ))}
        </div>

        {/* Global Services CTA */}
        <div style={{ textAlign: 'center', maxWidth: '650px', marginInline: 'auto' }}>
          <h2 style={{ fontSize: 'var(--text-3xl)', fontWeight: 600, color: 'var(--text-0)', marginBottom: 'var(--space-3)' }}>Have an Unstructured Operational Workflow?</h2>
          <p style={{ color: 'var(--text-2)', fontSize: 'var(--text-sm)', marginBottom: 'var(--space-8)' }}>
            Consult with Xylarc AI engineers to architect an automated intelligent pipeline tailored to your enterprise stack.
          </p>
          <Link href="/contact">
            <PrimaryButton size="lg">Book an Engineering Consultation</PrimaryButton>
          </Link>
        </div>
      </Container>
    </main>
  );
}
