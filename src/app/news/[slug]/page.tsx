import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Calendar, ExternalLink, ArrowRight } from 'lucide-react';
import { ANNOUNCEMENTS, SITE_CONFIG, getAnnouncementBySlug } from '@/src/data/mockData';
import Breadcrumb from '@/src/components/Breadcrumb';

interface NewsDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return ANNOUNCEMENTS.map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({ params }: NewsDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const notice = getAnnouncementBySlug(slug);

  if (!notice) {
    return {
      title: 'Notice Not Found',
    };
  }

  return {
    title: notice.title,
    description: notice.summary,
    alternates: {
      canonical: `/news/${notice.slug}/`,
    },
    openGraph: {
      title: `${notice.title} | ${SITE_CONFIG.journalName}`,
      description: notice.summary,
    },
  };
}

export default async function NewsDetailPage({ params }: NewsDetailPageProps) {
  const { slug } = await params;
  const notice = getAnnouncementBySlug(slug);

  if (!notice) {
    notFound();
  }

  const isExternal = notice.actionHref.startsWith('http');
  const otherNotices = ANNOUNCEMENTS.filter((item) => item.slug !== notice.slug).slice(0, 4);

  return (
    <>
      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'What Is New', href: '/news/' },
          { label: notice.title },
        ]}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-10">
        <article className="bg-primary-50 border border-background-300 rounded-lg p-6 sm:p-10 space-y-6 shadow-md">
        <header className="space-y-3 pb-6 border-b border-background-200">
          <div className="inline-flex items-center gap-2 text-xs text-text-700 font-mono">
            <Calendar className="w-3.5 h-3.5 text-accent-800" aria-hidden="true" />
            <span>{notice.date}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-text-950 leading-snug">
            {notice.title}
          </h1>
          <p className="text-base sm:text-xl text-text-800 leading-relaxed">
            {notice.summary}
          </p>
        </header>

        <div className="space-y-4 text-base text-text-950 leading-relaxed">
          {notice.details.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="pt-6 border-t border-background-200 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/news/"
            className="inline-flex items-center gap-2 text-sm font-bold text-accent-800 hover:text-primary-800 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to What Is New</span>
          </Link>

          {isExternal ? (
            <a
              href={notice.actionHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-base bg-accent-700 hover:bg-accent-800 text-background-50"
            >
              <span>{notice.actionLabel}</span>
              <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          ) : (
            <Link
              href={notice.actionHref}
              className="btn-base bg-accent-700 hover:bg-accent-800 text-background-50"
            >
              <span>{notice.actionLabel}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>
          )}
        </div>
      </article>

      <section aria-labelledby="more-notices-heading" className="space-y-4">
        <h2 id="more-notices-heading" className="text-xl font-bold text-text-950">
          More Notices from What Is New
        </h2>
        <ul className="divide-y divide-background-200 border border-background-300 rounded-lg bg-primary-50 px-5">
          {otherNotices.map((item) => (
            <li key={item.id}>
              <Link
                href={`/news/${item.slug}/`}
                className="py-3.5 flex items-center justify-between gap-4 text-base font-bold text-text-950 hover:text-accent-800 transition-colors"
              >
                <span>{item.title}</span>
                <ArrowRight className="w-4 h-4 shrink-0 text-accent-800" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
      </div>
    </>
  );
}
