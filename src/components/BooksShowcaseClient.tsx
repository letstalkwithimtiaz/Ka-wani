import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { BOOKS_CATALOG } from '@/src/data/mockData';
import RevealOnScroll from '@/src/components/RevealOnScroll';

export default function BooksShowcaseClient() {
  return (
    <section
      id="books-catalog"
      aria-label="Books catalog"
      className="bg-background-50 py-12"
    >
      <RevealOnScroll className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Compact 2-Column Mobile Grid: Clickable Link Cards with Shady Background, Image + Title Only */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {BOOKS_CATALOG.map((book) => (
            <Link
              key={book.id}
              href={`/books/${book.slug}/`}
              aria-label={`Open book details for ${book.title}`}
              className="group min-w-0 bg-background-200/80 hover:bg-background-200 border border-background-300 hover:border-primary-500 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 ease-out hover:-translate-y-1 flex flex-col focus-visible:outline-2 focus-visible:outline-primary-700"
            >
              {/* Top Book Image */}
              <div className="p-3 sm:p-4 bg-background-300/45 flex items-center justify-center">
                <div className="relative w-full aspect-[3/4] rounded overflow-hidden border border-background-300 bg-background-100 shadow-xs">
                  <Image
                    src={book.coverImage}
                    alt={`Book cover for ${book.title}`}
                    fill
                    className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </div>

              {/* Below Title Only (Stacked Vertical Layout, No Buttons) */}
              <div className="p-3 sm:p-4 flex-1 flex items-start text-left">
                <h2 className="text-sm sm:text-base font-bold text-text-950 group-hover:text-accent-800 leading-snug line-clamp-3 transition-colors">
                  {book.title}
                </h2>
              </div>
            </Link>
          ))}
        </div>
      </RevealOnScroll>
    </section>
  );
}
