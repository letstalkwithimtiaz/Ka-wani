'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { BookOpen, FileText, Mail, X } from 'lucide-react';
import { BOOKS_CATALOG, BookItem } from '@/src/data/mockData';
import RevealOnScroll from '@/src/components/RevealOnScroll';

type BookFilter = 'All' | BookItem['category'];

export default function BooksShowcaseClient() {
  const [filter, setFilter] = useState<BookFilter>('All');
  const [selectedBook, setSelectedBook] = useState<BookItem | null>(null);

  useEffect(() => {
    if (!selectedBook) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedBook(null);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [selectedBook]);

  const visibleBooks =
    filter === 'All'
      ? BOOKS_CATALOG
      : BOOKS_CATALOG.filter((book) => book.category === filter);

  const buildOrderHref = (book: BookItem) =>
    `/contact/?book=${encodeURIComponent(book.title)}`;

  return (
    <section
      id="books-catalog"
      aria-labelledby="books-catalog-heading"
      className="bg-background-50 py-16"
    >
      <RevealOnScroll className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Clean Heading + Filter Controls (Zero Eyebrows) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-background-300">
          <div className="space-y-1.5">
            <h2
              id="books-catalog-heading"
              className="text-2xl sm:text-3xl font-bold text-text-950"
            >
              Published Books &amp; Editions
            </h2>
            <p className="text-base text-text-800 max-w-2xl">
              Review book editions, pricing, and chapter details below. Print and institutional orders are arranged directly by contacting the author.
            </p>
          </div>

          <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-md bg-background-100 border border-background-300 max-w-full">
            {(['All', 'Monograph', 'Edited Volume', 'Field Atlas'] as BookFilter[]).map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`px-3 py-1.5 text-xs font-bold rounded transition-all duration-150 whitespace-nowrap cursor-pointer ${
                    filter === cat
                      ? 'bg-primary-500 text-text-950 shadow-xs'
                      : 'text-text-800 hover:text-text-950 hover:bg-background-200/70'
                  }`}
                >
                  {cat === 'All' ? 'All Books' : `${cat}s`}
                </button>
              )
            )}
          </div>
        </div>

        {/* Responsive 2-Column Product Books Grid with 1px Borders, Shadows & Lift Hover */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
          {visibleBooks.map((book) => (
            <article
              key={book.id}
              className="group min-w-0 bg-primary-50 border border-background-300 hover:border-primary-500 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 ease-out hover:-translate-y-1.5 flex flex-col"
            >
              {/* Top Book Cover Showcase with Stacked Folio Layers & Shadow */}
              <div className="bg-background-100/90 border-b border-background-200 px-6 py-7 flex items-center justify-center">
                <div className="relative pr-3 pb-3 w-40 sm:w-44 max-w-full">
                  <div
                    className="absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-r-md rounded-l-xs bg-primary-200 border border-background-300"
                    aria-hidden="true"
                  />
                  <div
                    className="absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-r-md rounded-l-xs bg-secondary-100 border border-background-300"
                    aria-hidden="true"
                  />
                  <button
                    type="button"
                    onClick={() => setSelectedBook(book)}
                    aria-label={`View details and chapters for ${book.title}`}
                    className="relative block w-full aspect-[3/4] rounded-r-md rounded-l-xs overflow-hidden border border-primary-700/40 bg-background-200 shadow-md transition-transform duration-300 ease-out group-hover:scale-[1.03] cursor-pointer text-left"
                  >
                    <Image
                      src={book.coverImage}
                      alt={`Hardcover book cover for ${book.title}`}
                      fill
                      className="object-cover"
                    />
                    <div
                      className="absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-text-950/35 via-text-900/10 to-transparent pointer-events-none"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>

              {/* Below Book Details & Direct Author Purchase Workflow */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-5 text-left min-w-0">
                <div className="space-y-3 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-text-700">
                    <span className="font-bold text-accent-800">{book.category}</span>
                    <span className="font-mono font-bold text-primary-900 tabular-nums">
                      {book.price}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-text-950 leading-snug break-words">
                    <button
                      type="button"
                      onClick={() => setSelectedBook(book)}
                      className="text-left hover:text-accent-800 transition-colors cursor-pointer"
                    >
                      {book.title}
                    </button>
                  </h3>

                  <p className="text-xs font-bold text-primary-700 leading-relaxed">
                    {book.subtitle}
                  </p>

                  <p className="text-base text-text-800 leading-relaxed">
                    {book.synopsis}
                  </p>

                  <dl className="pt-2 border-t border-background-200 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-text-800">
                    <div>
                      <dt className="font-bold text-text-700 inline">Author: </dt>
                      <dd className="inline">{book.authorsOrEditors}</dd>
                    </div>
                    <div>
                      <dt className="font-bold text-text-700 inline">Binding: </dt>
                      <dd className="inline">{book.binding}</dd>
                    </div>
                    <div className="font-mono tabular-nums">
                      <dt className="font-sans font-bold text-text-700 inline">ISBN: </dt>
                      <dd className="inline">{book.isbn}</dd>
                    </div>
                    <div className="tabular-nums">
                      <dt className="font-bold text-text-700 inline">Length: </dt>
                      <dd className="inline">
                        {book.pages} pages · {book.year}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="pt-4 border-t border-background-200 flex flex-wrap items-center gap-3">
                  <Link
                    href={buildOrderHref(book)}
                    className="btn-base bg-accent-700 hover:bg-accent-800 text-background-50 shadow-sm"
                  >
                    <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Contact Author to Purchase</span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => setSelectedBook(book)}
                    className="btn-base border border-background-300 bg-background-100 hover:bg-secondary-100 text-text-950 shadow-xs"
                  >
                    <BookOpen className="w-4 h-4 text-accent-800 shrink-0" aria-hidden="true" />
                    <span>Book Details</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </RevealOnScroll>

      {/* Interactive Book Details & Author Order Modal */}
      {selectedBook && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-text-950/60 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="book-modal-title"
          onClick={() => setSelectedBook(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-background-50 border border-background-300 rounded-lg shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 px-5 sm:px-6 py-4 bg-background-100 border-b border-background-200 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-text-950 min-w-0">
                <FileText className="w-4 h-4 text-accent-800 shrink-0" aria-hidden="true" />
                <span className="text-xs font-mono font-bold text-accent-800 truncate">
                  {selectedBook.imprint} · {selectedBook.year} · {selectedBook.price}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedBook(null)}
                aria-label="Close book details"
                className="p-2 rounded-md text-text-700 hover:text-text-950 hover:bg-background-200 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
              <div className="sm:col-span-4 relative aspect-[3/4] w-40 sm:w-full mx-auto rounded-md overflow-hidden border border-background-300 bg-background-100 shadow-sm">
                <Image
                  src={selectedBook.coverImage}
                  alt={selectedBook.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="sm:col-span-8 space-y-4 text-left min-w-0">
                <div>
                  <h3 id="book-modal-title" className="text-xl font-bold text-text-950 leading-snug">
                    {selectedBook.title}
                  </h3>
                  <p className="text-xs text-accent-800 font-bold mt-1">
                    {selectedBook.subtitle}
                  </p>
                  <p className="text-xs text-text-700 mt-1">
                    {selectedBook.authorsOrEditors} · {selectedBook.binding}
                  </p>
                </div>

                <p className="text-base text-text-900 leading-relaxed">{selectedBook.synopsis}</p>

                <div className="space-y-2">
                  <p className="text-xs font-bold text-text-950">Selected Chapters &amp; Contents</p>
                  <ul className="space-y-1.5 text-xs text-text-800 pl-3.5 border-l border-background-300">
                    {selectedBook.chapters.map((ch) => (
                      <li key={ch}>{ch}</li>
                    ))}
                  </ul>
                </div>

                <div className="p-3.5 rounded-md bg-background-100 border border-background-200 text-xs text-text-800 space-y-1">
                  <p className="font-bold text-text-950">
                    Price: {selectedBook.price} ({selectedBook.availability})
                  </p>
                  <p>
                    To purchase print copies or arrange institutional orders, contact the author directly with your delivery address.
                  </p>
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-mono text-text-700 tabular-nums">
                    ISBN {selectedBook.isbn} · {selectedBook.pages} pp.
                  </span>
                  <Link
                    href={buildOrderHref(selectedBook)}
                    onClick={() => setSelectedBook(null)}
                    className="btn-base bg-accent-700 hover:bg-accent-800 text-background-50"
                  >
                    <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Contact Author to Order</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
