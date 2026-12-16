import type { Metadata } from 'next';
import Link from 'next/link';
import { Mail } from 'lucide-react';
import { SITE_CONFIG } from '@/src/data/mockData';
import Breadcrumb from '@/src/components/Breadcrumb';
import BooksShowcaseClient from '@/src/components/BooksShowcaseClient';

export const metadata: Metadata = {
  title: 'Books & Editions',
  description: `Browse published academic monographs, edited volumes, and illustrated botanical atlases from ${SITE_CONFIG.journalName}. Contact the author directly to purchase print editions.`,
  alternates: {
    canonical: '/books/',
  },
  openGraph: {
    title: `Books & Editions | ${SITE_CONFIG.journalName}`,
    description: 'Academic monographs, edited volumes, and botanical atlases available for direct author order.',
  },
};

export default function BooksPage() {
  return (
    <div>
      <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Books & Editions' }]} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8 space-y-6 border-b border-background-300">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <h1 className="text-3xl sm:text-4xl font-bold text-text-950">
              Books &amp; Editions
            </h1>
            <p className="text-base text-text-800 max-w-3xl leading-relaxed">
              Browse monographs, edited collections, and botanical field atlases. Review full chapter outlines and ISBN records, then contact the author directly for single copies or university library orders.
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
