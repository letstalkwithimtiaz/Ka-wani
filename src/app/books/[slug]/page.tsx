import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, BookOpen, CheckCircle2, Mail } from 'lucide-react';
import { BOOKS_CATALOG, SITE_CONFIG, getBookBySlug } from '@/src/data/mockData';
import Breadcrumb from '@/src/components/Breadcrumb';

interface BookDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BOOKS_CATALOG.map((book) => ({
    slug: book.slug,
  }));
}

export async function generateMetadata({ params }: BookDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const book = getBookBySlug(slug);

  if (!book) {
    return {
      title: 'Book Not Found',
    };
  }

  return {
    title: `${book.title} — Book Details`,
    description: book.synopsis,
    alternates: {
      canonical: `/books/${book.slug}/`,
    },
    openGraph: {
      title: `${book.title} | ${SITE_CONFIG.journalName}`,
      description: book.synopsis,
      images: [
        {
          url: book.coverImage,
          alt: `Cover of ${book.title}`,
        },
      ],
    },
  };
}

export default async function BookDetailPage({ params }: BookDetailPageProps) {
  const { slug } = await params;
  const book = getBookBySlug(slug);

  if (!book) {
    notFound();
  }

  const orderHref = `/contact/?book=${encodeURIComponent(book.title)}`;
  const otherBooks = BOOKS_CATALOG.filter((item) => item.slug !== book.slug);

  const bookJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Book',
    name: book.title,
    isbn: book.isbn,
    numberOfPages: book.pages,
    bookEdition: book.binding,
    datePublished: book.year,
    description: book.synopsis,
    publisher: {
      '@type': 'Organization',
      name: book.imprint,
    },
    image: book.coverImage,
  };

  return (
    <article className="bg-background-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(bookJsonLd) }}
      />

      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'Books', href: '/books/' },
          { label: book.title },
        ]}
      />

      {/* Top Hero Cover Image Section */}
      <header className="relative w-full overflow-hidden bg-text-950 text-background-50 border-b border-primary-700/40">
        {/* Atmospheric Blurred Background Cover */}
        <Image
          src={book.coverImage}
          alt=""
          fill
          priority
          aria-hidden="true"
          className="object-cover opacity-25 scale-105 blur-xs"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-text-950 via-text-950/90 to-text-950/70"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Hero Cover Artwork */}
            <div className="md:col-span-4 lg:col-span-3">
              <div className="relative w-44 sm:w-52 md:w-full mx-auto aspect-[3/4] rounded-md overflow-hidden border border-primary-400/50 bg-background-100 shadow-2xl">
                <Image
                  src={book.coverImage}
                  alt={`Hardcover book cover for ${book.title}`}
                  fill
                  priority
                  className="object-cover"
                />
                <div
                  className="absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-text-950/40 via-text-900/10 to-transparent pointer-events-none"
                  aria-hidden="true"
                />
              </div>
            </div>

            {/* Hero Book Title & Quick Summary */}
            <div className="md:col-span-8 lg:col-span-9 space-y-5 text-left">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-primary-200">
                <span className="font-bold text-accent-300">{book.category}</span>
                <span aria-hidden="true">·</span>
                <span>{book.imprint}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{book.year}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-background-50 leading-tight">
                {book.title}
              </h1>

              <p className="text-base sm:text-xl text-primary-200 leading-relaxed max-w-3xl">
                {book.subtitle}
              </p>

              <p className="text-sm sm:text-base text-background-200 font-bold">
                {book.authorsOrEditors}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  href={orderHref}
                  className="btn-base bg-primary-500 hover:bg-primary-400 text-text-950 shadow-md"
                >
                  <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Contact Author to Order ({book.price})</span>
                </Link>
                <Link
                  href="/books/"
                  className="btn-base border border-background-400/50 bg-text-900/60 hover:bg-text-800 text-background-50"
                >
                  <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>All Books</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Open Unboxed Book Overview, Chapters & Specifications */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Primary Reading Column */}
          <div className="lg:col-span-8 min-w-0 space-y-10 text-left">
            <section aria-labelledby="book-synopsis-heading" className="space-y-4">
              <h2 id="book-synopsis-heading" className="text-2xl font-bold text-text-950">
                About This Book
              </h2>
              <p className="text-base text-text-900 leading-relaxed max-w-3xl">
                {book.synopsis}
              </p>
            </section>

            <section
              aria-labelledby="book-chapters-heading"
              className="space-y-4 pt-6 border-t border-background-200"
            >
              <div className="flex items-center gap-2 text-text-950">
                <BookOpen className="w-5 h-5 text-accent-800 shrink-0" aria-hidden="true" />
                <h2 id="book-chapters-heading" className="text-2xl font-bold">
                  Selected Chapters &amp; Contents
                </h2>
              </div>

              <ul className="space-y-3 pt-1">
                {book.chapters.map((chapter) => (
                  <li
                    key={chapter}
                    className="flex items-start gap-3 text-base text-text-900 leading-relaxed"
                  >
                    <CheckCircle2
                      className="w-5 h-5 text-accent-800 shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{chapter}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section
              aria-labelledby="book-ordering-heading"
              className="space-y-4 pt-6 border-t border-background-200"
            >
              <h2 id="book-ordering-heading" className="text-2xl font-bold text-text-950">
                Print Copies &amp; Institutional Acquisition
              </h2>
              <p className="text-base text-text-800 leading-relaxed max-w-3xl">
                Individual print orders, signed editions, and university library bulk acquisitions are handled directly by the editorial desk. Share your shipping address or course syllabus quantity to receive a prompt quotation and tracked courier details.
              </p>
              <div className="pt-2">
                <Link
                  href={orderHref}
                  className="btn-base bg-accent-700 hover:bg-accent-800 text-background-50 shadow-sm"
                >
                  <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Request Copy or Library Quote</span>
                </Link>
              </div>
            </section>
          </div>

          {/* Open Sidebar Bibliographic Record & Other Books */}
          <aside
            aria-label="Bibliographic details and other books"
            className="lg:col-span-4 min-w-0 space-y-8 lg:pl-8 lg:border-l lg:border-background-200 text-left"
          >
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-text-950">
                Bibliographic Details
              </h2>
              <dl className="divide-y divide-background-200 border-t border-background-200 text-sm">
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-text-700">Price</dt>
                  <dd className="font-mono font-bold text-text-950 tabular-nums">{book.price}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-text-700">Availability</dt>
                  <dd className="font-bold text-accent-800 text-right">{book.availability}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-text-700">Binding</dt>
                  <dd className="font-bold text-text-950 text-right">{book.binding}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-text-700">ISBN-13</dt>
                  <dd className="font-mono font-bold text-text-950 tabular-nums">{book.isbn}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-text-700">Extent</dt>
                  <dd className="font-bold text-text-950 tabular-nums">{book.pages} pages</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-text-700">Year</dt>
                  <dd className="font-bold text-text-950 tabular-nums">{book.year}</dd>
                </div>
              </dl>
            </div>

            <div className="space-y-4 pt-4 border-t border-background-200">
              <h2 className="text-xl font-bold text-text-950">More Books</h2>
              <ul className="divide-y divide-background-200">
                {otherBooks.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={`/books/${item.slug}/`}
                      className="group py-3 flex items-center gap-3"
                    >
                      <div className="relative w-12 aspect-[3/4] rounded overflow-hidden border border-background-300 bg-background-100 shrink-0">
                        <Image
                          src={item.coverImage}
                          alt={item.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0 space-y-0.5">
                        <p className="text-xs font-mono text-accent-800">{item.category}</p>
                        <p className="text-sm font-bold text-text-950 group-hover:text-accent-800 transition-colors leading-snug line-clamp-2">
                          {item.title}
                        </p>
                      </div>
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
