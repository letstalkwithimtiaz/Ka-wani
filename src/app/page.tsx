import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, ExternalLink } from 'lucide-react';
import {
  ANNOUNCEMENTS,
  IMPORTANT_LINKS,
  SITE_CONFIG,
  WHAT_WE_OFFER,
} from '@/src/data/mockData';
import HeroCarouselClient from '@/src/components/HeroCarouselClient';
import IndexingMarquee from '@/src/components/IndexingMarquee';
import SectionDivider from '@/src/components/SectionDivider';
import RevealOnScroll from '@/src/components/RevealOnScroll';

export const metadata: Metadata = {
  title: `${SITE_CONFIG.journalName} | Academic Books & Connected OJS Journals`,
  description:
    'KA WANI — Introduction portal to published books, connected Open Journal Systems (OJS) journals, latest announcements, and scholarly services.',
  alternates: {
    canonical: '/',
  },
};

export default function HomePage() {
  const latestNews = ANNOUNCEMENTS.slice(0, 10);
  const introServices = WHAT_WE_OFFER.slice(0, 4);

  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_CONFIG.journalName,
    description: SITE_CONFIG.tagline,
    url: SITE_CONFIG.siteUrl,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />

      {/* 1. Fixed-Height Hero Carousel */}
      <HeroCarouselClient />

      {/* 1b. Horizontal Publisher & Indexing Platforms Marquee (200px height with names + colored icons) */}
      <IndexingMarquee />

      <SectionDivider />

      {/* 2. What Is New (Intro) — 10 Compact Notices with Glowing Gradient + NEW Badges */}
      <section
        id="what-is-new"
        aria-labelledby="what-is-new-heading"
        className="bg-background-50 py-16"
      >
        <RevealOnScroll className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-left">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-background-300">
            <div className="space-y-2">
              <h2
                id="what-is-new-heading"
                className="text-2xl sm:text-3xl font-bold text-text-950"
              >
                What Is New
              </h2>
              <p className="text-base text-text-800 max-w-2xl">
                Quick highlights from our latest print releases and journal notices. Open any item or view the dedicated notices page.
              </p>
            </div>
            <Link
              href="/news/"
              className="btn-base bg-accent-700 hover:bg-accent-800 text-background-50 shadow-sm shrink-0 self-start sm:self-auto"
            >
              <span>All News &amp; Notices</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>

          <div className="bg-primary-50 border border-background-300 rounded-lg overflow-hidden shadow-md">
            <div className="px-6 py-4 bg-text-950 text-background-50 flex items-center justify-between gap-4 border-b border-primary-700/40">
              <span className="text-base font-bold">Latest Notices</span>
              <span className="text-xs font-mono text-primary-300 tabular-nums">
                Top {latestNews.length} News
              </span>
            </div>

            <ul
              aria-label="Scrollable list of announcements"
              className="h-[320px] overflow-y-auto divide-y divide-background-200 px-6"
            >
              {latestNews.map((item, idx) => {
                const isLatest = idx < 3;
                return (
                  <li key={item.id}>
                    <Link
                      href={`/news/${item.slug}/`}
                      className="group py-2 flex items-center justify-between gap-4 text-left transition-colors"
                    >
                      <div className="flex flex-wrap items-center gap-2 min-w-0">
                        {isLatest && (
                          <span className="news-new-badge animate-pulse shrink-0">
                            NEW
                          </span>
                        )}
                        <span
                          className={`text-sm font-bold leading-6 transition-colors ${
                            isLatest
                              ? 'news-glow-text group-hover:opacity-85'
                              : 'text-text-950 group-hover:text-accent-800'
                          }`}
                        >
                          {item.title}
                        </span>
                      </div>
                      <ArrowRight
                        className="w-4 h-4 shrink-0 text-accent-800 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </RevealOnScroll>
      </section>

      <SectionDivider />

      {/* 3. What We Offer (Intro) — Concise Stacked Vertical Grid Linking to Dedicated Services Page */}
      <section
        id="what-we-offer"
        aria-labelledby="what-we-offer-heading"
        className="bg-background-100 py-16"
      >
        <RevealOnScroll className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-background-300">
            <div className="space-y-2">
              <h2
                id="what-we-offer-heading"
                className="text-2xl sm:text-3xl font-bold text-text-950"
              >
                What We Offer
              </h2>
              <p className="text-base text-text-800 max-w-2xl">
                An overview of our direct monograph editions, library supply, and connected OJS journal services.
              </p>
            </div>
            <Link
              href="/services/"
              className="btn-base bg-accent-700 hover:bg-accent-800 text-background-50 shadow-sm shrink-0 self-start sm:self-auto"
            >
              <span>Explore All Services</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {introServices.map((offer, idx) => (
              <div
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
                <div className="space-y-1 min-w-0">
                  <h3 className="text-xl font-bold text-text-950 leading-snug">
                    {offer.title}
                  </h3>
                  <p className="text-sm text-text-800 leading-relaxed">
                    {offer.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </section>

      <SectionDivider />

      {/* 4. Important Links — Multi-Page Portal Directory (Intro Cards to Dedicated Pages) */}
      <section
        id="important-links"
        aria-labelledby="important-links-heading"
        className="bg-background-50 py-16"
      >
        <RevealOnScroll className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-2 pb-4 border-b border-background-300">
            <h2
              id="important-links-heading"
              className="text-2xl sm:text-3xl font-bold text-text-950"
            >
              Important Links
            </h2>
            <p className="text-base text-text-800 max-w-2xl">
              Navigate directly to our dedicated pages for books, connected journals, announcements, editorial policies, and inquiries.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {IMPORTANT_LINKS.map((item) =>
              item.external ? (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-primary-50 border border-background-300 hover:border-primary-500 rounded-lg p-6 flex flex-col justify-between gap-4 shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xl font-bold text-text-950 group-hover:text-accent-800 transition-colors">
                        {item.label}
                      </span>
                      <ExternalLink
                        className="w-4 h-4 shrink-0 text-accent-800"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="text-sm text-text-800 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </a>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  className="group bg-primary-50 border border-background-300 hover:border-primary-500 rounded-lg p-6 flex flex-col justify-between gap-4 shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xl font-bold text-text-950 group-hover:text-accent-800 transition-colors">
                        {item.label}
                      </span>
                      <ArrowRight
                        className="w-4 h-4 shrink-0 text-accent-800 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="text-sm text-text-800 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </Link>
              )
            )}
          </div>
        </RevealOnScroll>
      </section>
    </>
  );
}
