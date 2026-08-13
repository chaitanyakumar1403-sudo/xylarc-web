import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://xylarc.ai';
  const lastModified = new Date();

  const routes = [
    '',
    '/products',
    '/products/callmedex',
    '/products/kriya-ai',
    '/services',
    '/industries',
    '/technology',
    '/security',
    '/about',
    '/contact',
    '/privacy',
    '/terms',
    '/cookies',
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1.0 : route.startsWith('/products') ? 0.9 : 0.8,
  }));
}
