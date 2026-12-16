import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ExternalLink } from 'lucide-react';
import {
  ANNOUNCEMENTS,
  IMPORTANT_LINKS,
  SITE_CONFIG,
  WHAT_WE_OFFER,
} from '@/src/data/mockData';
import HeroCarouselClient from '@/src/components/HeroCarouselClient';
import IndexingMarquee from '@/src/components/IndexingMarquee';
import ServicesTree from '@/src/components/ServicesTree';
import RevealOnScroll from '@/src/components/RevealOnScroll';

export const metadata: Metadata = {
  title: `${SITE_CONFIG.journalName} | Academic Books & Connected OJS Journals`,
  description:
    'Khursheed Wani Journal — Introduction portal to published books, connected Open Journal Systems (OJS) journals, latest announcements, and scholarly services.',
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

      {/* 1. Full-Viewport Hero Carousel (calculated against header height) */}
      <HeroCarouselClient />

      {/* 1b. Horizontal Publisher & Indexing Platforms Marquee (200px height with names + colored icons) */}
      <IndexingMarquee />

      {/* 2. What Is New (Intro) — 10 Compact Notices with Glowing Gradient + NEW Badges */}
      <section
        id="what-is-new"
        aria-labelledby="what-is-new-heading"
        className="bg-background-50 py-16"
      >
        <RevealOnScroll className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-left">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4">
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

      {/* 3. What We Offer — Alternating Left & Right Tree Branch Structure */}
      <section
        id="what-we-offer"
        aria-labelledby="what-we-offer-heading"
        className="bg-background-100/70 py-16"
      >
        <RevealOnScroll className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4">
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

          <ServicesTree items={introServices} />
        </RevealOnScroll>
      </section>

      {/* 4. Important Links — Simple Single-Line Links with Micro-Interactions (No Cards) */}
      <section
        id="important-links"
        aria-labelledby="important-links-heading"
        className="bg-background-50 py-16"
      >
        <RevealOnScroll className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-2">
            <h2
              id="important-links-heading"
              className="text-2xl sm:text-3xl font-bold text-text-950"
            >
              Important Links
            </h2>
            <p className="text-base text-text-800 max-w-2xl">
              Direct navigation to our dedicated pages and connected OJS platform.
            </p>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-2">
            {IMPORTANT_LINKS.map((item) => (
              <li key={item.label} className="border-b border-background-200">
                {item.external ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group py-3 flex items-center justify-between gap-3 text-base font-bold text-text-950 hover:text-accent-800 transition-colors"
                  >
                    <span className="truncate transition-transform duration-200 group-hover:translate-x-1">
                      {item.label}
                    </span>
                    <ExternalLink
                      className="w-4 h-4 shrink-0 text-accent-800 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                ) : (
                  <Link
                    href={item.href}
                    className="group py-3 flex items-center justify-between gap-3 text-base font-bold text-text-950 hover:text-accent-800 transition-colors"
                  >
                    <span className="truncate transition-transform duration-200 group-hover:translate-x-1">
                      {item.label}
                    </span>
                    <ArrowRight
                      className="w-4 h-4 shrink-0 text-accent-800 transition-transform duration-200 group-hover:translate-x-1.5"
                      aria-hidden="true"
                    />
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </RevealOnScroll>
      </section>
    </>
  );
}
