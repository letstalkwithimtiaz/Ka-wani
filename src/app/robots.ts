import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/src/data/mockData';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/$/, '');

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
      },
      {
        userAgent: 'Googlebot-Scholar',
        allow: ['/', '/papers/', '/journals/'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
