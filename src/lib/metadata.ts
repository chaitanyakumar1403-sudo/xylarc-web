/**
 * XYLARC AI — Metadata Helper
 * Source: CLAUDE.md §36, §61, §45
 * Generates consistent SEO metadata for all pages.
 */

import type { Metadata } from 'next';
import { seo, brand, companyContacts } from '@/content/brand';

interface PageMetadata {
  title: string;
  description: string;
  path?: string;
  ogImage?: string;
}

export function generatePageMetadata({ title, description, path = '', ogImage }: PageMetadata): Metadata {
  const url = `${seo.siteUrl}${path}`;
  const fullTitle = path === '' ? seo.title : `${title} | ${brand.nameSentence}`;

  return {
    title: fullTitle,
    description,
    metadataBase: new URL(seo.siteUrl),
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: brand.nameSentence,
      type: 'website',
      locale: 'en_IN',
      ...(ogImage && { images: [{ url: ogImage, width: 1200, height: 630, alt: title }] }),
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: brand.nameSentence,
    description: brand.description,
    url: seo.siteUrl,
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: companyContacts.company.phone,
        contactType: 'customer support',
      },
      {
        '@type': 'ContactPoint',
        email: companyContacts.products.callmedex.email,
        contactType: 'sales',
        productSupported: companyContacts.products.callmedex.name,
      },
      {
        '@type': 'ContactPoint',
        email: companyContacts.products.kriyaAI.email,
        contactType: 'sales',
        productSupported: companyContacts.products.kriyaAI.name,
      },
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Visakhapatnam',
      addressRegion: 'Andhra Pradesh',
      addressCountry: 'IN',
    },
  };
}

export function generateWebsiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: brand.nameSentence,
    url: seo.siteUrl,
    description: brand.description,
  };
}
