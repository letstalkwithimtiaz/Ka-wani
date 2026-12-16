'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { BookOpen, Mail, MapPin, CheckCircle2, ExternalLink } from 'lucide-react';
import { IMPORTANT_LINKS, OJS_EXTERNAL_URL, SITE_CONFIG } from '@/src/data/mockData';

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
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 text-center">
        {/* 1. Centered Author & Publishing Identity (16px Roboto) */}
        <div className="flex flex-col items-center space-y-4">
          <div className="inline-flex items-center justify-center gap-4">
            <span className="w-10 h-10 rounded-md bg-primary-500 text-text-950 flex items-center justify-center shrink-0 shadow-sm">
              <BookOpen className="w-5 h-5" aria-hidden="true" />
            </span>
            <div className="text-center sm:text-left">
              <p className="font-roboto font-bold text-footer text-background-50 leading-normal">
                {SITE_CONFIG.journalName}
              </p>
              <p className="font-roboto text-footer text-accent-300 leading-normal">
                Prof. Alistair R. Vance · Books &amp; Research Publishing
              </p>
            </div>
          </div>

          <div className="space-y-2 text-footer text-background-200 leading-relaxed max-w-2xl mx-auto text-center">
            <p className="inline-flex items-center justify-center gap-2 flex-wrap">
              <MapPin className="w-4 h-4 text-primary-400 shrink-0" aria-hidden="true" />
              <span>{SITE_CONFIG.officeAddress}</span>
            </p>
            <div>
              <a
                href={`mailto:${SITE_CONFIG.editorialEmail}`}
                className="inline-flex items-center justify-center gap-2 text-footer hover:text-accent-300 transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-accent-400 shrink-0" aria-hidden="true" />
                <span>{SITE_CONFIG.editorialEmail}</span>
              </a>
            </div>
          </div>
        </div>

        {/* 2. Centered Newsletter Subscription with Inline Input & Subscribe Button (16px Roboto) */}
        <div className="pt-8 border-t border-primary-800/60 max-w-xl mx-auto space-y-4 text-center">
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
            <div className="flex flex-row items-center justify-center gap-2 w-full">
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
              <p className="inline-flex items-center justify-center gap-2 text-footer text-secondary-300 pt-1">
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Thank you — your newsletter preference has been noted.</span>
              </p>
            )}
          </form>
        </div>

        {/* 3. Centered Essential Quick Links (16px Roboto) */}
        <nav
          aria-label="Footer Quick Links"
          className="pt-8 border-t border-primary-800/60 space-y-4 text-center"
        >
          <h3 className="font-roboto font-bold text-footer text-primary-300">
            Quick Links
          </h3>
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-footer text-background-200">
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
      </div>

      {/* Bottom Centered Copyright Strip (16px Roboto) */}
      <div className="bg-primary-950 border-t border-primary-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col items-center justify-center gap-2 text-center text-footer text-background-200">
          <p>{SITE_CONFIG.copyrightNotice}</p>
          <a
            href={OJS_EXTERNAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary-300 hover:text-accent-300 transition-colors"
          >
            OJS Platform · Wani Inventum
          </a>
        </div>
      </div>
    </footer>
  );
}
