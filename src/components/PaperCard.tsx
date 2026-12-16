'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ChevronDown,
  Download,
  Eye,
  FileText,
  Quote,
  ArrowUpRight,
} from 'lucide-react';
import { Paper } from '@/src/data/mockData';

interface PaperCardProps {
  paper: Paper;
  onCite?: (paper: Paper) => void;
  variant?: 'card' | 'row';
}

export default function PaperCard({ paper, onCite, variant = 'card' }: PaperCardProps) {
  const [abstractExpanded, setAbstractExpanded] = useState(false);

  return (
    <article
      className={
        variant === 'row'
          ? 'py-6 first:pt-2 transition-colors duration-150 min-w-0'
          : 'bg-primary-50 border border-background-300 hover:border-primary-500 rounded-lg p-5 sm:p-6 shadow-xs hover:shadow-md transition-all duration-200 min-w-0'
      }
    >
      {/* Unboxed academic metadata line */}
      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-text-700 mb-2 min-w-0">
        <span className="font-bold text-accent-800">{paper.articleType}</span>
        <span aria-hidden="true">·</span>
        <span className="tabular-nums">
          Vol. {paper.volume}, No. {paper.issue} ({paper.year})
        </span>
        <span aria-hidden="true">·</span>
        <span className="tabular-nums">pp. {paper.pages}</span>
        <span aria-hidden="true">·</span>
        <span className="font-mono text-text-700 break-all sm:break-words">
          DOI: {paper.doi}
        </span>
      </div>

      {/* Article Title */}
      <h3 className="text-xl font-bold text-text-950 leading-snug mb-2">
        <Link
          href={`/papers/${paper.slug}/`}
          className="hover:text-accent-800 hover:underline underline-offset-4 transition-colors"
        >
          {paper.title}
        </Link>
      </h3>

      {/* Authors */}
      <p className="text-base text-text-900 leading-relaxed mb-3.5">
        {paper.authors.map((author, index) => (
          <React.Fragment key={author.name}>
            <span className={author.isCorresponding ? 'font-bold' : ''}>
              {author.name}
              {author.isCorresponding ? '*' : ''}
            </span>
            {index < paper.authors.length - 1 ? ', ' : ''}
          </React.Fragment>
        ))}
      </p>

      {/* Expandable Abstract */}
      {abstractExpanded && (
        <div className="mb-4 p-4 rounded-md bg-background-100 border border-background-300 text-base text-text-950 leading-relaxed">
          <p className="font-bold text-xs text-primary-900 mb-1.5">Abstract</p>
          <p>{paper.abstract}</p>
          <div className="mt-3 pt-2.5 border-t border-background-200 text-xs text-text-800">
            <span className="font-bold text-text-950">Keywords: </span>
            {paper.keywords.join(' · ')}
          </div>
        </div>
      )}

      {/* Action Bar & Counters */}
      <div className="pt-4 border-t border-background-200 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href={paper.pdfUrl}
            download
            className="btn-base bg-accent-700 hover:bg-accent-800 text-background-50"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Download PDF</span>
          </a>

          <button
            type="button"
            onClick={() => setAbstractExpanded((prev) => !prev)}
            aria-expanded={abstractExpanded}
            className="btn-base border border-background-300 bg-background-100 hover:bg-secondary-100 text-text-950"
          >
            <span>{abstractExpanded ? 'Hide Abstract' : 'Abstract'}</span>
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-200 ${
                abstractExpanded ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          {onCite && (
            <button
              type="button"
              onClick={() => onCite(paper)}
              className="btn-base border border-background-300 bg-primary-50 hover:bg-primary-100 text-text-950"
            >
              <Quote className="w-4 h-4 text-accent-800" aria-hidden="true" />
              <span>Cite</span>
            </button>
          )}

          <Link
            href={`/papers/${paper.slug}/`}
            className="inline-flex items-center gap-1 px-2.5 py-2 text-xs font-bold text-accent-800 hover:text-primary-800 transition-colors whitespace-nowrap"
          >
            <span>Full Record</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Metrics */}
        <div className="flex items-center gap-4 text-xs text-text-700 tabular-nums">
          <span className="inline-flex items-center gap-1" title="Abstract Views">
            <Eye className="w-3.5 h-3.5 text-primary-700" aria-hidden="true" />
            <span>{paper.abstractViews.toLocaleString()} Views</span>
          </span>
          <span className="inline-flex items-center gap-1" title="PDF Downloads">
            <FileText className="w-3.5 h-3.5 text-accent-800" aria-hidden="true" />
            <span>{paper.pdfDownloads.toLocaleString()} Downloads</span>
          </span>
        </div>
      </div>
    </article>
  );
}
