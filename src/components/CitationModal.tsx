'use client';

import React, { useState, useEffect } from 'react';
import { Check, Copy, Quote, X } from 'lucide-react';
import { Paper } from '@/src/data/mockData';
import { formatApaCitation, formatBibtexCitation } from '@/src/lib/citations';

interface CitationModalProps {
  paper: Paper | null;
  onClose: () => void;
}

export default function CitationModal({ paper, onClose }: CitationModalProps) {
  const [format, setFormat] = useState<'apa' | 'bibtex'>('apa');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!paper) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [paper, onClose]);

  if (!paper) return null;

  const citationText =
    format === 'apa' ? formatApaCitation(paper) : formatBibtexCitation(paper);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(citationText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-primary-950/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="citation-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl max-h-[90vh] overflow-y-auto bg-primary-50 border border-background-200 rounded-lg shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 px-6 py-4 bg-background-50 border-b border-background-200 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-text-900 min-w-0">
            <Quote className="w-4 h-4 text-accent-800 shrink-0" aria-hidden="true" />
            <h3 id="citation-modal-title" className="font-serif text-base font-bold truncate">
              Cite This Paper
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close citation dialog"
            className="p-1.5 rounded-md text-text-700 hover:text-text-900 hover:bg-background-100 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-4">
          <p className="text-base font-bold text-text-950 leading-snug">{paper.title}</p>

          <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-background-50 border border-background-200 rounded-md max-w-full">
            <button
              type="button"
              onClick={() => {
                setFormat('apa');
                setCopied(false);
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer ${
                format === 'apa'
                  ? 'bg-primary-800 text-primary-50'
                  : 'text-text-800 hover:text-text-950'
              }`}
            >
              APA 7th Edition
            </button>
            <button
              type="button"
              onClick={() => {
                setFormat('bibtex');
                setCopied(false);
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer ${
                format === 'bibtex'
                  ? 'bg-primary-800 text-primary-50'
                  : 'text-text-800 hover:text-text-950'
              }`}
            >
              BibTeX
            </button>
          </div>

          <pre className="p-4 rounded-md bg-background-50 border border-background-200 text-xs font-mono text-text-950 whitespace-pre-wrap break-all sm:break-words overflow-x-auto leading-relaxed">
            {citationText}
          </pre>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <span className="text-xs font-mono text-text-700 break-all">DOI: {paper.doi}</span>
            <button
              type="button"
              onClick={handleCopy}
              className="btn-base bg-accent-700 hover:bg-accent-800 text-background-50"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Copy {format === 'apa' ? 'APA' : 'BibTeX'}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
