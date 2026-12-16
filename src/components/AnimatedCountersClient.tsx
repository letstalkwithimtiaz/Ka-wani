'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useIsMobile } from '@/hooks/use-mobile';
import RevealOnScroll from '@/src/components/RevealOnScroll';

interface CounterItem {
  label: string;
  shortLabel: string;
  target: number;
  suffix: string;
}

const COUNTERS: CounterItem[] = [
  {
    label: 'Our Editors & Advisory Panel',
    shortLabel: 'Editors & Panel',
    target: 24,
    suffix: '+',
  },
  {
    label: 'Published Research & Review Papers',
    shortLabel: 'Published Papers',
    target: 148,
    suffix: '+',
  },
  {
    label: 'Academic Books & Edited Volumes',
    shortLabel: 'Books & Volumes',
    target: 36,
    suffix: '+',
  },
  {
    label: 'Contributing Authors & Referees',
    shortLabel: 'Global Authors',
    target: 1239,
    suffix: '+',
  },
];

export default function AnimatedCountersClient() {
  const isMobile = useIsMobile();
  const containerRef = useRef<HTMLDivElement>(null);
  const [counts, setCounts] = useState<number[]>(COUNTERS.map((c) => c.target));
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || hasAnimated) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        setHasAnimated(true);
        const duration = 850;
        const start = performance.now();

        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCounts(COUNTERS.map((c) => Math.max(1, Math.round(c.target * eased))));
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        observer.disconnect();
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <section
      aria-label="Publishing Counters"
      className="bg-background-100 border-b border-background-200"
    >
      <RevealOnScroll>
        <div ref={containerRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {isMobile ? (
            /* Conditional Mobile Layout: 2x2 hairline counter grid */
            <div className="grid grid-cols-2 divide-x divide-y divide-background-300 border-y border-background-300">
              {COUNTERS.map((counter, idx) => (
                <div key={counter.label} className="py-4 px-2.5 text-center min-w-0">
                  <p className="text-xl sm:text-2xl font-bold text-primary-900 tabular-nums leading-tight">
                    {counts[idx].toLocaleString()}
                    <span className="text-accent-700">{counter.suffix}</span>
                  </p>
                  <p className="text-xs font-bold text-text-800 mt-1 break-words">
                    {counter.shortLabel}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            /* Conditional Tablet & Desktop Layout: Open 4-column bar divided by hairline rules */
            <div className="grid grid-cols-4 divide-x divide-background-300">
              {COUNTERS.map((counter, idx) => (
                <div key={counter.label} className="px-3 md:px-4 lg:px-6 py-2 text-center min-w-0">
                  <p className="text-2xl lg:text-3xl font-bold text-primary-900 tabular-nums leading-tight">
                    {counts[idx].toLocaleString()}
                    <span className="text-accent-700">{counter.suffix}</span>
                  </p>
                  <p className="text-xs lg:text-sm font-normal text-text-800 mt-1.5 break-words">
                    {counter.label}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </RevealOnScroll>
    </section>
  );
}
