'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, ExternalLink, Menu, X } from 'lucide-react';
import { OJS_EXTERNAL_URL } from '@/src/data/mockData';

interface NavLinkItem {
  label: string;
  href: string;
  external?: boolean;
}

const PRIMARY_NAV_ITEMS: NavLinkItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Journal', href: OJS_EXTERNAL_URL, external: true },
  { label: 'Services', href: '/services/' },
  { label: 'Books', href: '/books/' },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
];

const MORE_NAV_ITEMS: NavLinkItem[] = [
  { label: 'What Is New', href: '/news/' },
  { label: 'Editorial Board', href: '/editorial-board/' },
  { label: 'Author Guidelines', href: '/author-guidelines/' },
];

export default function SiteHeader() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setDrawerOpen(false);
        setMoreOpen(false);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
        setMoreOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const isActive = (item: NavLinkItem) => {
    if (item.external) return false;
    if (item.href === '/') return pathname === '/';
    return pathname?.startsWith(item.href);
  };

  const navHoverClasses =
    'group relative px-3 xl:px-4 py-2 rounded-md text-footer xl:text-xl font-bold whitespace-nowrap text-text-950 hover:text-accent-800 hover:bg-accent-100 hover:-translate-y-0.5 hover:shadow-xs transition-all duration-200';

  const underlineBar = (active: boolean) => (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute left-3 right-3 bottom-1 h-0.5 rounded-full bg-accent-700 origin-left transition-transform duration-200 ${
        active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
      }`}
    />
  );

  return (
    <header
      ref={headerRef}
      className="relative z-40 w-full bg-primary-50 border-b border-background-300 shadow-xs"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 sm:h-24 lg:h-30 flex items-center justify-between gap-4">
        <Link href="/" className="group shrink-0 inline-flex flex-col justify-center">
          <span className="font-heading font-bold text-2xl sm:text-3xl text-text-950 tracking-tight leading-tight group-hover:text-accent-800 transition-colors whitespace-nowrap">
            Khursheed Wani
          </span>
          <span className="font-heading font-bold text-base sm:text-xl text-accent-800 tracking-wide leading-tight whitespace-nowrap">
            Journal
          </span>
        </Link>

        {/* Desktop Navigation: Dedicated Page Links with Clear Hover Effect + More Dropdown */}
        <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-1 xl:gap-2">
          {PRIMARY_NAV_ITEMS.map((item) => {
            const active = isActive(item);
            if (item.external) {
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${navHoverClasses} inline-flex items-center gap-1.5`}
                >
                  <span>{item.label}</span>
                  <ExternalLink
                    className="w-3.5 h-3.5 text-accent-800 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                  {underlineBar(false)}
                </a>
              );
            }
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`${navHoverClasses} ${active ? 'text-accent-800' : ''}`}
              >
                <span>{item.label}</span>
                {underlineBar(active)}
              </Link>
            );
          })}

          {/* More Dropdown for Secondary Dedicated Pages */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setMoreOpen((prev) => !prev)}
              aria-expanded={moreOpen}
              aria-haspopup="true"
              className={`${navHoverClasses} inline-flex items-center gap-1.5 cursor-pointer ${
                moreOpen ? 'bg-accent-100 text-accent-800' : ''
              }`}
            >
              <span>More</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${
                  moreOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
              {underlineBar(moreOpen)}
            </button>

            {moreOpen && (
              <div className="absolute right-0 mt-2 w-56 rounded-lg bg-background-50 border border-background-300 shadow-lg py-2 z-50">
                {MORE_NAV_ITEMS.map((item) => {
                  const active = isActive(item);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMoreOpen(false)}
                      aria-current={active ? 'page' : undefined}
                      className={`block px-4 py-2.5 text-base font-bold transition-all duration-150 hover:bg-accent-100 hover:text-accent-800 hover:pl-5 ${
                        active ? 'text-accent-800' : 'text-text-950'
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </nav>

        {/* Mobile & Tablet Hamburger Trigger */}
        <button
          type="button"
          onClick={() => setDrawerOpen((prev) => !prev)}
          aria-expanded={drawerOpen}
          aria-label={drawerOpen ? 'Close menu' : 'Open menu'}
          className="lg:hidden inline-flex items-center gap-2 px-4 h-11 rounded-md border border-background-300 bg-background-50 hover:bg-accent-100 hover:text-accent-800 text-sm font-bold text-text-950 shadow-xs transition-colors shrink-0 cursor-pointer"
        >
          {drawerOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          <span>{drawerOpen ? 'Close' : 'Menu'}</span>
        </button>
      </div>

      {/* Mobile & Tablet Drawer */}
      {drawerOpen && (
        <div className="lg:hidden border-t border-background-200 bg-background-50 shadow-lg">
          <nav
            aria-label="Mobile Site Directory"
            className="max-w-7xl mx-auto px-4 sm:px-6 py-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-base">
              {[...PRIMARY_NAV_ITEMS, ...MORE_NAV_ITEMS].map((item) => {
                if (item.external) {
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setDrawerOpen(false)}
                      className="px-3.5 py-2.5 rounded-md font-bold text-text-950 hover:bg-accent-100 hover:text-accent-800 transition-colors inline-flex items-center justify-between"
                    >
                      <span>{item.label}</span>
                      <ExternalLink className="w-4 h-4 text-accent-800 shrink-0" aria-hidden="true" />
                    </a>
                  );
                }
                const active = isActive(item);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setDrawerOpen(false)}
                    aria-current={active ? 'page' : undefined}
                    className={`px-3.5 py-2.5 rounded-md font-bold transition-colors hover:bg-accent-100 hover:text-accent-800 ${
                      active ? 'text-accent-800' : 'text-text-950'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
