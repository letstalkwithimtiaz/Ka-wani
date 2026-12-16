import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Calendar } from 'lucide-react';
import { ANNOUNCEMENTS, SITE_CONFIG } from '@/src/data/mockData';
import Breadcrumb from '@/src/components/Breadcrumb';

export const metadata: Metadata = {
  title: 'What Is New — Announcements & Notices',
  description: `Latest publishing releases, book availability updates, OJS journal announcements, and seminar notices from ${SITE_CONFIG.journalName}.`,
  alternates: {
    canonical: '/news/',
  },
  openGraph: {
    title: `What Is New | ${SITE_CONFIG.journalName}`,
    description: 'Latest academic book notices, print releases, and OJS journal announcements.',
  },
};

export default function NewsIndexPage() {
  const latestNews = ANNOUNCEMENTS.slice(0, 10);

  return (
    <>
      <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'What Is New' }]} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <header className="pb-6 border-b border-background-300 space-y-2">
          <h1 className="text-3xl sm:text-4xl font-bold text-text-950">
            What Is New
          </h1>
          <p className="text-base text-text-800 max-w-3xl leading-relaxed">
            Read complete updates on signed print editions, connected OJS journal releases, institutional pricing, and upcoming academic lectures.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-4">
          {latestNews.map((item, idx) => {
            const isLatest = idx < 3;
            return (
              <article
                key={item.id}
                className="bg-primary-50 border border-background-300 hover:border-primary-500 rounded-lg p-6 shadow-sm hover:shadow-md transition-all duration-200 space-y-3"
              >
                <div className="flex flex-wrap items-center gap-3 text-xs text-text-700">
                  {isLatest && (
                    <span className="news-new-badge animate-pulse">NEW</span>
                  )}
                  <span className="inline-flex items-center gap-1.5 font-mono">
                    <Calendar className="w-3.5 h-3.5 text-accent-800" aria-hidden="true" />
                    <span>{item.date}</span>
                  </span>
                </div>

                <h2 className="text-xl font-bold leading-snug">
                  <Link
                    href={`/news/${item.slug}/`}
                    className={
                      isLatest
                        ? 'news-glow-text hover:opacity-85 transition-opacity'
                        : 'text-text-950 hover:text-accent-800 transition-colors'
                    }
                  >
                    {item.title}
                  </Link>
                </h2>

                <p className="text-sm text-text-800 leading-relaxed max-w-4xl">
                  {item.summary}
                </p>

                <div className="pt-2">
                  <Link
                    href={`/news/${item.slug}/`}
                    className="btn-base border border-background-300 bg-background-100 hover:bg-secondary-100 text-text-950 shadow-xs"
                  >
                    <span>Read Full Notice</span>
                    <ArrowRight className="w-4 h-4 shrink-0 text-accent-800" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </>
  );
}
