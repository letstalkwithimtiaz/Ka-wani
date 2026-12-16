'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Mail, MapPin, CheckCircle2, ExternalLink } from 'lucide-react';
import { IMPORTANT_LINKS, SITE_CONFIG } from '@/src/data/mockData';

export default function SiteFooter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-text-950 text-background-100 border-t border-primary-700/50 font-roboto text-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        {/* 1. Left-Aligned Business Name & Office Details */}
        <div className="flex flex-col items-start text-left space-y-4">
          <div className="space-y-1">
            <p className="font-roboto font-bold text-3xl sm:text-4xl text-background-50 leading-tight tracking-tight">
              Khursheed Wani
            </p>
            <p className="font-roboto font-bold text-xl sm:text-2xl text-accent-300 leading-tight tracking-wide">
              Journal
            </p>
          </div>

          <div className="space-y-2 text-footer text-background-200 leading-relaxed max-w-2xl">
            <p className="inline-flex items-start gap-2">
              <MapPin className="w-4 h-4 text-primary-400 shrink-0 mt-1" aria-hidden="true" />
              <span>{SITE_CONFIG.officeAddress}</span>
            </p>
            <div>
              <a
                href={`mailto:${SITE_CONFIG.editorialEmail}`}
                className="inline-flex items-center gap-2 text-footer hover:text-accent-300 transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-accent-400 shrink-0" aria-hidden="true" />
                <span>{SITE_CONFIG.editorialEmail}</span>
              </a>
            </div>
          </div>
        </div>

        {/* 2. Quick Links (Left on Bigger Screens) & Newsletter (Right on Bigger Screens) */}
        <div className="pt-8 border-t border-primary-800/60 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <nav
            aria-label="Footer Quick Links"
            className="md:col-span-5 space-y-4 text-center md:text-left"
          >
            <h3 className="font-roboto font-bold text-footer text-primary-300">
              Quick Links
            </h3>
            <ul className="flex flex-col items-center md:items-start gap-2.5 text-footer text-background-200">
              {IMPORTANT_LINKS.map((item) => (
                <li key={item.label}>
                  {item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-accent-300 transition-colors inline-flex items-center gap-1.5"
                    >
                      <span>{item.label}</span>
                      <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link href={item.href} className="hover:text-accent-300 transition-colors">
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-7 md:max-w-lg md:ml-auto w-full space-y-4 text-center md:text-left pt-6 md:pt-0 border-t md:border-t-0 border-primary-800/60">
            <div className="space-y-2">
              <h3 className="font-roboto font-bold text-footer text-background-50">
                Subscribe to Newsletter
              </h3>
              <p className="font-roboto text-footer text-background-200 leading-relaxed">
                Receive announcements on new book releases, print editions, and latest OJS journal issues.
              </p>
            </div>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <label htmlFor="footer-newsletter-email" className="sr-only">
                Email address for newsletter
              </label>
              <div className="flex flex-row items-center justify-center md:justify-start gap-2 w-full">
                <input
                  id="footer-newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (subscribed) setSubscribed(false);
                  }}
                  placeholder="Enter your email address..."
                  className="font-roboto text-footer min-w-0 flex-1 h-12 px-4 rounded-md bg-primary-950/70 border border-primary-700 text-background-50 placeholder:text-background-400 focus:bg-primary-950"
                />
                <button
                  type="submit"
                  className="btn-base font-roboto text-footer h-12 px-4 sm:px-6 shrink-0 bg-accent-400 hover:bg-accent-300 text-text-950 shadow-sm"
                >
                  Subscribe
                </button>
              </div>

              {subscribed && (
                <p className="inline-flex items-center justify-center md:justify-start gap-2 text-footer text-secondary-300 pt-1">
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Thank you — your newsletter preference has been noted.</span>
                </p>
              )}
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Centered Larger Copyright & Developer Backlink */}
      <div className="bg-primary-950 border-t border-primary-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col items-center justify-center gap-2 text-center">
          <p className="font-roboto text-xl sm:text-2xl font-bold text-background-50 leading-snug">
            {SITE_CONFIG.copyrightNotice}
          </p>
          <p className="font-roboto text-footer text-background-200">
            Developed by{' '}
            <a
              href="https://imtiyazkumar.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-accent-300 hover:text-accent-200 underline underline-offset-4 transition-colors"
            >
              Imtiyaz Kumar
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
