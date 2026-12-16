import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  Calendar,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Scale,
} from 'lucide-react';
import { PAPERS, SITE_CONFIG, getPaperBySlug } from '@/src/data/mockData';
import Breadcrumb from '@/src/components/Breadcrumb';
import PaperDetailActions, { CitationBox } from '@/src/components/PaperDetailActions';

interface PaperPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PAPERS.map((paper) => ({
    slug: paper.slug,
  }));
}

export async function generateMetadata({ params }: PaperPageProps): Promise<Metadata> {
  const { slug } = await params;
  const paper = getPaperBySlug(slug);

  if (!paper) {
    return {
      title: 'Paper Not Found',
    };
  }

  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/$/, '');
  const canonicalUrl = `${baseUrl}/papers/${paper.slug}/`;
  const absolutePdfUrl = `${baseUrl}${paper.pdfUrl}`;
  const highwireDate = paper.publishedDate.replace(/-/g, '/');

  return {
    title: paper.title,
    description: paper.abstract.slice(0, 158) + '...',
    authors: paper.authors.map((a) => ({ name: a.name })),
    keywords: paper.keywords,
    alternates: {
      canonical: `/papers/${paper.slug}/`,
    },
    openGraph: {
      type: 'article',
      title: paper.title,
      description: paper.abstract.slice(0, 190) + '...',
      url: canonicalUrl,
      publishedTime: paper.publishedDate,
      authors: paper.authors.map((a) => a.name),
      tags: paper.keywords,
    },
    twitter: {
      card: 'summary_large_image',
      title: paper.title,
      description: paper.abstract.slice(0, 160) + '...',
    },
    other: {
      citation_title: paper.title,
      citation_author: paper.authors.map((a) => a.name),
      citation_publication_date: highwireDate,
      citation_journal_title: SITE_CONFIG.journalName,
      citation_volume: String(paper.volume),
      citation_issue: String(paper.issue),
      citation_firstpage: String(paper.firstPage),
      citation_lastpage: String(paper.lastPage),
      citation_pdf_url: absolutePdfUrl,
      citation_doi: paper.doi,
      citation_issn: '3008-XXXX',
      citation_language: 'en',
    },
  };
}

