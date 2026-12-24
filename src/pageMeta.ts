import type { Metadata } from 'next';
import { pages } from '@/content';

export const site = 'https://raunakshukla.netlify.app';

/* Search and share details for one page. */
export function pageMeta(key: keyof typeof pages): Metadata {
  const { path, title, description } = pages[key];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: 'Raunak Shukla', locale: 'en_US', type: 'website', images: ['/opengraph-image'] },
    twitter: { card: 'summary_large_image', title, description, images: ['/opengraph-image'] },
  };
}
