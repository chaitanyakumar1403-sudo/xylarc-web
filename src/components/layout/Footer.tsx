import Link from 'next/link';
import { brand, companyContacts, footerNav, cta } from '@/content/brand';
import { Button } from '@/components/ui/Button';
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      {/* Pre-Footer CTA */}
      <section className={styles.ctaSection} aria-labelledby="footer-cta-heading">
        <div className="container">
          <div className={styles.ctaInner}>
            <h2 id="footer-cta-heading" className={styles.ctaHeading}>
              Have a complex workflow?<br />
              <span className="text-gradient">Let&apos;s engineer the system around it.</span>
            </h2>
            <div className={styles.ctaButtons}>
              <Button href={cta.primary.href} size="lg">
                {cta.primary.label}
              </Button>
              <a href={companyContacts.company.phoneHref} className={styles.ctaPhone}>
                {companyContacts.company.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Content */}
      <div className="container">
        <div className={styles.grid}>
          {/* Brand Column */}
          <div className={styles.brandCol}>
            <Link href="/" className={styles.logo}>
              <span className={styles.logoName}>{brand.name}</span>
            </Link>
            <p className={styles.tagline}>{brand.tagline}</p>
            <p className={styles.location}>{companyContacts.company.location}</p>
          </div>

          {/* Navigation */}
          <div className={styles.col}>
            <h3 className={styles.colTitle}>Navigation</h3>
            <ul className={styles.colLinks}>
              {footerNav.navigation.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className={styles.colLink}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products & Platforms */}
          <div className={styles.col}>
            <h3 className={styles.colTitle}>Platforms</h3>
            <ul className={styles.colLinks}>
              {footerNav.products.map((item) => (
                <li key={item.label}>
                  {'external' in item && item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.colLink}
                      style={{ color: 'var(--cyan)' }}
                      aria-label={`${item.label} (opens in new tab)`}
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link href={item.href} className={styles.colLink}>
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className={styles.col}>
            <h3 className={styles.colTitle}>Direct Channels</h3>
            <ul className={styles.colLinks}>
              <li className={styles.contactItem}>
                <span className={styles.contactItemLabel}>Direct Phone</span>
                <a href={companyContacts.company.phoneHref} className={styles.colLink}>
                  {companyContacts.company.phone}
                </a>
              </li>
              <li className={styles.contactItem}>
                <span className={styles.contactItemLabel}>CallMedex</span>
                <a
                  href={companyContacts.products.callmedex.emailHref}
                  className={`${styles.colLink} ${styles.emailLink}`}
                  aria-label="Email CallMedex team"
                >
                  {companyContacts.products.callmedex.email}
                </a>
              </li>
              <li className={styles.contactItem}>
                <span className={styles.contactItemLabel}>Kriya AI</span>
                <a
                  href={companyContacts.products.kriyaAI.emailHref}
                  className={`${styles.colLink} ${styles.emailLink}`}
                  aria-label="Email Kriya AI team"
                  style={{ color: 'var(--success)' }}
                >
                  {companyContacts.products.kriyaAI.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className={styles.col}>
            <h3 className={styles.colTitle}>Legal</h3>
            <ul className={styles.colLinks}>
              {footerNav.legal.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className={styles.colLink}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} {brand.nameSentence}. All rights reserved.
          </p>
          <p className={styles.signature}>{brand.signature}</p>
        </div>
      </div>
    </footer>
  );
}
