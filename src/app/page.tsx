'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { brand, cta } from '@/content/brand';
import { services } from '@/content/services';
import { industries } from '@/content/industries';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { SceneWrapper } from '@/components/3d/SceneWrapper';
import styles from './page.module.css';

const HeroScene = dynamic(
  () => import('@/components/3d/HeroScene').then((m) => m.HeroScene),
  { ssr: false }
);

const engineeringSteps = [
  { step: '01', title: 'Discover', description: 'Understand the business workflow, systems, and bottlenecks.' },
  { step: '02', title: 'Map', description: 'Identify inputs, decisions, integrations, and failure modes.' },
  { step: '03', title: 'Architect', description: 'Define AI, automation, integration, and security boundaries.' },
  { step: '04', title: 'Build', description: 'Engineer the system with production-grade infrastructure.' },
  { step: '05', title: 'Integrate', description: 'Connect existing business systems and data flows.' },
  { step: '06', title: 'Validate', description: 'Test critical workflows, edge cases, and failure modes.' },
  { step: '07', title: 'Deploy', description: 'Move toward production with monitoring and observability.' },
  { step: '08', title: 'Evolve', description: 'Monitor, optimize, and expand system capabilities.' },
];

const credibilityItems = [
  'AI-native product engineering',
  'Multi-tenant SaaS architecture',
  'Workflow automation',
  'Enterprise integrations',
  'Healthcare systems',
  'Production-oriented engineering',
];

const securityPrinciples = [
  { title: 'Tenant Isolation', description: 'Data and configuration isolation between organizations' },
  { title: 'Authentication & Authorization', description: 'Role-based access with least-privilege enforcement' },
  { title: 'Secure Integrations', description: 'Signed webhooks, API protection, and encrypted transit' },
  { title: 'Audit Logging', description: 'Observable system behavior with comprehensive audit trails' },
  { title: 'Data Minimization', description: 'Collect and retain only what the workflow requires' },
  { title: 'Privacy-Aware Automation', description: 'Consent management and data lifecycle controls' },
];

const whyPillars = [
  { title: 'ENGINEERED', description: 'We build systems around real workflows, not generic demos.' },
  { title: 'INTELLIGENT', description: 'AI is applied where it can understand, decide, assist, or orchestrate.' },
  { title: 'CONNECTED', description: 'Business systems, APIs, people, channels, and data flow as one.' },
  { title: 'AUTOMATED', description: 'Repetitive manual work becomes structured, observable system behavior.' },
];

const techLayers = [
  { label: 'Experience', items: ['Web Apps', 'WhatsApp', 'Voice', 'APIs'] },
  { label: 'AI / Agents', items: ['LLM Orchestration', 'NLU', 'Document AI', 'Safety Controls'] },
  { label: 'Workflow Orchestration', items: ['State Machines', 'Event Triggers', 'Rule Engines', 'Task Queues'] },
  { label: 'Integration Layer', items: ['REST APIs', 'Webhooks', 'Browser Automation', 'RPA'] },
  { label: 'Business Systems', items: ['CRM', 'ERP', 'EMR', 'Payment Gateways'] },
  { label: 'Infrastructure', items: ['Databases', 'Security', 'Observability', 'Cloud'] },
];

