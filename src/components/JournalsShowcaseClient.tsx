'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { ExternalLink } from 'lucide-react';
import { OJS_EXTERNAL_URL, OJS_JOURNALS, JournalShowcaseItem } from '@/src/data/mockData';
import RevealOnScroll from '@/src/components/RevealOnScroll';

interface LiveFeedItem {
  title: string;
  link: string;
}

export default function JournalsShowcaseClient() {
  const [liveItems, setLiveItems] = useState<LiveFeedItem[]>([]);

  useEffect(() => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3000);

    async function fetchLatestFromOjs() {
      try {
        const feedUrl = OJS_EXTERNAL_URL.replace(
          /\/index$/,
          '/gateway/plugin/WebFeedGatewayPlugin/rss2'
        );
        const res = await fetch(feedUrl, { signal: controller.signal });
        if (!res.ok) return;
        const text = await res.text();
        if (!text.includes('<item')) return;

        const parser = new DOMParser();
        const xml = parser.parseFromString(text, 'text/xml');
        const nodes = Array.from(xml.querySelectorAll('item')).slice(0, 4);
        const parsed: LiveFeedItem[] = nodes
          .map((item) => ({
            title: item.querySelector('title')?.textContent?.trim() || '',
            link: item.querySelector('link')?.textContent?.trim() || OJS_EXTERNAL_URL,
          }))
          .filter((entry) => entry.title.length > 0);

        if (parsed.length > 0) {
          setLiveItems(parsed);
        }
      } catch {
        // Fallback smoothly to curated OJS journal links when CORS or network blocks client feed fetch
      } finally {
        clearTimeout(timeoutId);
      }
    }

    fetchLatestFromOjs();
    return () => {
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, []);

  const cards: JournalShowcaseItem[] =
    liveItems.length > 0
      ? liveItems.map((item, idx) => ({
          ...(OJS_JOURNALS[idx % OJS_JOURNALS.length] || OJS_JOURNALS[0]),
          id: `live-ojs-${idx}`,
          title: item.title,
          ojsUrl: item.link,
        }))
      : OJS_JOURNALS;

  return (
    <section
      id="latest-journals"
      aria-labelledby="latest-journals-heading"
      className="bg-background-100 py-16"
    >
      <RevealOnScroll className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-background-300">
          <div className="space-y-1.5">
            <h2
              id="latest-journals-heading"
              className="text-2xl sm:text-3xl font-bold text-text-950"
            >
              Latest Journals
            </h2>
            <p className="text-base text-text-800 max-w-2xl">
              Select any journal or edition below to open and read directly on the connected Open Journal Systems (OJS) platform.
            </p>
          </div>

          <a
            href={OJS_EXTERNAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-base bg-accent-700 hover:bg-accent-800 text-background-50 shadow-sm shrink-0 self-start sm:self-auto"
          >
            <span>Open OJS Platform</span>
            <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cards.map((journal) => (
            <a
              key={journal.id}
              href={journal.ojsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group min-w-0 bg-primary-50 border border-background-300 hover:border-primary-500 rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-200 hover:-translate-y-1 flex flex-col sm:flex-row"
            >
              <div className="relative w-full sm:w-36 h-44 sm:h-auto shrink-0 bg-background-200 border-b sm:border-b-0 sm:border-r border-background-200">
                <Image
                  src={journal.coverImage}
                  alt={journal.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-3 min-w-0">
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-text-700">
                    <span className="font-bold text-accent-800">{journal.edition}</span>
                    <span aria-hidden="true">·</span>
                    <span>{journal.frequency}</span>
                  </div>
                  <h3 className="text-xl font-bold text-text-950 group-hover:text-accent-800 transition-colors leading-snug break-words">
                    {journal.title}
                  </h3>
                  <p className="text-sm text-text-800 leading-relaxed">
                    {journal.description}
                  </p>
                </div>

                <div className="pt-2 inline-flex items-center gap-1.5 text-xs font-bold text-accent-800">
                  <span>Open Journal on OJS</span>
                  <ExternalLink
                    className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </a>
          ))}
        </div>
      </RevealOnScroll>
    </section>
  );
}
