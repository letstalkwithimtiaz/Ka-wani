import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/src/data/mockData';
import Breadcrumb from '@/src/components/Breadcrumb';
import GuidelinesTabsClient from '@/src/components/GuidelinesTabsClient';

export const metadata: Metadata = {
  title: 'Author Guidelines & Editorial Policies',
  description: `Manuscript formatting instructions, double-blind peer review workflow, CC BY 4.0 open access policy, and COPE publication ethics for ${SITE_CONFIG.journalName}.`,
  alternates: {
    canonical: '/author-guidelines/',
  },
  openGraph: {
    title: `Author Guidelines & Policies | ${SITE_CONFIG.journalName}`,
    description:
      'Submission guidelines, double-blind peer review standards, and open-access copyright policies.',
  },
};

export default function AuthorGuidelinesPage() {
  return (
    <>
      <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Author Guidelines' }]} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-8">

      <header className="pb-6 border-b border-background-200 space-y-2">
        <h1 className="text-3xl sm:text-4xl font-bold text-text-900">
          Author Guidelines &amp; Publishing Policies
        </h1>
        <p className="text-base text-text-800 max-w-3xl leading-relaxed">
          Everything authors, referees, and institutional librarians need to prepare submissions, navigate double-blind review, and verify open-access licensing.
        </p>
      </header>

      <GuidelinesTabsClient />
      </div>
    </>
  );
}
