'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { BookOpen, ExternalLink, Menu, X } from 'lucide-react';
import { OJS_EXTERNAL_URL, SITE_CONFIG } from '@/src/data/mockData';

export default function SiteHeader() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setDrawerOpen(false);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  return (
    <header
      ref={headerRef}
      className="relative z-40 w-full bg-primary-50 border-b border-background-300 shadow-xs"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 sm:h-24 lg:h-[120px] flex items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3 sm:gap-4 group min-w-0">
          <span className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-primary-500 group-hover:bg-primary-600 text-text-950 flex items-center justify-center shrink-0 shadow-sm transition-all duration-200 group-hover:-translate-y-0.5">
            <BookOpen className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
          </span>
          <div className="min-w-0 space-y-0.5">
            <p className="font-heading font-bold text-xl sm:text-2xl text-text-950 tracking-tight leading-none truncate">
              {SITE_CONFIG.journalName}
            </p>
            <p className="text-xs sm:text-sm text-accent-800 font-bold truncate">
              Academic Books &amp; Scholarly Publishing
            </p>
          </div>
        </Link>

        <button
          type="button"
          onClick={() => setDrawerOpen((prev) => !prev)}
          aria-expanded={drawerOpen}
          aria-label={drawerOpen ? 'Close menu' : 'Open menu'}
          className="inline-flex items-center gap-2 px-4 h-11 rounded-md border border-background-300 bg-background-50 hover:bg-secondary-100 text-sm font-bold text-text-950 shadow-xs transition-colors shrink-0 cursor-pointer"
        >
          {drawerOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          <span>{drawerOpen ? 'Close' : 'Menu'}</span>
        </button>
      </div>

      {drawerOpen && (
        <div className="border-t border-background-200 bg-background-50 shadow-lg">
          <nav
            aria-label="Site Directory"
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-3"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-base">
              {[
                { label: 'Home', href: '/' },
                { label: 'What Is New', href: '/news/' },
                { label: 'What We Offer', href: '/services/' },
                { label: 'Books & Editions', href: '/books/' },
                { label: 'Latest Journals', href: '/journals/' },
                { label: 'About KA WANI', href: '/about/' },
                { label: 'Editorial Board', href: '/editorial-board/' },
                { label: 'Author Guidelines', href: '/author-guidelines/' },
                { label: 'Contact', href: '/contact/' },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setDrawerOpen(false)}
                  className="px-3.5 py-2.5 rounded-md font-bold text-text-950 hover:bg-primary-100 transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="pt-2 border-t border-background-200 flex justify-start">
              <a
                href={OJS_EXTERNAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setDrawerOpen(false)}
                className="btn-base bg-accent-700 hover:bg-accent-800 text-background-50 shadow-sm"
              >
                <span>Open Connected OJS Journal Platform</span>
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