export default function HomePage() {
  return (
    <>
      {/* ═══ 1. HERO ═══ */}
      <section className={styles.hero} aria-labelledby="hero-heading">
        <div className={`container ${styles.heroGrid}`}>
          {/* Left Column — Editorial Text */}
          <div className={styles.heroContent}>
            <span className="eyebrow">{brand.category}</span>
            <h1 id="hero-heading" className={styles.heroTitle}>
              Intelligence,<br />
              <span className="text-gradient">Engineered for Action.</span>
            </h1>
            <p className={styles.heroSub}>
              {brand.nameSentence} engineers intelligent systems, SaaS platforms, and automation
              solutions that turn complex business operations into connected, scalable workflows.
            </p>
            <div className={styles.heroBadges} aria-label="Core capabilities">
              <span className={styles.badge}>AI Systems</span>
              <span className={styles.badgeDot} aria-hidden="true">·</span>
              <span className={styles.badge}>Automation</span>
              <span className={styles.badgeDot} aria-hidden="true">·</span>
              <span className={styles.badge}>SaaS</span>
              <span className={styles.badgeDot} aria-hidden="true">·</span>
              <span className={styles.badge}>Integration Engineering</span>
            </div>
            <div className={styles.heroCtas}>
              <Button href={cta.primary.href} size="lg">
                {cta.primary.label}
              </Button>
              <Button href={cta.secondary.href} variant="secondary" size="lg">
                {cta.secondary.label}
              </Button>
            </div>
          </div>

          {/* Right Column — Integrated 3D Art Direction */}
          <div className={styles.heroVisual}>
            <SceneWrapper>
              <HeroScene />
            </SceneWrapper>
          </div>
        </div>
      </section>

      {/* ═══ 2. CREDIBILITY STRIP ═══ */}
      <section className={styles.credibility} aria-label="Engineering capabilities">
        <div className="container">
          <div className={styles.credGrid}>
            {credibilityItems.map((item) => (
              <div key={item} className={styles.credItem}>
                <span className={styles.credDot} aria-hidden="true" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 3. WHAT WE BUILD ═══ */}
      <section className={`section ${styles.whatWeBuild}`} aria-labelledby="what-heading">
        <div className="container">
          <SectionHeading
            eyebrow="What Xylarc Does"
            title="We build the systems behind better operations."
            subtitle="AI agents. Automation. Integrations. SaaS. Healthcare platforms. Workflow orchestration."
          />
          <div className={styles.buildGrid}>
            <GlassPanel hover className={styles.buildCard}>
              <span className={styles.buildIcon} aria-hidden="true">⬡</span>
              <h3>Build</h3>
              <p>SaaS products and custom software platforms engineered for specific business domains.</p>
            </GlassPanel>
            <GlassPanel hover className={styles.buildCard}>
              <span className={styles.buildIcon} aria-hidden="true">⟁</span>
              <h3>Connect</h3>
              <p>APIs, CRM, ERP, legacy systems, messaging channels, and data systems — unified into operational flows.</p>
            </GlassPanel>
            <GlassPanel hover className={styles.buildCard}>
              <span className={styles.buildIcon} aria-hidden="true">⟐</span>
              <h3>Automate</h3>
              <p>AI agents, workflows, RPA, document processing, communication, and operational actions — executing reliably.</p>
            </GlassPanel>
          </div>
        </div>
      </section>

      {/* ═══ 4. PROPRIETARY TECHNOLOGY & PLATFORMS ═══ */}
      <section className={`section ${styles.products}`} aria-labelledby="products-heading">
        <div className="container">
          <SectionHeading
            eyebrow="Proprietary Technology"
            title="Systems We Engineered and Brought to Life."
            subtitle="Xylarc AI designs, builds, and operates high-scale technology platforms and bespoke intelligent infrastructure."
          />
          <div className={styles.productGrid}>
            {/* CallMedex Standalone Business Card */}
            <GlassPanel hover as="article" className={styles.productCard}>
              <div className={styles.productAccent} style={{ background: '#168cff' }} aria-hidden="true" />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                <span className="eyebrow" style={{ color: 'var(--blue-1)' }}>Healthcare Technology Business</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--text-3)', background: 'rgba(255, 255, 255, 0.04)', padding: '2px 8px', borderRadius: '4px', border: '1px solid var(--line)' }}>
                  Engineered by Xylarc AI
                </span>
              </div>
              <h3 className={styles.productName}>CallMedex</h3>
              <p className={styles.productTagline}>Healthcare Technology, Reimagined.</p>
              <p className={styles.productDesc}>
                A major healthcare technology platform engineered by Xylarc AI to orchestrate diagnostics, home healthcare, telemedicine, pharmacy fulfillment and connected digital health workflows.
              </p>
              <div className={styles.productDiffs}>
                <span className={styles.productDiff}>PostGIS Spatial Dispatch</span>
                <span className={styles.productDiff}>Specimen Chain-of-Custody</span>
                <span className={styles.productDiff}>ABDM & FHIR Interoperability</span>
                <span className={styles.productDiff}>Dual Web + WhatsApp</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginTop: 'auto', paddingTop: 'var(--space-4)', borderTop: '1px solid var(--line)' }}>
                <Link href="/products/callmedex" className={styles.productCta}>
                  Explore CallMedex →
                </Link>
                <a
                  href="https://www.callmedex.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.productCta}
                  style={{ color: 'var(--cyan)' }}
                  aria-label="Visit external CallMedex website (opens in new tab)"
                >
                  Visit CallMedex.com ↗
                </a>
              </div>
            </GlassPanel>

            {/* Kriya AI SaaS Card */}
            <GlassPanel hover as="article" className={styles.productCard}>
              <div className={styles.productAccent} style={{ background: '#54d59a' }} aria-hidden="true" />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                <span className="eyebrow" style={{ color: 'var(--success)' }}>Hospital AI SaaS Platform</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--text-3)', background: 'rgba(255, 255, 255, 0.04)', padding: '2px 8px', borderRadius: '4px', border: '1px solid var(--line)' }}>
                  Engineered by Xylarc AI
                </span>
              </div>
              <h3 className={styles.productName}>Kriya AI</h3>
              <p className={styles.productTagline}>The AI Operating Layer for Hospitals.</p>
              <p className={styles.productDesc}>
                An AI-powered WhatsApp hospital operating system designed to automate patient communication, appointment workflows, payment gating, reminders, report retrieval and healthcare operations.
              </p>
              <div className={styles.productDiffs}>
                <span className={styles.productDiff}>Zero-LLM Clinical Safety</span>
                <span className={styles.productDiff}>WhatsApp Hospital OS</span>
                <span className={styles.productDiff}>Non-Invasive EMR Sync</span>
                <span className={styles.productDiff}>Payment & Deposit Gating</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginTop: 'auto', paddingTop: 'var(--space-4)', borderTop: '1px solid var(--line)' }}>
                <Link href="/products/kriya-ai" className={styles.productCta} style={{ color: 'var(--success)' }}>
                  Explore Kriya AI →
                </Link>
                <Link href="/contact" className={styles.productCta} style={{ color: 'var(--text-2)' }}>
                  Book Demo →
                </Link>
              </div>
            </GlassPanel>
          </div>
        </div>
      </section>

      {/* ═══ 5. SERVICES ═══ */}
      <section className={`section ${styles.servicesSection}`} aria-labelledby="services-heading">
        <div className="container">
          <SectionHeading
            eyebrow="Services"
            title="When your workflow is complex, we engineer around it."
            subtitle="From AI agents to browser automation — Xylarc builds the technical systems that execute your operations."
          />
          <div className={styles.serviceGrid}>
            {services.slice(0, 8).map((service) => (
              <GlassPanel key={service.id} hover className={styles.serviceCard}>
                <h3 className={styles.serviceTitle}>{service.shortTitle}</h3>
                <p className={styles.serviceDesc}>{service.description}</p>
                <div className={styles.serviceMechanisms}>
                  {service.mechanisms.slice(0, 3).map((m) => (
                    <span key={m} className={styles.serviceMech}>{m}</span>
                  ))}
                </div>
              </GlassPanel>
            ))}
          </div>
          <div className={styles.seeAll}>
            <Button href="/services" variant="secondary">
              View All Services
            </Button>
          </div>
        </div>
      </section>

      {/* ═══ 6. ENGINEERING METHOD ═══ */}
      <section className={`section ${styles.method}`} aria-labelledby="method-heading">
        <div className="container">
          <SectionHeading
            eyebrow="Engineering Method"
            title="From problem to production."
            subtitle="A structured path from understanding your workflow to deploying the system that automates it."
          />
          <div className={styles.methodGrid}>
            {engineeringSteps.map((step) => (
              <div key={step.step} className={styles.methodStep}>
                <span className={styles.methodNum}>{step.step}</span>
                <div>
                  <h3 className={styles.methodTitle}>{step.title}</h3>
                  <p className={styles.methodDesc}>{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 7. TECHNOLOGY ARCHITECTURE ═══ */}
      <section className={`section ${styles.techSection}`} aria-labelledby="tech-heading">
        <div className="container">
          <SectionHeading
            eyebrow="Technology"
            title="AI connected to the systems that run your business."
            subtitle="The Xylarc system stack: from experience layer to infrastructure."
          />
          <div className={styles.techStack}>
            {techLayers.map((layer, i) => (
              <div key={layer.label} className={styles.techLayer}>
                <div className={styles.techLayerLabel}>
                  <span className={styles.techLayerNum}>{String(i + 1).padStart(2, '0')}</span>
                  <span>{layer.label}</span>
                </div>
                <div className={styles.techItems}>
                  {layer.items.map((item) => (
                    <span key={item} className={styles.techItem}>{item}</span>
                  ))}
                </div>
                {i < techLayers.length - 1 && (
                  <div className={styles.techConnector} aria-hidden="true">↓</div>
                )}
              </div>
            ))}
          </div>
          <div className={styles.seeAll}>
            <Button href="/technology" variant="secondary">
              Explore Technology
            </Button>
          </div>
        </div>
      </section>

      {/* ═══ 8. SECURITY ═══ */}
      <section className={`section ${styles.secSection}`} aria-labelledby="security-heading">
        <div className="container">
          <SectionHeading
            eyebrow="Security"
            title="Security is engineered into the system."
            subtitle="Built with security principles at every layer — not added after deployment."
          />
          <div className={styles.secGrid}>
            {securityPrinciples.map((item) => (
              <GlassPanel key={item.title} className={styles.secCard}>
                <h3 className={styles.secTitle}>{item.title}</h3>
                <p className={styles.secDesc}>{item.description}</p>
              </GlassPanel>
            ))}
          </div>
          <div className={styles.seeAll}>
            <Button href="/security" variant="secondary">
              Review Security
            </Button>
          </div>
        </div>
      </section>

      {/* ═══ 9. INDUSTRIES ═══ */}
      <section className={`section ${styles.industrySection}`} aria-labelledby="industries-heading">
        <div className="container">
          <SectionHeading
            eyebrow="Industries"
            title="Built for businesses with complex, repetitive, disconnected operations."
            subtitle="Healthcare is our first deep vertical. Intelligent automation is our broader capability."
          />
          <div className={styles.industryGrid}>
            {industries.slice(0, 4).map((ind) => (
              <GlassPanel key={ind.id} hover className={styles.industryCard}>
                {ind.evidence === 'demonstrated' && (
                  <span className={styles.industryEvidence}>Demonstrated</span>
                )}
                <h3>{ind.name}</h3>
                <p className={styles.industryDesc}>{ind.description}</p>
              </GlassPanel>
            ))}
          </div>
          <div className={styles.seeAll}>
            <Button href="/industries" variant="secondary">
              View All Industries
            </Button>
          </div>
        </div>
      </section>

      {/* ═══ 10. WHY XYLARC ═══ */}
      <section className={`section ${styles.whySection}`} aria-labelledby="why-heading">
        <div className="container">
          <SectionHeading
            eyebrow="Why Xylarc"
            title="Engineering depth. Intelligent automation. Real systems."
          />
          <div className={styles.whyGrid}>
            {whyPillars.map((pillar) => (
              <div key={pillar.title} className={styles.whyCard}>
                <h3 className={styles.whyTitle}>{pillar.title}</h3>
                <p className={styles.whyDesc}>{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
