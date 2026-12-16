'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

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
        <Link href="/" className="group min-w-0 inline-flex flex-col justify-center">
          <span className="font-heading font-bold text-2xl sm:text-3xl text-text-950 tracking-tight leading-tight group-hover:text-accent-800 transition-colors truncate">
            Khursheed Wani
          </span>
          <span className="font-heading font-bold text-base sm:text-xl text-accent-800 tracking-wide leading-tight truncate">
            Journal
          </span>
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
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-base">
              {[
                { label: 'Home', href: '/' },
                { label: 'Journals', href: '/journals/' },
                { label: 'What Is New', href: '/news/' },
                { label: 'What We Offer', href: '/services/' },
                { label: 'Books & Editions', href: '/books/' },
                { label: 'About', href: '/about/' },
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
          </nav>
        </div>
      )}
    </header>
  );
}
