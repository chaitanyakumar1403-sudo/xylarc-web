import { Metadata } from 'next';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { PrimaryButton, SecondaryButton } from '@/components/ui/Button';
import { brandConfig, companyContacts } from '@/content/brand';
import { generatePageMetadata } from '@/lib/metadata';

export const metadata: Metadata = generatePageMetadata({
  title: 'About Xylarc AI | Technology Group & Intelligent Systems Engineering',
  description:
    'Learn about Xylarc AI: a technology engineering organization based in Visakhapatnam, India. We engineer proprietary technology businesses like CallMedex, specialized SaaS platforms like Kriya AI, and enterprise automation infrastructure.',
  path: '/about',
});

export default function AboutPage() {
  return (
    <main className="page-wrapper">
      <div className="bg-illumination" />

      <Container>
        {/* Header */}
        <div style={{ maxWidth: '900px', marginInline: 'auto', marginBottom: 'var(--space-12)', textAlign: 'center' }}>
          <SectionHeading
            eyebrow="Corporate Identity"
            title="Intelligence, Engineered for Action"
            subtitle="Xylarc AI is a parent technology engineering organization that builds proprietary technology businesses, intelligent SaaS platforms, and enterprise automation infrastructure."
          />
        </div>

        {/* Corporate Ecosystem Pillars */}
        <div className="grid-2" style={{ marginBottom: 'var(--space-16)' }}>
          <GlassPanel hover style={{ padding: 'var(--space-8)' }}>
            <span className="badge-tag" style={{ marginBottom: 'var(--space-3)' }}>Our Mission</span>
            <h2 style={{ fontSize: 'var(--text-2xl)', fontWeight: 600, color: 'var(--text-0)', marginBottom: 'var(--space-3)' }}>
              Engineering Scalable Technology Businesses
            </h2>
            <p style={{ color: 'var(--text-1)', fontSize: 'var(--text-sm)', lineHeight: 'var(--leading-relaxed)' }}>
              We design, build, and deploy production-grade software platforms that solve acute operational bottlenecks. From healthcare logistics to hospital patient orchestration, our engineering transforms fragmented manual processes into continuous, intelligent workflows.
            </p>
          </GlassPanel>

          <GlassPanel hover style={{ padding: 'var(--space-8)' }}>
            <span className="badge-tag" style={{ marginBottom: 'var(--space-3)' }}>Our Vision</span>
            <h2 style={{ fontSize: 'var(--text-2xl)', fontWeight: 600, color: 'var(--text-0)', marginBottom: 'var(--space-3)' }}>
              Autonomous, Deterministic Infrastructure
            </h2>
            <p style={{ color: 'var(--text-1)', fontSize: 'var(--text-sm)', lineHeight: 'var(--leading-relaxed)' }}>
              We envision business operations where intelligence is embedded directly into execution layers. Rather than superficial chatbots, we engineer deterministic safety firewalls, spatial dispatch algorithms, and resilient integration backbones that operate without human intervention.
            </p>
          </GlassPanel>
        </div>

        {/* Technology Businesses & Platforms in the Ecosystem */}
        <div style={{ marginBottom: 'var(--space-20)' }}>
          <SectionHeading
            eyebrow="Technology Ecosystem"
            title="Platforms Engineered by Xylarc AI"
            subtitle="Our engineering portfolio spans proprietary healthcare platforms, enterprise SaaS, and bespoke intelligent systems."
          />

          <div className="grid-2" style={{ marginTop: 'var(--space-8)' }}>
            {/* CallMedex Standalone Business Card */}
            <GlassPanel hover style={{ padding: 'var(--space-8)', borderColor: 'rgba(22, 140, 255, 0.3)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-3)', flexWrap: 'wrap', gap: '8px' }}>
                <span className="badge-tag" style={{ background: 'rgba(22, 140, 255, 0.15)', color: 'var(--blue-1)' }}>
                  Healthcare Technology Business
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--text-3)' }}>
                  Engineered by Xylarc AI
                </span>
              </div>
              <h3 style={{ fontSize: 'var(--text-2xl)', fontWeight: 600, color: 'var(--text-0)', marginBottom: 'var(--space-2)' }}>
                CallMedex
              </h3>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-1)', lineHeight: 'var(--leading-relaxed)', marginBottom: 'var(--space-6)' }}>
                A flagship healthcare technology business engineered by Xylarc AI. CallMedex unifies diagnostics, spatial phlebotomy dispatch, telemedicine, dark-store pharmacy fulfillment, and ABDM interoperability into a connected consumer and provider network.
              </p>
              <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
                <Link href="/products/callmedex">
                  <PrimaryButton size="sm">Explore CallMedex →</PrimaryButton>
                </Link>
                <a
                  href="https://www.callmedex.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit external CallMedex platform (opens in new tab)"
                >
                  <SecondaryButton size="sm">Visit CallMedex.com ↗</SecondaryButton>
                </a>
              </div>
            </GlassPanel>

            {/* Kriya AI SaaS Card */}
            <GlassPanel hover style={{ padding: 'var(--space-8)', borderColor: 'rgba(84, 213, 154, 0.3)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-3)', flexWrap: 'wrap', gap: '8px' }}>
                <span className="badge-tag" style={{ background: 'rgba(84, 213, 154, 0.15)', color: 'var(--success)' }}>
                  Hospital AI SaaS Platform
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--text-3)' }}>
                  Engineered by Xylarc AI
                </span>
              </div>
              <h3 style={{ fontSize: 'var(--text-2xl)', fontWeight: 600, color: 'var(--text-0)', marginBottom: 'var(--space-2)' }}>
                Kriya AI
              </h3>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-1)', lineHeight: 'var(--leading-relaxed)', marginBottom: 'var(--space-6)' }}>
                A specialized hospital operating system SaaS engineered by Xylarc AI. Kriya AI automates patient communication, doctor scheduling, deposit gating, and non-invasive EMR synchronization over WhatsApp with a deterministic zero-LLM clinical safety firewall.
              </p>
              <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
                <Link href="/products/kriya-ai">
                  <PrimaryButton size="sm" style={{ background: 'var(--success)', borderColor: 'var(--success)' }}>
                    Explore Kriya AI →
                  </PrimaryButton>
                </Link>
                <Link href="/contact">
                  <SecondaryButton size="sm">Book Demo →</SecondaryButton>
                </Link>
              </div>
            </GlassPanel>
          </div>
        </div>

        {/* Core Philosophies */}
        <div style={{ marginBottom: 'var(--space-20)' }}>
          <SectionHeading
            eyebrow="Foundational Principles"
            title="Our Engineering & Product Philosophies"
            subtitle="The core tenets that guide every system architecture, business entity, and automation framework we engineer."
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
                Xylarc AI operates from Visakhapatnam, India—a growing tech ecosystem. We engineer platforms and automation infrastructure for healthcare and enterprise organizations across India while expanding our intelligent automation footprint globally.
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
                  <span style={{ color: 'var(--text-3)' }}>CallMedex Direct:</span>{' '}
                  <a href={companyContacts.products.callmedex.emailHref} style={{ color: 'var(--blue-1)', textDecoration: 'none' }}>
                    {companyContacts.products.callmedex.email}
                  </a>
                </div>
                <div>
                  <span style={{ color: 'var(--text-3)' }}>Kriya AI Direct:</span>{' '}
                  <a href={companyContacts.products.kriyaAI.emailHref} style={{ color: 'var(--cyan)', textDecoration: 'none' }}>
                    {companyContacts.products.kriyaAI.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="col-span-5" style={{ padding: 'var(--space-6)', borderRadius: 'var(--radius-lg)', background: 'var(--surface)', border: '1px solid var(--line)' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--cyan)', textTransform: 'uppercase', letterSpacing: 'var(--tracking-wider)', fontWeight: 600, marginBottom: 'var(--space-3)' }}>India-First / Global Architecture</div>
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
