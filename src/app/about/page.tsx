import { Metadata } from 'next';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { PrimaryButton } from '@/components/ui/Button';
import { brandConfig, companyContacts } from '@/content/brand';
import { generatePageMetadata } from '@/lib/metadata';

export const metadata: Metadata = generatePageMetadata({
  title: 'About Xylarc AI | Intelligent Systems & Automation Engineering',
  description: 'Learn about Xylarc AI: an engineering company based in Visakhapatnam, Andhra Pradesh, India building production-grade SaaS platforms and enterprise automation infrastructure.',
  path: '/about',
});

export default function AboutPage() {
  return (
    <main className="page-wrapper">
      <div className="bg-illumination" />

      <Container>
        {/* Header */}
        <div style={{ maxWidth: '800px', marginBottom: 'var(--space-12)' }}>
          <SectionHeading
            eyebrow="Corporate Identity"
            title="Intelligence, Engineered for Action"
            subtitle={brandConfig.positioning.statement}
          />
        </div>

        {/* Mission & Vision */}
        <div className="grid-2" style={{ marginBottom: 'var(--space-16)' }}>
          <GlassPanel hover style={{ padding: 'var(--space-8)' }}>
            <span className="badge-tag" style={{ marginBottom: 'var(--space-3)' }}>Our Mission</span>
            <h2 style={{ fontSize: 'var(--text-2xl)', fontWeight: 600, color: 'var(--text-0)', marginBottom: 'var(--space-3)' }}>Bridging AI Reasoning & Enterprise Execution</h2>
            <p style={{ color: 'var(--text-1)', fontSize: 'var(--text-sm)', lineHeight: 'var(--leading-relaxed)' }}>
              {brandConfig.company.mission}
            </p>
          </GlassPanel>

          <GlassPanel hover style={{ padding: 'var(--space-8)' }}>
            <span className="badge-tag" style={{ marginBottom: 'var(--space-3)' }}>Our Vision</span>
            <h2 style={{ fontSize: 'var(--text-2xl)', fontWeight: 600, color: 'var(--text-0)', marginBottom: 'var(--space-3)' }}>Autonomous, Reliable Business Operations</h2>
            <p style={{ color: 'var(--text-1)', fontSize: 'var(--text-sm)', lineHeight: 'var(--leading-relaxed)' }}>
              {brandConfig.company.vision}
            </p>
          </GlassPanel>
        </div>

        {/* Core Philosophies */}
        <div style={{ marginBottom: 'var(--space-20)' }}>
          <SectionHeading
            eyebrow="Foundational Principles"
            title="Our Engineering & Product Philosophies"
            subtitle="The core tenets that guide every line of code, system architecture, and product we build."
          />

          <div className="grid-3" style={{ marginTop: 'var(--space-8)' }}>
            <GlassPanel hover style={{ padding: 'var(--space-6)' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--blue-1)', fontWeight: 600, marginBottom: 'var(--space-2)' }}>01 // Engineering</div>
              <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 600, color: 'var(--text-0)', marginBottom: 'var(--space-2)' }}>Deterministic First</h3>
              <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-2)', lineHeight: 'var(--leading-relaxed)' }}>
                {brandConfig.philosophies.engineering}
              </p>
            </GlassPanel>

            <GlassPanel hover style={{ padding: 'var(--space-6)' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--cyan)', fontWeight: 600, marginBottom: 'var(--space-2)' }}>02 // Product</div>
              <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 600, color: 'var(--text-0)', marginBottom: 'var(--space-2)' }}>Production Platforms</h3>
              <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-2)', lineHeight: 'var(--leading-relaxed)' }}>
                {brandConfig.philosophies.product}
              </p>
            </GlassPanel>

            <GlassPanel hover style={{ padding: 'var(--space-6)' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--success)', fontWeight: 600, marginBottom: 'var(--space-2)' }}>03 // Technology</div>
              <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 600, color: 'var(--text-0)', marginBottom: 'var(--space-2)' }}>Modular Orchestration</h3>
              <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-2)', lineHeight: 'var(--leading-relaxed)' }}>
                {brandConfig.philosophies.technology}
              </p>
            </GlassPanel>
          </div>
        </div>

        {/* Location & Operating Base */}
        <GlassPanel style={{ padding: 'var(--space-8)', marginBottom: 'var(--space-20)' }}>
          <div className="grid-12">
            <div className="col-span-7">
              <span className="badge-tag" style={{ marginBottom: 'var(--space-3)' }}>Operating Base</span>
              <h2 style={{ fontSize: 'var(--text-3xl)', fontWeight: 600, color: 'var(--text-0)', marginBottom: 'var(--space-3)' }}>Visakhapatnam, Andhra Pradesh, India</h2>
              <p style={{ color: 'var(--text-1)', fontSize: 'var(--text-sm)', lineHeight: 'var(--leading-relaxed)', marginBottom: 'var(--space-6)' }}>
                Xylarc AI operates from Visakhapatnam, India—a growing tech ecosystem. We serve enterprise and healthcare clients across India while expanding our intelligent automation footprint globally.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--text-1)' }}>
                <div><span style={{ color: 'var(--text-3)' }}>Address:</span> {companyContacts.company.address}</div>
                <div>
                  <span style={{ color: 'var(--text-3)' }}>Phone:</span>{' '}
                  <a href={companyContacts.company.phoneHref} style={{ color: 'var(--blue-1)', textDecoration: 'none' }}>
                    {companyContacts.company.phone}
                  </a>
                </div>
                <div>
                  <span style={{ color: 'var(--text-3)' }}>CallMedex:</span>{' '}
                  <a href={companyContacts.products.callmedex.emailHref} style={{ color: 'var(--blue-1)', textDecoration: 'none' }}>
                    {companyContacts.products.callmedex.email}
                  </a>
                </div>
                <div>
                  <span style={{ color: 'var(--text-3)' }}>Kriya AI:</span>{' '}
                  <a href={companyContacts.products.kriyaAI.emailHref} style={{ color: 'var(--cyan)', textDecoration: 'none' }}>
                    {companyContacts.products.kriyaAI.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="col-span-5" style={{ padding: 'var(--space-6)', borderRadius: 'var(--radius-lg)', background: 'var(--surface)', border: '1px solid var(--line)' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--cyan)', textTransform: 'uppercase', letterSpacing: 'var(--tracking-wider)', fontWeight: 600, marginBottom: 'var(--space-3)' }}>India-First / Global Strategy</div>
              <p style={{ color: 'var(--text-2)', fontSize: 'var(--text-xs)', lineHeight: 'var(--leading-relaxed)' }}>
                We engineer localized solutions for Indian healthcare and business landscapes (including ABDM compliance and WhatsApp-first interfaces) while architecting scalable webhooks and APIs ready for global enterprise integration.
              </p>
            </div>
          </div>
        </GlassPanel>

        {/* CTA */}
        <div style={{ textAlign: 'center', maxWidth: '650px', marginInline: 'auto' }}>
          <h2 style={{ fontSize: 'var(--text-3xl)', fontWeight: 600, color: 'var(--text-0)', marginBottom: 'var(--space-3)' }}>Partner With Xylarc AI</h2>
          <p style={{ color: 'var(--text-2)', fontSize: 'var(--text-sm)', marginBottom: 'var(--space-8)' }}>
            Whether you need custom automation engineering or want to deploy CallMedex / Kriya AI, our team is ready to assist.
          </p>
          <Link href="/contact">
            <PrimaryButton size="lg">Book a Consultation</PrimaryButton>
          </Link>
        </div>
      </Container>
    </main>
  );
}
