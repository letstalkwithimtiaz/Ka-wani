'use client';

import React, { useState } from 'react';
import { Check, Copy, Download, Eye, FileText, Quote, Maximize2 } from 'lucide-react';
import { Paper } from '@/src/data/mockData';
import { formatApaCitation, formatBibtexCitation } from '@/src/lib/citations';

interface PaperDetailActionsProps {
  paper: Paper;
}

export function CitationBox({ paper }: { paper: Paper }) {
  const [format, setFormat] = useState<'apa' | 'bibtex'>('apa');
  const [copied, setCopied] = useState(false);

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
    <div className="bg-primary-50 border border-background-200 rounded-lg overflow-hidden">
      <div className="px-5 py-3.5 bg-background-50 border-b border-background-200 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Quote className="w-4 h-4 text-accent-800" aria-hidden="true" />
          <h2 className="text-base font-bold text-text-900">Cite This Paper</h2>
        </div>
        <div className="inline-flex items-center gap-1 p-0.5 bg-primary-50 border border-background-200 rounded">
          <button
            type="button"
            onClick={() => {
              setFormat('apa');
              setCopied(false);
            }}
            className={`px-2.5 py-1 text-xs font-medium rounded transition-colors cursor-pointer ${
              format === 'apa' ? 'bg-primary-800 text-primary-50' : 'text-text-800 hover:text-text-950'
            }`}
          >
            APA
          </button>
          <button
            type="button"
            onClick={() => {
              setFormat('bibtex');
              setCopied(false);
            }}
            className={`px-2.5 py-1 text-xs font-medium rounded transition-colors cursor-pointer ${
              format === 'bibtex' ? 'bg-primary-800 text-primary-50' : 'text-text-800 hover:text-text-950'
            }`}
          >
            BibTeX
          </button>
        </div>
      </div>

      <div className="p-4 space-y-3 min-w-0">
        <pre className="p-3.5 rounded-md bg-background-50 border border-background-200 text-xs font-mono text-text-950 whitespace-pre-wrap break-all sm:break-words overflow-x-auto leading-relaxed">
          {citationText}
        </pre>

        <button
          type="button"
          onClick={handleCopy}
          className="btn-base bg-accent-700 hover:bg-accent-800 text-background-50 shadow-sm"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Copied {format.toUpperCase()} Citation</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Copy {format === 'apa' ? 'APA' : 'BibTeX'} Citation</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}

export default function PaperDetailActions({ paper }: PaperDetailActionsProps) {
  const [showViewer, setShowViewer] = useState(true);

  return (
    <section aria-labelledby="pdf-preview-heading" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-background-200">
        <div>
          <h2 id="pdf-preview-heading" className="font-serif text-xl font-bold text-text-900">
            Article PDF Preview
          </h2>
          <p className="text-xs text-text-700 mt-0.5 tabular-nums">
            Open Access Specimen · {paper.abstractViews.toLocaleString()} Abstract Views ·{' '}
            {paper.pdfDownloads.toLocaleString()} PDF Downloads
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setShowViewer((prev) => !prev)}
            className="btn-base border border-background-300 bg-background-100 hover:bg-secondary-100 text-text-950"
          >
            <Eye className="w-4 h-4" aria-hidden="true" />
            <span>{showViewer ? 'Collapse Preview' : 'Show PDF Preview'}</span>
          </button>

          <a
            href={paper.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-base border border-background-300 bg-primary-50 hover:bg-primary-100 text-text-950"
          >
            <Maximize2 className="w-4 h-4" aria-hidden="true" />
            <span>Open in New Tab</span>
          </a>

          <a
            href={paper.pdfUrl}
            download
            className="btn-base bg-accent-700 hover:bg-accent-800 text-background-50"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Download PDF</span>
          </a>
        </div>
      </div>

      {showViewer && (
        <div className="rounded-lg border border-background-200 bg-background-50 overflow-hidden">
          <iframe
            src={`${paper.pdfUrl}#view=FitH`}
            title={`PDF preview for ${paper.title}`}
            className="w-full h-[520px] bg-primary-50"
          />
          <div className="px-4 py-2.5 bg-background-50 border-t border-background-200 flex flex-wrap items-center justify-between gap-2 text-xs text-text-800">
            <span className="inline-flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-accent-800" aria-hidden="true" />
              <span>If your browser blocks embedded PDF rendering, use the direct download button.</span>
            </span>
            <a
              href={paper.pdfUrl}
              download
              className="font-semibold text-primary-900 hover:underline"
            >
              Download PDF ({paper.pages})
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