export default async function PaperDetailPage({ params }: PaperPageProps) {
  const { slug } = await params;
  const paper = getPaperBySlug(slug);

  if (!paper) {
    notFound();
  }

  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/$/, '');

  const scholarlyArticleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ScholarlyArticle',
    headline: paper.title,
    name: paper.title,
    datePublished: paper.publishedDate,
    inLanguage: 'en',
    isAccessibleForFree: true,
    license: 'https://creativecommons.org/licenses/by/4.0/',
    pageStart: String(paper.firstPage),
    pageEnd: String(paper.lastPage),
    pagination: paper.pages,
    identifier: {
      '@type': 'PropertyValue',
      propertyID: 'DOI',
      value: paper.doi,
    },
    author: paper.authors.map((a) => ({
      '@type': 'Person',
      name: a.name,
      affiliation: {
        '@type': 'Organization',
        name: a.affiliation,
      },
      ...(a.orcid ? { sameAs: `https://orcid.org/${a.orcid}` } : {}),
    })),
    isPartOf: {
      '@type': 'PublicationIssue',
      issueNumber: String(paper.issue),
      isPartOf: {
        '@type': 'PublicationVolume',
        volumeNumber: String(paper.volume),
        isPartOf: {
          '@type': 'Periodical',
          name: SITE_CONFIG.journalName,
          issn: '3008-XXXX',
        },
      },
    },
    abstract: paper.abstract,
    keywords: paper.keywords.join(', '),
    encoding: {
      '@type': 'MediaObject',
      contentUrl: `${baseUrl}${paper.pdfUrl}`,
      encodingFormat: 'application/pdf',
    },
  };

  const uniqueAffiliations: string[] = [];
  const authorAffiliationIndex = paper.authors.map((author) => {
    let idx = uniqueAffiliations.indexOf(author.affiliation);
    if (idx === -1) {
      uniqueAffiliations.push(author.affiliation);
      idx = uniqueAffiliations.length - 1;
    }
    return idx + 1;
  });

  const relatedPapers = PAPERS.filter((p) => p.slug !== paper.slug).slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(scholarlyArticleJsonLd) }}
      />

      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'Journals', href: '/journals/' },
          { label: `Vol. ${paper.volume}, No. ${paper.issue} (${paper.year})` },
          { label: `pp. ${paper.pages}` },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <article className="lg:col-span-8 min-w-0 bg-primary-50 border border-background-200 rounded-lg p-5 sm:p-8 space-y-8">
            <header className="space-y-4 pb-6 border-b border-background-200">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-text-700">
                <span className="font-semibold text-accent-800">{paper.articleType}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  {SITE_CONFIG.journalName}, Vol. {paper.volume}, No. {paper.issue}
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">Pages {paper.pages}</span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-bold text-text-900 leading-snug">
                {paper.title}
              </h1>

              <div className="space-y-2 pt-1">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-base text-text-950">
                  {paper.authors.map((author, index) => (
                    <span key={author.name} className="inline-flex items-center gap-1">
                      <span className={author.isCorresponding ? 'font-semibold' : 'font-medium'}>
                        {author.name}
                        <sup className="ml-0.5 text-xs text-accent-800">
                          {authorAffiliationIndex[index]}
                          {author.isCorresponding ? '*' : ''}
                        </sup>
                      </span>
                      {author.orcid && (
                        <a
                          href={`https://orcid.org/${author.orcid}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={`ORCID: ${author.orcid}`}
                          className="text-xs font-mono text-accent-800 hover:underline"
                        >
                          [ORCID]
                        </a>
                      )}
                    </span>
                  ))}
                </div>

                <ol className="text-xs text-text-800 space-y-1 pt-1">
                  {uniqueAffiliations.map((aff, i) => (
                    <li key={aff}>
                      <span className="font-semibold text-accent-800 mr-1.5">{i + 1}.</span>
                      {aff}
                    </li>
                  ))}
                </ol>
                <p className="text-xs text-text-700">
                  * Corresponding Author · Editorial correspondence:{' '}
                  <a
                    href={`mailto:${SITE_CONFIG.editorialEmail}`}
                    className="text-primary-800 hover:underline"
                  >
                    {SITE_CONFIG.editorialEmail}
                  </a>
                </p>
              </div>

              <div className="pt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-text-700">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-accent-800" aria-hidden="true" />
                  <span>Published: {paper.displayDate}</span>
                </span>
                <span className="font-mono break-all">DOI: {paper.doi}</span>
                <span className="inline-flex items-center gap-1">
                  <Scale className="w-3.5 h-3.5 text-primary-700" aria-hidden="true" />
                  <span>License: {paper.license}</span>
                </span>
              </div>
            </header>

            <section aria-labelledby="abstract-heading" className="space-y-3">
              <h2 id="abstract-heading" className="font-serif text-xl font-bold text-text-900">
                Abstract
              </h2>
              <p className="text-base text-text-950 leading-relaxed">{paper.abstract}</p>
            </section>

            <section aria-labelledby="highlights-heading" className="space-y-3">
              <h2 id="highlights-heading" className="font-serif text-xl font-bold text-text-900">
                Structured Summary
              </h2>
              <div className="bg-background-50 border border-background-200 rounded-lg divide-y divide-background-200">
                {paper.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="p-4 sm:px-5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 text-base"
                  >
                    <span className="sm:col-span-3 font-semibold text-text-900">
                      {item.label}
                    </span>
                    <p className="sm:col-span-9 text-text-950 leading-relaxed">{item.text}</p>
                  </div>
                ))}
              </div>
            </section>

            <section aria-labelledby="keywords-heading" className="space-y-3">
              <h2 id="keywords-heading" className="font-serif text-lg font-bold text-text-900">
                Keywords
              </h2>
              <div className="flex flex-wrap gap-2">
                {paper.keywords.map((kw) => (
                  <Link
                    key={kw}
                    href={`/journals/?q=${encodeURIComponent(kw)}`}
                    className="px-3 py-1.5 rounded-md bg-background-50 hover:bg-primary-800 hover:text-primary-50 border border-background-200 text-xs font-medium text-text-900 transition-colors"
                  >
                    {kw}
                  </Link>
                ))}
              </div>
            </section>

            <PaperDetailActions paper={paper} />

            <section className="bg-background-50 border border-background-200 rounded-lg p-5 space-y-2 text-xs text-text-800">
              <p>
                <span className="font-semibold text-text-900">Editorial History: </span>
                Received {paper.receivedDate} · Accepted {paper.acceptedDate} · Published{' '}
                {paper.publishedDate}
              </p>
              <p>
                <span className="font-semibold text-text-900">Funding Statement: </span>
                {paper.funding}
              </p>
              <p>
                <span className="font-semibold text-text-900">Copyright &amp; Open Access: </span>
                © {paper.year} The Authors. Distributed under the terms of the Creative Commons Attribution 4.0 International License ({paper.license}).
              </p>
            </section>

            <div className="pt-2">
              <Link
                href="/journals/"
                className="inline-flex items-center gap-2 text-base font-bold text-accent-800 hover:text-primary-900"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Back to Journals &amp; Archives</span>
              </Link>
            </div>
          </article>

          <aside aria-label="Article Actions and Citation Tools" className="lg:col-span-4 min-w-0 space-y-6">
            <div className="bg-primary-50 border border-background-300 rounded-lg p-5 space-y-4">
              <a
                href={paper.pdfUrl}
                download
                className="btn-base bg-accent-700 hover:bg-accent-800 text-background-50 shadow-sm"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download Full-Text PDF</span>
              </a>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="p-3 rounded-md bg-background-50 border border-background-200">
                  <div className="flex items-center gap-1.5 text-xs text-text-700">
                    <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Abstract Views</span>
                  </div>
                  <p className="font-serif text-xl font-bold text-text-900 mt-1 tabular-nums">
                    {paper.abstractViews.toLocaleString()}
                  </p>
                </div>
                <div className="p-3 rounded-md bg-background-50 border border-background-200">
                  <div className="flex items-center gap-1.5 text-xs text-text-700">
                    <FileText className="w-3.5 h-3.5 text-accent-800" aria-hidden="true" />
                    <span>PDF Downloads</span>
                  </div>
                  <p className="font-serif text-xl font-bold text-text-900 mt-1 tabular-nums">
                    {paper.pdfDownloads.toLocaleString()}
                  </p>
                </div>
              </div>
            </div>

            <CitationBox paper={paper} />

            <div className="bg-primary-50 border border-background-200 rounded-lg overflow-hidden">
              <div className="px-5 py-3.5 bg-background-100 border-b border-background-200">
                <h2 className="text-base font-bold text-text-900">
                  More in {SITE_CONFIG.journalName}
                </h2>
              </div>
              <ul className="divide-y divide-background-200">
                {relatedPapers.map((rel) => (
                  <li key={rel.slug} className="p-4 space-y-1">
                    <p className="text-xs text-accent-800 font-bold">
                      Vol. {rel.volume}, No. {rel.issue} ({rel.year})
                    </p>
                    <Link
                      href={`/papers/${rel.slug}/`}
                      className="block text-base font-bold text-text-900 hover:text-primary-800 leading-snug"
                    >
                      {rel.title}
                    </Link>
                    <p className="text-xs text-text-700">
                      {rel.authors.map((a) => a.name).join(', ')}
                    </p>
                  </li>
                ))}
              </ul>
              <div className="px-4 py-3 bg-background-50 border-t border-background-200">
                <Link
                  href="/journals/"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-accent-800 hover:text-primary-900"
                >
                  <span>Explore Complete Index</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
