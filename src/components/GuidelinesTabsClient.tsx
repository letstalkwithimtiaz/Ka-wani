'use client';

import React, { useState, useEffect } from 'react';
import { BookOpen, CheckCircle2, FileText, Scale, ShieldCheck } from 'lucide-react';
import { OJS_EXTERNAL_URL, SITE_CONFIG } from '@/src/data/mockData';

type TabKey = 'guidelines' | 'peer-review' | 'open-access' | 'ethics';

const TABS: { id: TabKey; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'guidelines', label: 'Author Guidelines', icon: FileText },
  { id: 'peer-review', label: 'Peer Review Process', icon: BookOpen },
  { id: 'open-access', label: 'Open Access & Copyright', icon: Scale },
  { id: 'ethics', label: 'Publication Ethics', icon: ShieldCheck },
];

export default function GuidelinesTabsClient() {
  const [activeTab, setActiveTab] = useState<TabKey>('guidelines');

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace('#', '') as TabKey;
      if (TABS.some((t) => t.id === hash)) {
        setActiveTab(hash);
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const selectTab = (id: TabKey) => {
    setActiveTab(id);
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `#${id}`);
    }
  };

  return (
    <div className="space-y-8">
      <div
        role="tablist"
        aria-label="Editorial guidelines and policies"
        className="flex flex-wrap gap-2 p-1.5 bg-primary-50 border border-background-200 rounded-lg max-w-full"
      >
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              id={`tab-${tab.id}`}
              aria-controls={`panel-${tab.id}`}
              onClick={() => selectTab(tab.id)}
              className={`inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-md text-xs sm:text-sm font-bold transition-colors max-w-full cursor-pointer ${
                active
                  ? 'bg-primary-500 text-text-950 shadow-xs'
                  : 'text-text-800 hover:text-text-950 hover:bg-background-50'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="text-left">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {activeTab === 'guidelines' && (
        <section
          id="guidelines"
          role="tabpanel"
          aria-labelledby="tab-guidelines"
          className="bg-primary-50 border border-background-200 rounded-lg p-6 sm:p-8 space-y-6"
        >
          <div className="space-y-2 pb-4 border-b border-background-200">
            <h2 className="font-serif text-2xl font-bold text-text-900">
              Manuscript Preparation &amp; Author Guidelines
            </h2>
            <p className="text-base text-text-700">
              Authors submitting original research or review manuscripts must adhere to the structural and methodological standards below.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-md bg-background-50 border border-background-200 space-y-2">
              <h3 className="text-base font-bold text-text-900">
                Original Research Articles
              </h3>
              <p className="text-base text-text-950 leading-relaxed">
                4,000–7,500 words (excluding references). Must follow IMRaD organization: Abstract (max 250 words), Introduction, Materials &amp; Methods, Results, Discussion, Data Availability, and References.
              </p>
            </div>
            <div className="p-5 rounded-md bg-background-50 border border-background-200 space-y-2">
              <h3 className="text-base font-bold text-text-900">
                Systematic &amp; Critical Reviews
              </h3>
              <p className="text-base text-text-950 leading-relaxed">
                6,000–10,000 words providing quantitative or mechanistic synthesis of emerging biological subfields. Include search/inclusion criteria when performing meta-analyses.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-xl font-bold text-text-900">
              Formatting &amp; Submission Checklist
            </h3>
            <ul className="space-y-2.5 text-base text-text-950">
              {[
                'Provide full author names, institutional affiliations, and ORCID iDs for all corresponding and co-authors.',
                'Include 4–6 specific biological keywords and a structured summary highlighting Background, Methodology, Key Findings, and Conclusions.',
                'Submit figures at a minimum of 300 DPI (TIFF, PNG, or vector SVG/PDF) with accessible colorblind-safe palettes.',
                'Follow APA 7th Edition or numbered Council of Science Editors (CSE) reference formatting consistently.',
                'Deposit raw RNA-seq, metagenomic, or proteomics datasets in NCBI, EMBL-EBI, or PRIDE prior to peer review.',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 text-accent-800 shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-background-200 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-text-700">
              Submissions may be sent via our OJS editorial portal or emailed directly to{' '}
              <a
                href={`mailto:${SITE_CONFIG.submissionsEmail}`}
                className="font-medium text-primary-900 underline"
              >
                {SITE_CONFIG.submissionsEmail}
              </a>
              .
            </p>
            <a
              href={OJS_EXTERNAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-base bg-accent-700 hover:bg-accent-800 text-background-50"
            >
              Open OJS Submission Portal
            </a>
          </div>
        </section>
      )}

      {activeTab === 'peer-review' && (
        <section
          id="peer-review"
          role="tabpanel"
          aria-labelledby="tab-peer-review"
          className="bg-primary-50 border border-background-300 rounded-lg p-6 sm:p-8 space-y-6"
        >
          <div className="space-y-2 pb-4 border-b border-background-200">
            <h2 className="text-2xl font-bold text-text-900">
              Double-Blind Peer Review Process
            </h2>
            <p className="text-base text-text-700">
              Every manuscript undergoes rigorous, impartial evaluation by at least two independent domain specialists.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                step: '01. Editorial Triage',
                time: '3–5 Days',
                desc: 'Editor-in-Chief and Associate Editors verify scope fit, ethical compliance, and methodological completeness.',
              },
              {
                step: '02. Referee Evaluation',
                time: '14–21 Days',
                desc: 'Double-blind review by two or more external specialists assessing experimental design, statistics, and novelty.',
              },
              {
                step: '03. Revision & Rebuttal',
                time: 'Up to 30 Days',
                desc: 'Authors submit a point-by-point response addressing methodological questions and statistical controls.',
              },
              {
                step: '04. Final Production',
                time: '5–7 Days',
                desc: 'Copyediting, DOI minting, Highwire Press indexing, and immediate open-access online publication.',
              },
            ].map((stage) => (
              <div
                key={stage.step}
                className="p-5 rounded-md bg-background-50 border border-background-200 space-y-2"
              >
                <p className="text-xs font-mono font-semibold text-accent-800">{stage.time}</p>
                <h3 className="font-serif text-base font-bold text-text-900">{stage.step}</h3>
                <p className="text-xs text-text-950 leading-relaxed">{stage.desc}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {activeTab === 'open-access' && (
        <section
          id="open-access"
          role="tabpanel"
          aria-labelledby="tab-open-access"
          className="bg-primary-50 border border-background-200 rounded-lg p-6 sm:p-8 space-y-6"
        >
          <div className="space-y-2 pb-4 border-b border-background-200">
            <h2 className="font-serif text-2xl font-bold text-text-900">
              Open Access &amp; Copyright Policy
            </h2>
            <p className="text-base text-text-700">
              Immediate, barrier-free access to scholarly knowledge under Creative Commons Attribution 4.0 (CC BY 4.0).
            </p>
          </div>

          <div className="space-y-4 text-base text-text-950 leading-relaxed">
            <p>
              <strong>{SITE_CONFIG.journalName}</strong> operates under a <strong>Diamond Open Access</strong> model supported by institutional endowment and Khursheed Wani Academic Press. Readers worldwide may read, download, copy, distribute, print, search, or link to full-text PDFs without subscription barriers or registration walls.
            </p>
            <p>
              <strong>Author Copyright Retention:</strong> Authors retain full copyright of their published work and grant the journal a non-exclusive license to publish and archive the version of record under the Creative Commons Attribution 4.0 International License (CC BY 4.0).
            </p>
            <p>
              <strong>Self-Archiving &amp; Institutional Repositories:</strong> Authors are encouraged to deposit both preprints and the published version of record in institutional repositories (e.g., Edinburgh Research Explorer, Europe PMC, bioRxiv) immediately upon publication with full citation attribution.
            </p>
          </div>
        </section>
      )}

      {activeTab === 'ethics' && (
        <section
          id="ethics"
          role="tabpanel"
          aria-labelledby="tab-ethics"
          className="bg-primary-50 border border-background-300 rounded-lg p-6 sm:p-8 space-y-6"
        >
          <div className="space-y-2 pb-4 border-b border-background-200">
            <h2 className="text-2xl font-bold text-text-900">
              Publication Ethics, Integrity &amp; Privacy Notice
            </h2>
            <p className="text-base text-text-700">
              Aligned with Committee on Publication Ethics (COPE) Core Practices and international bioscience reproducibility guidelines.
            </p>
          </div>

          <div className="space-y-4 text-base text-text-950 leading-relaxed">
            <div>
              <h3 className="font-serif text-base font-bold text-text-900 mb-1">
                Authorship &amp; Contribution Transparency
              </h3>
              <p>
                All listed authors must satisfy CRediT authorship criteria (substantial contribution to conceptualization, experimentation, analysis, or drafting). Undisclosed ghostwriting or honorary authorship is prohibited.
              </p>
            </div>
            <div>
              <h3 className="font-serif text-base font-bold text-text-900 mb-1">
                Image Integrity &amp; Data Reproducibility
              </h3>
              <p>
                Microscopy, Western blot, and gel electrophoresis images must retain raw uncropped source files for editorial inspection. Selective splicing, undisclosed contrast manipulation, or duplicated image regions result in immediate rejection or retraction.
              </p>
            </div>
            <div>
              <h3 className="font-serif text-base font-bold text-text-900 mb-1">
                Biosafety, Animal Welfare &amp; Nagoya Protocol
              </h3>
              <p>
                Studies involving vertebrate animals, genetically modified organisms, or field-collected biodiversity must cite institutional ethics approval numbers and compliance with Nagoya Protocol access and benefit-sharing statutes.
              </p>
            </div>
            <div>
              <h3 className="font-serif text-base font-bold text-text-900 mb-1">
                Privacy &amp; Correspondence Data
              </h3>
              <p>
                Reviewer identities remain confidential under double-blind review. Email addresses collected via editorial correspondence or table-of-contents alerts are used exclusively for scholarly communication and never shared with third parties.
              </p>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
