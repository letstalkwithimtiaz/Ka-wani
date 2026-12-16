'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Announcement } from '@/src/data/mockData';

interface WhatsNewTickerClientProps {
  notices: Announcement[];
}

export default function WhatsNewTickerClient({ notices }: WhatsNewTickerClientProps) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [enableTransition, setEnableTransition] = useState(true);
  const [offsetPx, setOffsetPx] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncPreference = () => setReducedMotion(media.matches);
    syncPreference();
    media.addEventListener('change', syncPreference);
    return () => media.removeEventListener('change', syncPreference);
  }, []);

  const updateOffset = useCallback((index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const child = track.children[index] as HTMLElement | undefined;
    setOffsetPx(child ? child.offsetTop : 0);
  }, []);

  useEffect(() => {
    updateOffset(activeIndex);
  }, [activeIndex, updateOffset]);

  useEffect(() => {
    const handleResize = () => updateOffset(activeIndex);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [activeIndex, updateOffset]);

  useEffect(() => {
    if (paused || reducedMotion || notices.length <= 1) return;

    const intervalId = setInterval(() => {
      setEnableTransition(true);
      setActiveIndex((prev) => (prev >= notices.length ? 0 : prev + 1));
    }, 2600);

    return () => clearInterval(intervalId);
  }, [paused, reducedMotion, notices.length]);

  const handleTransitionEnd = () => {
    if (activeIndex >= notices.length) {
      setEnableTransition(false);
      setActiveIndex(0);
      setOffsetPx(0);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setEnableTransition(true);
        });
      });
    }
  };

  const renderedNotices = reducedMotion ? notices : [...notices, ...notices];

  return (
    <div
      className="bg-primary-50 border border-background-300 rounded-lg overflow-hidden shadow-md"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
    >
      <div className="px-6 py-4 bg-text-950 text-background-50 flex items-center justify-between gap-4 border-b border-primary-700/40">
        <span className="text-base font-bold">Latest Notices</span>
      </div>

      <div className={`relative h-80 ${reducedMotion ? 'overflow-y-auto' : 'overflow-hidden'}`}>
        <ul
          ref={trackRef}
          aria-label="Latest notices and announcements"
          onTransitionEnd={handleTransitionEnd}
          style={
            reducedMotion
              ? undefined
              : {
                  transform: `translate3d(0, -${offsetPx}px, 0)`,
                  transition: enableTransition
                    ? 'transform 550ms cubic-bezier(0.22, 1, 0.36, 1)'
                    : 'none',
                }
          }
          className="relative divide-y divide-background-200 px-6 will-change-transform"
        >
          {renderedNotices.map((item, idx) => {
            const isDuplicate = !reducedMotion && idx >= notices.length;
            const originalIndex = idx % notices.length;
            const isLatest = originalIndex < 3;

            return (
              <li
                key={`${item.id}-${isDuplicate ? 'dup' : 'orig'}`}
                aria-hidden={isDuplicate ? true : undefined}
              >
                <Link
                  href={`/news/${item.slug}/`}
                  tabIndex={isDuplicate ? -1 : undefined}
                  className="group py-2.5 flex items-center justify-between gap-4 text-left transition-colors"
                >
                  <div className="flex flex-wrap items-center gap-2 min-w-0">
                    {isLatest && (
                      <span className="news-new-badge animate-pulse shrink-0">
                        NEW
                      </span>
                    )}
                    <span
                      className={`text-sm font-bold leading-6 transition-colors ${
                        isLatest
                          ? 'news-glow-text group-hover:opacity-85'
                          : 'text-text-950 group-hover:text-accent-800'
                      }`}
                    >
                      {item.title}
                    </span>
                  </div>
                  <ArrowRight
                    className="w-4 h-4 shrink-0 text-accent-800 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
