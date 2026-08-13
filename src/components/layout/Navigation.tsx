'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navigation, brand, cta } from '@/content/brand';
import { Button } from '@/components/ui/Button';
import styles from './Navigation.module.css';
import { cn } from '@/lib/utils';

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handle = requestAnimationFrame(() => {
      setMobileOpen(false);
      setActiveDropdown(null);
    });
    return () => cancelAnimationFrame(handle);
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle('menu-open', mobileOpen);
    return () => document.body.classList.remove('menu-open');
  }, [mobileOpen]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      setMobileOpen(false);
      setActiveDropdown(null);
    }
  }, []);

  return (
    <header
      className={cn(styles.header, scrolled && styles.scrolled)}
      onKeyDown={handleKeyDown}
    >
      <nav className={styles.nav} aria-label="Main navigation">
        <Link href="/" className={styles.logo} aria-label="Xylarc AI Home">
          <XylarcLogo />
          <span className={styles.logoText}>{brand.name}</span>
        </Link>

        {/* Desktop Links */}
        <ul className={styles.links} role="menubar">
          {navigation.map((item) => (
            <li
              key={item.label}
              className={styles.linkItem}
              role="none"
              onMouseEnter={() => 'children' in item && item.children ? setActiveDropdown(item.label) : undefined}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link
                href={item.href}
                className={cn(styles.link, pathname.startsWith(item.href) && styles.active)}
                role="menuitem"
                aria-haspopup={'children' in item && item.children ? 'true' : undefined}
                aria-expanded={'children' in item && item.children ? activeDropdown === item.label : undefined}
              >
                {item.label}
              </Link>
              {'children' in item && item.children && activeDropdown === item.label && (
                <div className={styles.dropdown} role="menu">
                  {item.children.map((child) => (
                    <Link
                      key={child.label}
                      href={child.href}
                      className={styles.dropdownItem}
                      role="menuitem"
                    >
                      <span className={styles.dropdownLabel}>{child.label}</span>
                      <span className={styles.dropdownDesc}>{child.description}</span>
                    </Link>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>

        <div className={styles.actions}>
          <Button href={cta.primary.href} size="sm">
            {cta.primary.label}
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          className={styles.mobileToggle}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          <span className={cn(styles.hamburger, mobileOpen && styles.hamburgerOpen)}>
            <span /><span /><span />
          </span>
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className={styles.mobileMenu} role="dialog" aria-label="Navigation menu">
          <ul className={styles.mobileLinks}>
            {navigation.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className={cn(styles.mobileLink, pathname.startsWith(item.href) && styles.active)}
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
                {'children' in item && item.children && (
                  <ul className={styles.mobileSubLinks}>
                    {item.children.map((child) => (
                      <li key={child.label}>
                        <Link
                          href={child.href}
                          className={styles.mobileSubLink}
                          onClick={() => setMobileOpen(false)}
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <div className={styles.mobileCta}>
            <Button href={cta.primary.href} size="lg" onClick={() => setMobileOpen(false)}>
              {cta.primary.label}
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}

function XylarcLogo() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="logo-grad" x1="0" y1="0" x2="32" y2="32">
          <stop offset="0%" stopColor="#c8ced8" />
          <stop offset="50%" stopColor="#168cff" />
          <stop offset="100%" stopColor="#55dcff" />
        </linearGradient>
      </defs>
      <path d="M16 2L4 9v14l12 7 12-7V9L16 2z" stroke="url(#logo-grad)" strokeWidth="1.5" fill="none" />
      <path d="M16 6L8 10.5v11L16 26l8-4.5v-11L16 6z" stroke="url(#logo-grad)" strokeWidth="1" fill="none" opacity="0.6" />
      <circle cx="16" cy="16" r="4" fill="url(#logo-grad)" opacity="0.8" />
      <path d="M16 12v8M12 16h8" stroke="#168cff" strokeWidth="1" opacity="0.5" />
      <circle cx="16" cy="8" r="1.5" fill="#168cff" opacity="0.7" />
      <circle cx="8" cy="12" r="1.5" fill="#168cff" opacity="0.5" />
      <circle cx="24" cy="12" r="1.5" fill="#168cff" opacity="0.5" />
      <circle cx="8" cy="20" r="1.5" fill="#55dcff" opacity="0.4" />
      <circle cx="24" cy="20" r="1.5" fill="#55dcff" opacity="0.4" />
      <circle cx="16" cy="24" r="1.5" fill="#55dcff" opacity="0.6" />
    </svg>
  );
}
