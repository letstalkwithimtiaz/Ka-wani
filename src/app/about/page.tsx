import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Dna, Leaf, Microscope, Waves } from 'lucide-react';
import { PROFESSOR_PROFILE, SITE_CONFIG } from '@/src/data/mockData';
import Breadcrumb from '@/src/components/Breadcrumb';

export const metadata: Metadata = {
  title: 'About Khursheed Wani Journal & Research Mission',
  description: `Learn about the scientific mission, disciplinary scope, and publication history of ${SITE_CONFIG.journalName}, led by ${PROFESSOR_PROFILE.name}.`,
  alternates: {
    canonical: '/about/',
  },
  openGraph: {
    title: `About | ${SITE_CONFIG.journalName}`,
    description:
      'Academic mission, biological sciences scope, and quarterly publication history since 2021.',
  },
};

const SCOPE_AREAS = [
  {
    icon: Leaf,
    title: 'Plant Physiology & Crop Epigenetics',
    desc: 'Vascular signaling, stomatal aquaporin regulation, chromatin stress memory, and polyploid metabolic engineering.',
  },
  {
    icon: Microscope,
    title: 'Cellular & Mitochondrial Bioenergetics',
    desc: 'Respirasome supercomplex assembly, cardiolipin remodeling, autophagy, and organelle retrograde signaling.',
  },
  {
    icon: Waves,
    title: 'Marine Microbiology & Symbiosis',
    desc: 'Hydrothermal vent bacteriophage metagenomics, coral holobiont thermal resilience, and oceanic biogeochemical fluxes.',
  },
  {
    icon: Dna,
    title: 'Single-Cell Genomics & Bioinformatics',
    desc: 'Spatial transcriptomics, CRISPR prime editing specificity, and integrative multi-omics computational modeling.',
  },
];

const HISTORY_TIMELINE = [
  {
    year: '2021',
    title: 'Founding of Volume 1 at Edinburgh',
    detail:
      'Launched by Prof. Alistair R. Vance as an independent open-access archive for integrative plant and cellular biology.',
  },
  {
    year: '2023',
    title: 'International Editorial Board Expansion',
    detail:
      'Expanded to include Associate Editors across ETH Zürich, University of Tokyo, Max Planck Institute, and UC Davis.',
  },
  {
    year: '2025',
    title: 'Diamond Open Access & FAIR Data Mandate',
    detail:
      'Eliminated article processing charges for peer-reviewed articles and adopted mandatory NCBI/PRIDE dataset deposition.',
  },
  {
    year: '2026',
    title: 'Volume 6 & Full Scholarly Metadata Standard',
    detail:
      'Deployed Highwire Press citation indexing, Schema.org ScholarlyArticle JSON-LD, and quarterly archival releases.',
  },
];

export default function AboutPage() {
  return (
    <>
      <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'About Khursheed Wani Journal' }]} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-12">

      <header className="pb-6 border-b border-background-200 space-y-2">
        <h1 className="text-3xl sm:text-4xl font-bold text-text-900">
          About {SITE_CONFIG.journalName} &amp; {PROFESSOR_PROFILE.shortName}
        </h1>
        <p className="text-base text-text-800 max-w-3xl leading-relaxed">
          Academic biography, biological sciences monographs, and open-access scholarly publishing led by {PROFESSOR_PROFILE.name}.
        </p>
      </header>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        <div className="lg:col-span-6 space-y-4 flex flex-col justify-center">
          <h2 className="text-2xl font-bold text-text-900">
            Academic Mission
          </h2>
          <p className="text-base text-text-950 leading-relaxed">
            <strong>{SITE_CONFIG.journalName}</strong> serves both as the personal research publication portal of{' '}
            <strong>{PROFESSOR_PROFILE.name}</strong> and as an internationally peer-reviewed quarterly journal dedicated to transparent biological inquiry.
          </p>
          <p className="text-base text-text-950 leading-relaxed">
            In an era where high-impact biological research is frequently delayed behind commercial paywalls or fragmented across narrow sub-disciplines, our editorial mandate prioritizes cross-scale mechanistic biology—connecting molecular pathways directly to whole-organism physiology and ecosystem dynamics.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              href="/journals/"
              className="btn-base bg-accent-700 hover:bg-accent-800 text-background-50"
            >
              <span>Browse Published Papers</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/editorial-board/"
              className="btn-base border border-background-300 bg-primary-50 hover:bg-secondary-100 text-text-950"
            >
              <span>Meet the Editorial Board</span>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6 relative min-h-[280px] rounded-lg overflow-hidden border border-background-200 bg-primary-50">
          <Image
            src="/images/molecular-lab-research.jpg"
            alt="Researchers examining plant genomics specimens and optical microscopy preparations in the laboratory"
            fill
            className="object-cover"
          />
        </div>
      </section>

      <section aria-labelledby="scope-heading" className="space-y-6">
        <h2 id="scope-heading" className="font-serif text-2xl font-bold text-text-900">
          Disciplinary Scope
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SCOPE_AREAS.map((area) => {
            const Icon = area.icon;
            return (
              <div
                key={area.title}
                className="bg-primary-50 border border-background-200 rounded-lg p-6 flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-md bg-background-50 border border-background-200 flex items-center justify-center shrink-0 text-accent-800">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-xl font-bold text-text-900">
                    {area.title}
                  </h3>
                  <p className="text-base text-text-800 leading-relaxed">{area.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="history-heading" className="space-y-6">
        <h2 id="history-heading" className="text-2xl font-bold text-text-900">
          Publication History (2021–2026)
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {HISTORY_TIMELINE.map((milestone) => (
            <div
              key={milestone.year}
              className="bg-primary-50 border border-background-300 rounded-lg p-5 space-y-2"
            >
              <span className="font-mono text-base font-bold text-accent-800 tabular-nums">
                {milestone.year}
              </span>
              <h3 className="text-base font-bold text-text-900">
                {milestone.title}
              </h3>
              <p className="text-xs text-text-800 leading-relaxed">{milestone.detail}</p>
            </div>
          ))}
        </div>
      </section>
      </div>
    </>
  );
}
