import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Calendar, Clock, ExternalLink, FileText, User } from 'lucide-react';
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
  const otherNotices = ANNOUNCEMENTS.filter((item) => item.slug !== notice.slug).slice(0, 5);

  return (
    <article className="bg-background-50">
      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'What Is New', href: '/news/' },
          { label: notice.title },
        ]}
      />

      {/* Open Full-Width Editorial Header Band (No Card Container) */}
      <header className="bg-background-100/70 border-b border-background-200 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-text-700 font-mono">
            <span className="font-bold text-accent-800">{notice.category}</span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-accent-800" aria-hidden="true" />
              <span>{notice.date}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-primary-700" aria-hidden="true" />
              <span>{notice.readTime}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-primary-700" aria-hidden="true" />
              <span>{notice.authorDesk}</span>
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-950 leading-tight max-w-4xl">
            {notice.title}
          </h1>

          <p className="text-base sm:text-xl text-text-800 leading-relaxed max-w-3xl">
            {notice.summary}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            {isExternal ? (
              <a
                href={notice.actionHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-base bg-accent-700 hover:bg-accent-800 text-background-50 shadow-sm"
              >
                <span>{notice.actionLabel}</span>
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            ) : (
              <Link
                href={notice.actionHref}
                className="btn-base bg-accent-700 hover:bg-accent-800 text-background-50 shadow-sm"
              >
                <span>{notice.actionLabel}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>
            )}
            <Link
              href="/news/"
              className="btn-base border border-background-300 bg-background-50 hover:bg-secondary-100 text-text-950 shadow-xs"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>All Notices</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Open Full-Page Editorial Body + Sidebar Specifications (Not Boxed in a Container) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Primary Long-Form Editorial Reading Column */}
          <div className="lg:col-span-8 min-w-0 space-y-10">
            <section aria-labelledby="overview-heading" className="space-y-4">
              <h2 id="overview-heading" className="text-2xl font-bold text-text-950">
                Full Announcement Details
              </h2>
              <div className="space-y-5 text-base text-text-950 leading-relaxed max-w-3xl">
                {notice.details.slice(0, 2).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>

            <section aria-labelledby="specs-inline-heading" className="space-y-4 pt-6 border-t border-background-200">
              <h2 id="specs-inline-heading" className="text-2xl font-bold text-text-950">
                Key Details &amp; Highlights
              </h2>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {notice.highlights.map((item) => (
                  <div key={item.label} className="space-y-1 border-l-2 border-accent-700 pl-4">
                    <dt className="text-xs font-mono font-bold text-text-700">
                      {item.label}
                    </dt>
                    <dd className="text-base font-bold text-text-950">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            {notice.details.length > 2 && (
              <section aria-labelledby="distribution-heading" className="space-y-4 pt-6 border-t border-background-200">
                <h2 id="distribution-heading" className="text-2xl font-bold text-text-950">
                  Access, Ordering &amp; Further Information
                </h2>
                <div className="space-y-5 text-base text-text-950 leading-relaxed max-w-3xl">
                  {notice.details.slice(2).map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>
            )}

            <div className="pt-8 border-t border-background-200 flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/news/"
                className="inline-flex items-center gap-2 text-base font-bold text-accent-800 hover:text-primary-800 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Back to What Is New</span>
              </Link>

              {isExternal ? (
                <a
                  href={notice.actionHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-base bg-accent-700 hover:bg-accent-800 text-background-50 shadow-sm"
                >
                  <span>{notice.actionLabel}</span>
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              ) : (
                <Link
                  href={notice.actionHref}
                  className="btn-base bg-accent-700 hover:bg-accent-800 text-background-50 shadow-sm"
                >
                  <span>{notice.actionLabel}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>

          {/* Open Sidebar Reference Index & Recent Notices */}
          <aside aria-label="Announcement metadata and recent notices" className="lg:col-span-4 min-w-0 space-y-8 lg:pl-6 lg:border-l lg:border-background-200">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-text-950">
                <FileText className="w-4 h-4 text-accent-800 shrink-0" aria-hidden="true" />
                <h2 className="text-xl font-bold">Record Summary</h2>
              </div>
              <dl className="space-y-3 text-sm border-t border-background-200 pt-4">
                <div className="flex justify-between gap-4">
                  <dt className="text-text-700">Published</dt>
                  <dd className="font-bold text-text-950 text-right">{notice.date}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-text-700">Section</dt>
                  <dd className="font-bold text-text-950 text-right">{notice.category}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-text-700">Issued By</dt>
                  <dd className="font-bold text-text-950 text-right">{notice.authorDesk}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-text-700">Publication</dt>
                  <dd className="font-bold text-text-950 text-right">{SITE_CONFIG.journalName}</dd>
                </div>
              </dl>
            </div>

            <div className="space-y-4 pt-6 border-t border-background-200">
              <h2 className="text-xl font-bold text-text-950">
                More from What Is New
              </h2>
              <ul className="divide-y divide-background-200">
                {otherNotices.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={`/news/${item.slug}/`}
                      className="group py-3 block space-y-1"
                    >
                      <span className="block text-xs font-mono text-text-700">
                        {item.date} · {item.category}
                      </span>
                      <span className="block text-sm font-bold text-text-950 group-hover:text-accent-800 transition-colors leading-snug">
                        {item.title}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}
