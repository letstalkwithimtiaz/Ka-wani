import type { Metadata } from 'next';
import Link from 'next/link';
import { Mail } from 'lucide-react';
import { BOOKS_CATALOG, SITE_CONFIG } from '@/src/data/mockData';
import Breadcrumb from '@/src/components/Breadcrumb';
import BooksShowcaseClient from '@/src/components/BooksShowcaseClient';

export const metadata: Metadata = {
  title: 'Books — Published Monographs, Edited Volumes & Field Atlases',
  description: `Browse published academic monographs, edited volumes, and illustrated botanical atlases from ${SITE_CONFIG.journalName}. Contact the author directly to purchase print editions.`,
  alternates: {
    canonical: '/books/',
  },
  openGraph: {
    title: `Books | ${SITE_CONFIG.journalName}`,
    description:
      'Academic monographs, edited volumes, and botanical atlases available for direct author order.',
  },
};

export default function BooksPage() {
  const booksJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `Books — ${SITE_CONFIG.journalName}`,
    description:
      'Published academic monographs, edited collections, and botanical field atlases.',
    url: `${SITE_CONFIG.siteUrl.replace(/\/$/, '')}/books/`,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: BOOKS_CATALOG.map((book, idx) => ({
        '@type': 'Book',
        position: idx + 1,
        name: book.title,
        isbn: book.isbn,
        numberOfPages: book.pages,
      })),
    },
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(booksJsonLd) }}
      />

      <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Books' }]} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8 space-y-6 border-b border-background-300">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <h1 className="text-3xl sm:text-4xl font-bold text-text-950">
              Books
            </h1>
            <p className="text-base text-text-800 max-w-3xl leading-relaxed">
              Browse monographs, edited collections, and botanical field atlases. Select any title to inspect chapter details and ISBN records, or contact the author directly for print orders.
            </p>
          </div>

          <Link
            href="/contact/"
            className="btn-base bg-accent-700 hover:bg-accent-800 text-background-50 shadow-sm shrink-0 self-start md:self-auto"
          >
            <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Inquire About Bulk Orders</span>
          </Link>
        </div>
      </div>

      <BooksShowcaseClient />
    </div>
  );
}
