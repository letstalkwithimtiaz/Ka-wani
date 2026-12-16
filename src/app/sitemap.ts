import type { MetadataRoute } from 'next';
import { ANNOUNCEMENTS, BOOKS_CATALOG, PAPERS, SITE_CONFIG } from '@/src/data/mockData';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/$/, '');

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: new Date('2026-12-10'),
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/books/`,
      lastModified: new Date('2026-12-10'),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/journals/`,
      lastModified: new Date('2026-12-10'),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/news/`,
      lastModified: new Date('2026-12-10'),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/services/`,
      lastModified: new Date('2026-12-10'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/editorial-board/`,
      lastModified: new Date('2026-11-15'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/author-guidelines/`,
      lastModified: new Date('2026-11-15'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/about/`,
      lastModified: new Date('2026-11-01'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact/`,
      lastModified: new Date('2026-11-01'),
      changeFrequency: 'yearly',
      priority: 0.6,
    },
  ];

  const bookRoutes: MetadataRoute.Sitemap = BOOKS_CATALOG.map((book) => ({
    url: `${baseUrl}/books/${book.slug}/`,
    lastModified: new Date('2026-12-10'),
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  const newsRoutes: MetadataRoute.Sitemap = ANNOUNCEMENTS.map((item) => ({
    url: `${baseUrl}/news/${item.slug}/`,
    lastModified: new Date('2026-12-10'),
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  const paperRoutes: MetadataRoute.Sitemap = PAPERS.map((paper) => ({
    url: `${baseUrl}/papers/${paper.slug}/`,
    lastModified: new Date(paper.publishedDate),
    changeFrequency: 'monthly',
    priority: 0.9,
  }));

  return [...staticRoutes, ...bookRoutes, ...newsRoutes, ...paperRoutes];
}
