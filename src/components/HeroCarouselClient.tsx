'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { HERO_SLIDES } from '@/src/data/mockData';

export default function HeroCarouselClient() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = setInterval(() => {
      setIndex((i) => (i === HERO_SLIDES.length - 1 ? 0 : i + 1));
    }, 6500);
    return () => clearInterval(timer);
  }, [paused]);

  const slide = HERO_SLIDES[index];

  return (
    <MotionConfig reducedMotion="user">
      <section
        aria-label="Featured highlights"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="relative hero-viewport-height bg-text-950 text-background-50 overflow-hidden flex items-center"
      >
        {/* Smooth Cross-Fading Botanical & Scholarly Background Photos */}
        <div className="absolute inset-0">
          <AnimatePresence mode="sync">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 0.44, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                priority
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>
          <div
            className="absolute inset-0 bg-gradient-to-b from-text-950/85 via-primary-950/75 to-text-950/92"
            aria-hidden="true"
          />
        </div>

        {/* Fixed-Height Centered Hero Content with Smooth Vertical Text Transition */}
        <div className="relative w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-4xl mx-auto space-y-5 flex flex-col items-center min-w-0"
            >
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-background-50 leading-[1.14]">
                {slide.title}
              </h1>
              <p className="text-base sm:text-xl text-background-100 leading-relaxed max-w-2xl mx-auto line-clamp-3">
                {slide.caption}
              </p>

              <div className="pt-2 flex flex-wrap items-center justify-center gap-3.5">
                {slide.primaryHref.startsWith('http') ? (
                  <a
                    href={slide.primaryHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-base bg-primary-500 hover:bg-primary-400 text-text-950 shadow-md group"
                  >
                    <span>{slide.primaryCta}</span>
                    <ArrowRight
                      className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                ) : (
                  <Link
                    href={slide.primaryHref}
                    className="btn-base bg-primary-500 hover:bg-primary-400 text-text-950 shadow-md group"
                  >
                    <span>{slide.primaryCta}</span>
                    <ArrowRight
                      className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                )}
                <Link
                  href={slide.secondaryHref}
                  className="btn-base border border-accent-400/60 bg-accent-950/65 hover:bg-accent-800 text-background-50 shadow-md"
                >
                  <span>{slide.secondaryCta}</span>
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </MotionConfig>
  );
}
