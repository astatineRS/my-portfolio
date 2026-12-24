import type { MetadataRoute } from 'next';
import { pages } from '@/content';
import { site } from '@/pageMeta';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site, changeFrequency: 'monthly', priority: 1 },
    ...Object.values(pages).map((p) => ({ url: `${site}${p.path}`, changeFrequency: 'monthly' as const, priority: 0.8 })),
  ];
}
