import type { Metadata } from 'next';
import { ExternalLink } from 'lucide-react';
import { OJS_EXTERNAL_URL, SITE_CONFIG } from '@/src/data/mockData';
import Breadcrumb from '@/src/components/Breadcrumb';
import JournalsShowcaseClient from '@/src/components/JournalsShowcaseClient';

export const metadata: Metadata = {
  title: 'Journals',
  description: `Explore live open-access journals connected to ${SITE_CONFIG.journalName} on the Open Journal Systems (OJS) platform.`,
  alternates: {
    canonical: '/journals/',
  },
  openGraph: {
    title: `Journals | ${SITE_CONFIG.journalName}`,
    description: 'Browse connected OJS journals and current issues.',
  },
};

export default function JournalsPage() {
  return (
    <div>
      <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Journals' }]} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-12 pb-8 space-y-6">

        <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <h1 className="text-3xl sm:text-4xl font-bold text-text-900">
              Journals Directory
            </h1>
            <p className="text-base text-text-800 max-w-3xl leading-relaxed">
              Click any journal card below to open its full reader portal, current issue, and editorial archives on Open Journal Systems (OJS).
            </p>
          </div>

          <a
            href={OJS_EXTERNAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-base bg-accent-700 hover:bg-accent-800 text-background-50 shrink-0 self-start md:self-auto"
          >
            <span>Open Live Journal (OJS)</span>
            <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
        </header>
      </div>

      <JournalsShowcaseClient />
    </div>
  );
}
