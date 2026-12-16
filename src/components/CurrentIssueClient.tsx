'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { OJS_EXTERNAL_URL, Paper } from '@/src/data/mockData';
import PaperCard from '@/src/components/PaperCard';
import CitationModal from '@/src/components/CitationModal';
import RevealOnScroll from '@/src/components/RevealOnScroll';

interface CurrentIssueClientProps {
  researchArticles: Paper[];
  reviewArticles: Paper[];
}

export default function CurrentIssueClient({
  researchArticles,
  reviewArticles,
}: CurrentIssueClientProps) {
  const [selectedPaper, setSelectedPaper] = useState<Paper | null>(null);

  return (
    <RevealOnScroll>
      <section id="current-issue" aria-labelledby="current-issue-heading" className="space-y-8 scroll-mt-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-background-200">
          <div>
            <p className="text-xs font-bold text-accent-800 mb-1">
              Current Issue · December 2026
            </p>
            <h2 id="current-issue-heading" className="text-2xl font-bold text-text-950">
              Volume 6, Issue 4 (2026)
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={OJS_EXTERNAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-primary-800 hover:text-accent-800 transition-colors whitespace-nowrap"
            >
              <span>Open Live Journal (OJS)</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <Link
              href="/journals/"
              className="inline-flex items-center gap-1 text-xs font-bold text-accent-800 hover:text-primary-800 transition-colors whitespace-nowrap"
            >
              <span>Paper Archives</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Research Articles Group (unboxed hairline-divided rows) */}
        <div className="space-y-2">
          <div className="flex items-center justify-between pb-2 border-b border-background-200">
            <h3 className="text-xl font-bold text-text-950">Research Articles</h3>
            <span className="text-xs font-mono text-text-700 tabular-nums">
              {researchArticles.length} Articles
            </span>
          </div>
          <div className="divide-y divide-background-200">
            {researchArticles.map((paper) => (
              <PaperCard key={paper.slug} paper={paper} onCite={setSelectedPaper} variant="row" />
            ))}
          </div>
        </div>

        {/* Review Articles Group (unboxed hairline-divided rows) */}
        <div className="space-y-2 pt-2">
          <div className="flex items-center justify-between pb-2 border-b border-background-200">
            <h3 className="text-xl font-bold text-text-950">Review Articles</h3>
            <span className="text-xs font-mono text-text-700 tabular-nums">
              {reviewArticles.length} Reviews
            </span>
          </div>
          <div className="divide-y divide-background-200">
            {reviewArticles.map((paper) => (
              <PaperCard key={paper.slug} paper={paper} onCite={setSelectedPaper} variant="row" />
            ))}
          </div>
        </div>

        <CitationModal paper={selectedPaper} onClose={() => setSelectedPaper(null)} />
      </section>
    </RevealOnScroll>
  );
}
