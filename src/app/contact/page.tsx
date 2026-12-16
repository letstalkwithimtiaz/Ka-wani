import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Clock, Mail, MapPin, Shield } from 'lucide-react';
import { PROFESSOR_PROFILE, SITE_CONFIG } from '@/src/data/mockData';
import Breadcrumb from '@/src/components/Breadcrumb';
import ContactFormClient from '@/src/components/ContactFormClient';

export const metadata: Metadata = {
  title: 'Contact — Book Orders, Library Supply & Editorial Office',
  description: `Contact the editorial office of ${SITE_CONFIG.journalName} and ${PROFESSOR_PROFILE.name} at the University of Edinburgh.`,
  alternates: {
    canonical: '/contact/',
  },
  openGraph: {
    title: `Contact | ${SITE_CONFIG.journalName}`,
    description:
      'Editorial office address, direct book order inquiries, and academic correspondence form.',
  },
};

export default function ContactPage() {
  return (
    <>
      <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Contact' }]} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-10">

      <header className="pb-6 border-b border-background-200 space-y-2">
        <h1 className="text-3xl sm:text-4xl font-bold text-text-900">
          Contact the Author &amp; Editorial Office
        </h1>
        <p className="text-base text-text-800 max-w-3xl leading-relaxed">
          Reach out directly to purchase print books, arrange university library bulk orders, propose seminar lectures, or discuss journal correspondence.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <aside className="lg:col-span-5 min-w-0 space-y-5">
          <div className="bg-primary-50 border border-background-300 rounded-lg p-6 space-y-5 shadow-sm">
            <h2 className="text-xl font-bold text-text-900">
              Editorial Office Details
            </h2>

            <div className="space-y-4 text-base text-text-950">
              <div className="flex items-start gap-3">
                <MapPin className="w-4.5 h-4.5 text-accent-800 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-text-900">Postal &amp; Laboratory Address</p>
                  <p className="text-text-700 leading-relaxed mt-0.5">
                    {SITE_CONFIG.officeAddress}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4.5 h-4.5 text-accent-800 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-text-900">Direct Editorial Email</p>
                  <p className="mt-0.5">
                    <a
                      href={`mailto:${SITE_CONFIG.editorialEmail}`}
                      className="text-primary-800 hover:underline font-medium"
                    >
                      {SITE_CONFIG.editorialEmail}
                    </a>
                  </p>
                  <p className="text-xs text-text-700 mt-0.5">
                    Submissions: {SITE_CONFIG.submissionsEmail}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4.5 h-4.5 text-accent-800 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-text-900">Response Window</p>
                  <p className="text-text-700 mt-0.5">
                    Monday – Friday, 09:00 – 17:00 GMT (typical reply within 2 business days)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Shield className="w-4.5 h-4.5 text-accent-800 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-text-900">ISSN &amp; Publisher Record</p>
                  <p className="text-xs font-mono text-text-700 mt-0.5 tabular-nums">
                    {SITE_CONFIG.issnPrint} · {SITE_CONFIG.issnOnline}
                  </p>
                  <p className="text-xs text-text-700 mt-0.5">{SITE_CONFIG.publisher}</p>
                </div>
              </div>
            </div>
          </div>
        </aside>

        <div className="lg:col-span-7 min-w-0">
          <Suspense
            fallback={
              <div className="h-96 rounded-lg bg-primary-50 border border-background-200 animate-pulse" />
            }
          >
            <ContactFormClient />
          </Suspense>
        </div>
      </div>
      </div>
    </>
  );
}
