/**
 * XYLARC AI — Metadata & SEO Architecture Helper
 * Source: CLAUDE.md §36, §61, §45
 * Generates consistent SEO metadata and Schema.org structured data.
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
    legalName: brand.nameSentence,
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
        productSupported: 'CallMedex Healthcare Technology Platform',
      },
      {
        '@type': 'ContactPoint',
        email: companyContacts.products.kriyaAI.email,
        contactType: 'sales',
        productSupported: 'Kriya AI Hospital Operating System',
      },
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Visakhapatnam',
      addressRegion: 'Andhra Pradesh',
      addressCountry: 'IN',
    },
    makesOffer: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'SoftwareApplication',
          name: 'CallMedex',
          applicationCategory: 'HealthApplication',
          description: 'Healthcare orchestration platform engineered by Xylarc AI connecting diagnostics, spatial dispatch, telemedicine, and pharmacy.',
          url: 'https://www.callmedex.com',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'SoftwareApplication',
          name: 'Kriya AI',
          applicationCategory: 'BusinessApplication',
          description: 'WhatsApp hospital operating system SaaS engineered by Xylarc AI with deterministic clinical safety firewall.',
          url: `${seo.siteUrl}/products/kriya-ai`,
        },
      },
    ],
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
