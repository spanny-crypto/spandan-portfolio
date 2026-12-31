import type { MetadataRoute } from 'next';
import { portfolioData, siteConfig } from '@/data';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: `${siteConfig.url}/`, lastModified, changeFrequency: 'weekly', priority: 1 },
    { url: `${siteConfig.url}/founder/`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    ...portfolioData.projects.filter((p) => p.id !== 'janus').map((p) => ({ url: `${siteConfig.url}/work/${p.id}/`, lastModified, changeFrequency: 'monthly' as const, priority: 0.6 })),
  ];
}
