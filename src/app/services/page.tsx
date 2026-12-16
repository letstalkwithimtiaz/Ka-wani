import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Mail } from 'lucide-react';
import { SITE_CONFIG, WHAT_WE_OFFER } from '@/src/data/mockData';
import Breadcrumb from '@/src/components/Breadcrumb';

export const metadata: Metadata = {
  title: 'What We Offer — Scholarly & Book Services',
  description: `Explore direct book orders, university library supply, connected OJS journal access, edited volume publishing, and academic seminars offered by ${SITE_CONFIG.journalName}.`,
  alternates: {
    canonical: '/services/',
  },
  openGraph: {
    title: `What We Offer | ${SITE_CONFIG.journalName}`,
    description: 'Academic book supply, institutional library services, and connected OJS journal publishing.',
  },
};

export default function ServicesPage() {
  return (
    <>
      <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'What We Offer' }]} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-background-300">
          <div className="space-y-2">
            <h1 className="text-3xl sm:text-4xl font-bold text-text-950">
              What We Offer
            </h1>
            <p className="text-base text-text-800 max-w-3xl leading-relaxed">
              Structured publishing, direct print monograph supply, connected open-access journal distribution, and scholarly advisory services.
            </p>
          </div>

          <Link
            href="/contact/"
            className="btn-base bg-accent-700 hover:bg-accent-800 text-background-50 shadow-sm shrink-0 self-start sm:self-auto"
          >
            <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Contact Author Desk</span>
          </Link>
        </header>

        <div className="grid grid-cols-1 gap-4">
          {WHAT_WE_OFFER.map((offer, idx) => (
            <article
              key={offer.title}
              className="bg-primary-50 border border-background-300 rounded-lg p-6 flex flex-col sm:flex-row sm:items-start gap-4 shadow-sm hover:shadow-md transition-all duration-200"
            >
              <div className="flex items-center gap-3 shrink-0">
                <span className="w-8 h-8 rounded-md bg-accent-100 border border-accent-300 text-accent-800 font-mono text-xs font-bold flex items-center justify-center tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <CheckCircle2
                  className="w-5 h-5 text-accent-800 shrink-0"
                  aria-hidden="true"
                />
              </div>

              <div className="space-y-2 min-w-0 flex-1">
                <h2 className="text-xl font-bold text-text-950 leading-snug">
                  {offer.title}
                </h2>
                <p className="text-base text-text-800 leading-relaxed">
                  {offer.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="pt-4 flex flex-wrap items-center gap-4">
          <Link
            href="/books/"
            className="btn-base bg-primary-500 hover:bg-primary-600 text-text-950 shadow-sm"
          >
            <span>Explore Books &amp; Editions</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </Link>
          <Link
            href="/journals/"
            className="btn-base border border-background-300 bg-background-100 hover:bg-secondary-100 text-text-950 shadow-xs"
          >
            <span>Explore Connected Journals</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </>
  );
}
