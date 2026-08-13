import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/layout/Footer';
import { generatePageMetadata, generateOrganizationSchema, generateWebsiteSchema } from '@/lib/metadata';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
  display: 'swap',
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = generatePageMetadata({
  title: 'Xylarc AI | Intelligent Systems, SaaS & Business Automation',
  description:
    'Xylarc AI engineers intelligent systems, SaaS platforms, and automation solutions that connect workflows, integrate business systems, and turn complex operations into scalable technology.',
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(generateOrganizationSchema()) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(generateWebsiteSchema()) }}
        />
      </head>
      <body className="antialiased bg-[#05070b] text-[#b8c1cf]">
        <Navigation />
        <main id="main-content" className="pt-[80px]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
