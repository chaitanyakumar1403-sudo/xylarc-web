'use client';

import { useState } from 'react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { PrimaryButton } from '@/components/ui/Button';
import { companyContacts } from '@/content/brand';
import styles from './contact.module.css';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    companyType: 'Enterprise',
    projectType: 'Workflow Automation',
    scale: '1,000 - 10,000 requests/mo',
    message: '',
    honeypot: '',
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatus('success');
      } else {
        setStatus('error');
        setErrorMessage(data.message || 'Failed to submit form.');
      }
    } catch {
      setStatus('error');
      setErrorMessage('Network error occurred. Please try again.');
    }
  };

  return (
    <main className="page-wrapper">
      <div className="bg-illumination" />

      <Container>
        {/* Header */}
        <div style={{ maxWidth: '900px', marginInline: 'auto', marginBottom: 'var(--space-12)', textAlign: 'center' }}>
          <SectionHeading
            eyebrow="Initiate Conversation"
            title="Book an Engineering Consultation"
            subtitle="Discuss your operational bottleneck, SaaS integration, or healthcare automation requirements directly with Xylarc engineers."
          />
        </div>

        <div className="grid-12" style={{ alignItems: 'flex-start', marginBottom: 'var(--space-20)' }}>
          {/* Form Column */}
          <div className="col-span-7">
            <GlassPanel style={{ padding: 'var(--space-8)' }}>
              {status === 'success' ? (
                <div className={styles.successBox}>
                  <div className={styles.successIcon}>
                    ✓
                  </div>
                  <h3 style={{ fontSize: 'var(--text-2xl)', fontWeight: 600, color: 'var(--text-0)', marginBottom: 'var(--space-2)' }}>Consultation Request Received</h3>
                  <p style={{ color: 'var(--text-1)', fontSize: 'var(--text-sm)', lineHeight: 'var(--leading-relaxed)', maxWidth: '480px', marginInline: 'auto' }}>
                    Thank you. A Xylarc AI systems engineer will review your project requirements and contact you within 24 business hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
                  {/* Honeypot anti-spam field */}
                  <input
                    type="text"
                    name="honeypot"
                    value={formData.honeypot}
                    onChange={handleChange}
                    style={{ display: 'none' }}
                    tabIndex={-1}
                    autoComplete="off"
                  />

                  {/* Row 1: Name & Email */}
                  <div className={styles.formGrid2}>
                    <div className={styles.formGroup}>
                      <label htmlFor="name" className={styles.label}>
                        Full Name *
                      </label>
                      <input
                        id="name"
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className={styles.input}
                      />
                    </div>

                    <div className={styles.formGroup}>
                      <label htmlFor="email" className={styles.label}>
                        Business Email *
                      </label>
                      <input
                        id="email"
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@company.com"
                        className={styles.input}
                      />
                    </div>
                  </div>

                  {/* Row 2: Company & Phone */}
                  <div className={styles.formGrid2}>
                    <div className={styles.formGroup}>
                      <label htmlFor="company" className={styles.label}>
                        Company / Organization
                      </label>
                      <input
                        id="company"
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Acme Corp"
                        className={styles.input}
                      />
                    </div>

                    <div className={styles.formGroup}>
                      <label htmlFor="phone" className={styles.label}>
                        Phone Number
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 94933 86498"
                        className={styles.input}
                      />
                    </div>
                  </div>

                  {/* Row 3: Company Type, Interest, Scale */}
                  <div className={styles.formGrid3}>
                    <div className={styles.formGroup}>
                      <label htmlFor="companyType" className={styles.label}>
                        Company Type
                      </label>
                      <select
                        id="companyType"
                        name="companyType"
                        value={formData.companyType}
                        onChange={handleChange}
                        className={styles.select}
                      >
                        <option value="Enterprise">Enterprise</option>
                        <option value="Hospital / Healthcare Group">Hospital / Healthcare</option>
                        <option value="High-Growth SaaS / Startup">Growth Startup</option>
                        <option value="Mid-Market Business">Mid-Market</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div className={styles.formGroup}>
                      <label htmlFor="projectType" className={styles.label}>
                        Project Interest
                      </label>
                      <select
                        id="projectType"
                        name="projectType"
                        value={formData.projectType}
                        onChange={handleChange}
                        className={styles.select}
                      >
                        <option value="Workflow Automation">Workflow Automation</option>
                        <option value="Autonomous AI Agents">Autonomous AI Agents</option>
                        <option value="CallMedex Healthcare Platform">CallMedex Platform</option>
                        <option value="Kriya AI Hospital OS">Kriya AI Hospital OS</option>
                        <option value="Custom Integrations / RPA">Custom RPA & Tools</option>
                        <option value="Other Technical Project">Other Consultation</option>
                      </select>
                    </div>

                    <div className={styles.formGroup}>
                      <label htmlFor="scale" className={styles.label}>
                        Expected Scale
                      </label>
                      <select
                        id="scale"
                        name="scale"
                        value={formData.scale}
                        onChange={handleChange}
                        className={styles.select}
                      >
                        <option value="< 1,000 req/mo">&lt; 1,000 req/mo</option>
                        <option value="1,000 - 10,000 req/mo">1,000 - 10k req/mo</option>
                        <option value="10,000 - 100,000 req/mo">10k - 100k req/mo</option>
                        <option value="100,000+ req/mo">100k+ req/mo</option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div className={styles.formGroup}>
                    <label htmlFor="message" className={styles.label}>
                      Project & Automation Requirement *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Describe your current operational workflow, system bottlenecks, or technical goals..."
                      className={styles.textarea}
                    />
                  </div>

                  {/* Error display */}
                  {status === 'error' && (
                    <div style={{ padding: 'var(--space-4)', borderRadius: 'var(--radius-md)', background: 'rgba(255, 100, 119, 0.1)', border: '1px solid rgba(255, 100, 119, 0.3)', color: 'var(--danger)', fontSize: 'var(--text-xs)' }}>
                      {errorMessage}
                    </div>
                  )}

                  {/* Submit Button */}
                  <PrimaryButton
                    type="submit"
                    disabled={status === 'submitting'}
                    size="lg"
                    style={{ width: '100%', justifyContent: 'center' }}
                  >
                    {status === 'submitting' ? 'Submitting Request...' : 'Submit Consultation Request'}
                  </PrimaryButton>
                </form>
              )}
            </GlassPanel>
          </div>

          {/* Contact Details Column */}
          <div className="col-span-5" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
            <GlassPanel style={{ padding: 'var(--space-6)' }}>
              <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 600, color: 'var(--text-0)', marginBottom: 'var(--space-4)' }}>
                Direct Contact Channels
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                <div className={styles.infoCard}>
                  <div className={styles.infoLabel}>Corporate HQ</div>
                  <div className={styles.infoVal}>{companyContacts.company.address}</div>
                </div>

                <div className={styles.infoCard}>
                  <div className={styles.infoLabel}>Direct Phone & WhatsApp</div>
                  <div className={styles.infoVal}>
                    <a href={companyContacts.company.phoneHref} className={styles.phoneLink}>
                      {companyContacts.company.phone}
                    </a>
                  </div>
                </div>

                <div className={styles.infoCard}>
                  <div className={styles.infoLabel}>General Engineering Enquiries</div>
                  <div className={styles.infoVal}>
                    <a
                      href={companyContacts.company.emailHref}
                      className={styles.productEmailLink}
                      aria-label="Email Xylarc AI team"
                    >
                      <span>✉</span> {companyContacts.company.email}
                    </a>
                  </div>
                </div>

                <div className={styles.productContactCard}>
                  <div className={styles.infoLabel}>{companyContacts.products.callmedex.label}</div>
                  <a
                    href={companyContacts.products.callmedex.emailHref}
                    className={styles.productEmailLink}
                    style={{ color: 'var(--cyan)' }}
                    aria-label="Email CallMedex team"
                  >
                    <span>✉</span> {companyContacts.products.callmedex.email}
                  </a>
                  <p style={{ color: 'var(--text-2)', fontSize: 'var(--text-xs)', marginTop: '2px', lineHeight: '1.4' }}>
                    Healthcare technology business & diagnostics workflows
                  </p>
                </div>

                <div className={styles.productContactCard}>
                  <div className={styles.infoLabel}>{companyContacts.products.kriyaAI.label}</div>
                  <a
                    href={companyContacts.products.kriyaAI.emailHref}
                    className={styles.productEmailLink}
                    style={{ color: 'var(--success)' }}
                    aria-label="Email Kriya AI team"
                  >
                    <span>✉</span> {companyContacts.products.kriyaAI.email}
                  </a>
                  <p style={{ color: 'var(--text-2)', fontSize: 'var(--text-xs)', marginTop: '2px', lineHeight: '1.4' }}>
                    Hospital WhatsApp automation SaaS & clinical safety
                  </p>
                </div>
              </div>
            </GlassPanel>

            <GlassPanel style={{ padding: 'var(--space-6)' }}>
              <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 600, color: 'var(--text-0)', marginBottom: 'var(--space-2)' }}>Technical Confidentiality</h3>
              <p style={{ color: 'var(--text-2)', fontSize: 'var(--text-xs)', lineHeight: 'var(--leading-relaxed)' }}>
                All technical disclosures and process discussions are treated under strict confidentiality. We do not share project specifications or operational data with third parties.
              </p>
            </GlassPanel>
          </div>
        </div>
      </Container>
    </main>
  );
}
