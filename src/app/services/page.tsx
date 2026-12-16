import type { Metadata } from 'next';
import { Suspense } from 'react';
import { CheckCircle2 } from 'lucide-react';
import {
  SERVICES_INTRO_CONTENT,
  SITE_CONFIG,
  WHAT_WE_OFFER,
} from '@/src/data/mockData';
import Breadcrumb from '@/src/components/Breadcrumb';
import ContactFormClient from '@/src/components/ContactFormClient';

export const metadata: Metadata = {
  title: 'Services — Good Editing Leads to a Great Manuscript',
  description:
    'World Biologica pre-submission manuscript preparation services: English language editing, translation with editing, manuscript formatting, Figure & Table Services, and Turnitin similarity review.',
  alternates: {
    canonical: '/services/',
  },
  openGraph: {
    title: `Services | ${SITE_CONFIG.journalName}`,
    description:
      'Editing, proofreading, formatting, Figure Services, Table Services, and Turnitin Similarity Review Report.',
  },
};

export default function ServicesPage() {
  const servicesJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    name: `Services — ${SITE_CONFIG.journalName}`,
    description: SERVICES_INTRO_CONTENT.leadParagraphs[0],
    url: `${SITE_CONFIG.siteUrl.replace(/\/$/, '')}/services/`,
    itemListElement: WHAT_WE_OFFER.map((service, index) => ({
      '@type': 'Offer',
      position: index + 1,
      itemOffered: {
        '@type': 'Service',
        name: service.title,
        description: service.description,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }}
      />

      <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Services' }]} />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 text-left">
        {/* Open Editorial Intro (No Boxes) */}
        <header className="space-y-6 pb-8 border-b border-background-300">
          <h1 className="text-3xl sm:text-4xl font-bold text-text-950 leading-tight">
            {SERVICES_INTRO_CONTENT.headline}
          </h1>

          <p className="text-base sm:text-xl font-bold text-text-900 leading-relaxed">
            {SERVICES_INTRO_CONTENT.reachOutPrompt}{' '}
            <a
              href="#service-inquiry-form"
              className="text-accent-800 hover:text-primary-800 underline underline-offset-4 transition-colors"
            >
              {SERVICES_INTRO_CONTENT.reachOutLinkText}
            </a>
          </p>

          <div className="space-y-4 text-base text-text-900 leading-relaxed">
            {SERVICES_INTRO_CONTENT.leadParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </header>

        {/* Unboxed Service Sections 01 - 05 */}
        <section aria-label="Manuscript Editing and Formatting Services" className="space-y-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-accent-800 leading-snug">
            {SERVICES_INTRO_CONTENT.packageBanner}
          </h2>

          <div className="divide-y divide-background-300">
            {WHAT_WE_OFFER.map((service) => (
              <article
                key={service.slug}
                id={service.slug}
                className="py-8 first:pt-2 space-y-4"
              >
                <div className="space-y-1">
                  <span className="block font-mono text-xl font-bold text-accent-800">
                    {service.number}
                  </span>
                  <h3 className="text-2xl font-bold text-text-950 leading-snug">
                    {service.title}
                  </h3>
                </div>

                {service.paragraphs && (
                  <div className="space-y-4 text-base text-text-900 leading-relaxed">
                    {service.paragraphs.map((text) => (
                      <p key={text}>{text}</p>
                    ))}
                  </div>
                )}

                {service.bullets && (
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 pt-2">
                    {service.bullets.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-base text-text-900 leading-relaxed"
                      >
                        <CheckCircle2
                          className="w-5 h-5 text-accent-800 shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* Closing Prompt & Inline Unboxed Manuscript Assistance Form */}
        <section
          id="service-inquiry-form"
          aria-labelledby="services-form-prompt"
          className="pt-8 border-t border-background-300 space-y-8"
        >
          <p
            id="services-form-prompt"
            className="text-xl font-bold text-text-950 leading-relaxed"
          >
            {SERVICES_INTRO_CONTENT.closingPrompt}
          </p>

          <Suspense
            fallback={
              <div className="h-72 border-t border-background-200 animate-pulse" />
            }
          >
            <ContactFormClient
              unboxed
              heading="Manuscript & Publication Assistance Form"
              subheading="Share your manuscript field, target journal or book, and editing requirements."
              defaultTopic="Manuscript Editing & Services"
            />
          </Suspense>
        </section>
      </div>
    </>
  );
}
