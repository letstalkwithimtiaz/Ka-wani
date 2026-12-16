export type ArticleType = 'Research Article' | 'Review Article';

export interface Author {
  name: string;
  citationName: string;
  affiliation: string;
  orcid?: string;
  isCorresponding?: boolean;
}

export interface Paper {
  slug: string;
  title: string;
  articleType: ArticleType;
  volume: number;
  issue: number;
  year: number;
  publishedDate: string; // ISO YYYY-MM-DD
  displayDate: string;
  firstPage: number;
  lastPage: number;
  pages: string;
  doi: string;
  abstract: string;
  highlights: {
    label: string;
    text: string;
  }[];
  keywords: string[];
  authors: Author[];
  pdfUrl: string;
  abstractViews: number;
  pdfDownloads: number;
  receivedDate: string;
  acceptedDate: string;
  license: string;
  funding: string;
}

export interface VolumeIssue {
  id: string;
  volume: number;
  issue: number;
  year: number;
  season: string;
  isCurrent?: boolean;
  specialTheme?: string;
  coverImage: string;
}

export interface EditorialMember {
  id: string;
  name: string;
  title: string;
  role: 'Editor-in-Chief' | 'Senior Associate Editor' | 'Editorial Board Member' | 'International Advisory Member';
  department: string;
  institution: string;
  country: string;
  specialty: string;
  orcid?: string;
  email?: string;
}

export interface Announcement {
  id: string;
  slug: string;
  date: string;
  title: string;
  summary: string;
  details: string[];
  actionLabel: string;
  actionHref: string;
}

export interface JournalShowcaseItem {
  id: string;
  title: string;
  edition: string;
  frequency: string;
  description: string;
  ojsUrl: string;
  coverImage: string;
}

/**
 * Configurable external OJS / submission portal URL.
 * Replace with your live OJS subdomain (e.g., https://ojs.profbioresearch.com) when deployed.
 */
export const OJS_EXTERNAL_URL =
  'https://playful-darkgreen-turkey-58.hostingersite.com/index.php/alifbookstore/index';

export const SITE_CONFIG = {
  journalName: 'KA WANI',
  journalSeries: 'Annals of Integrative Biology & Life Sciences',
  shortTitle: 'KA WANI',
  portalTitle: 'KA WANI · Biological Research & Publishing Portal',
  tagline: 'Peer-Reviewed Open-Access Scholarship in Molecular, Cellular & Ecological Life Sciences',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://profbioresearch.com',
  editorialEmail: 'editor@profbioresearch.com',
  submissionsEmail: 'submissions@profbioresearch.com',
  issnPrint: 'ISSN: 3008-XXXX (Print)',
  issnOnline: 'e-ISSN: 3008-XXXY (Online)',
  issnCompact: 'ISSN: 3008-XXXX',
  publisher: 'KA WANI Academic Press · Biological Research Division',
  officeAddress: 'Institute of Molecular & Integrative Biology, King’s Buildings Campus, Edinburgh EH9 3BF, United Kingdom',
  copyrightNotice: '© 2026 KA WANI (Prof. Alistair R. Vance Research Portal). Content licensed under CC BY 4.0.',
};

export const PROFESSOR_PROFILE = {
  name: 'Prof. Alistair R. Vance, Ph.D., FRSB',
  shortName: 'Prof. Alistair R. Vance',
  role: 'Editor-in-Chief & Principal Investigator',
  chair: 'Chair of Integrative Plant & Cellular Biology',
  department: 'School of Biological Sciences',
  institution: 'University of Edinburgh',
  location: 'Edinburgh, United Kingdom',
  portrait: '/images/professor-eic-portrait.jpg',
  orcid: '0000-0002-8491-334X',
  googleScholarUrl: 'https://scholar.google.com',
  orcidUrl: 'https://orcid.org/0000-0002-8491-334X',
  email: 'editor@profbioresearch.com',
  bio: 'Prof. Alistair R. Vance directs the Laboratory of Integrative Plant Physiology and Epigenetic Resilience at the University of Edinburgh. Over a twenty-four-year research career spanning molecular genetics, vascular plant morphogenesis, and adaptive stress genomics, he has authored more than 140 peer-reviewed publications and mentored 38 doctoral fellows. He founded the Annals of Integrative Biology & Life Sciences to champion transparent, reproducible, barrier-free open-access publishing across the life sciences.',
  researchInterests: [
    'Epigenetic Drought & Thermal Stress Memory in Crops',
    'Xylem–Phloem Vascular Signaling & Morphogenesis',
    'CRISPR-Cas Base Editing in Polyploid Genomes',
    'Rhizosphere Microbiome Symbiosis & Carbon Allocation',
  ],
};

export const JOURNAL_PARTICULARS = [
  { label: 'Journal Title', value: 'Annals of Integrative Biology & Life Sciences (AIBLS)' },
  { label: 'Editor-in-Chief', value: 'Prof. Alistair R. Vance, Ph.D., FRSB' },
  { label: 'Publication Frequency', value: 'Quarterly (4 Issues per Volume · March, June, September, December)' },
  { label: 'ISSN / e-ISSN', value: '3008-XXXX (Print) · 3008-XXXY (Online)' },
  { label: 'Publisher', value: 'Vance Academic Press, Edinburgh, United Kingdom' },
  { label: 'Subject Scope', value: 'Molecular Biology, Plant Physiology, Genomics, Microbiology, Ecology & Bioinformatics' },
  { label: 'Language', value: 'English (British / International Scientific Standard)' },
  { label: 'Publishing Model', value: 'Diamond Open Access (CC BY 4.0 · Zero APC for Invited & Peer-Reviewed Manuscripts)' },
  { label: 'Peer Review Policy', value: 'Double-Blind Peer Review (Minimum 2 Independent Domain Referees)' },
];

export const KEY_METRICS = [
  { label: 'Published Papers', value: '148', note: 'Across Volumes 1–6 (2021–2026)' },
  { label: 'Volumes & Issues', value: '6 / 24', note: 'Quarterly uninterrupted publication' },
  { label: 'Peer-Reviewed', value: '100%', note: 'Double-blind referee evaluation' },
  { label: 'Open Access', value: 'CC BY 4.0', note: 'Immediate free PDF & XML access' },
];

export const SIDEBAR_METRICS = [
  { label: 'Median First Decision', value: '24 Days' },
  { label: 'Acceptance Rate (2025)', value: '28.4%' },
  { label: 'Cited Half-Life', value: '4.2 Years' },
  { label: 'Total PDF Downloads', value: '64,820' },
  { label: 'OAI-PMH / XML Compliance', value: 'JATS 1.3' },
];

export const INDEXING_PARTNERS = [
  { name: 'Google Scholar', code: 'Highwire Press Meta' },
  { name: 'Crossref DOI', code: '10.58420/aibls' },
  { name: 'WorldCat OCLC', code: 'Cataloged Archive' },
  { name: 'ResearchGate', code: 'Full-Text Indexed' },
  { name: 'Index Copernicus', code: 'ICV Evaluated' },
  { name: 'DOAJ Ready', code: 'CC BY 4.0 Compliant' },
];

export const AUTHOR_DOWNLOADS = [
  {
    title: 'Author Guidelines & Submission Checklist',
    format: 'Guide · Web & Print Ready',
    href: '/author-guidelines/',
  },
  {
    title: 'Manuscript Template (IMRaD Structure)',
    format: 'PDF Specimen · 2026 Edition',
    href: '/papers/stomal-aquaporin-phosphorylation-drought-memory.pdf',
  },
  {
    title: 'COPE Ethics & Data Availability Statement',
    format: 'Policy · Peer Review Standards',
    href: '/author-guidelines/#ethics',
  },
];

export const TOP_KEYWORDS = [
  'Epigenetics',
  'CRISPR-Cas9',
  'Plant Physiology',
  'Metagenomics',
  'Mitochondrial Bioenergetics',
  'Synaptic Plasticity',
  'Coral Symbiosis',
  'Single-Cell RNA-seq',
  'Aquaporins',
  'Mycorrhizal Networks',
  'Antimicrobial Peptides',
  'Transcriptomics',
];

export const VOLUMES: VolumeIssue[] = [
  {
    id: 'vol-6-no-4',
    volume: 6,
    issue: 4,
    year: 2026,
    season: 'December 2026',
    isCurrent: true,
    specialTheme: 'Cellular Resilience, Epigenetic Memory & Integrative Genomics',
    coverImage: '/images/journal-cover-vol6.jpg',
  },
  {
    id: 'vol-6-no-3',
    volume: 6,
    issue: 3,
    year: 2026,
    season: 'September 2026',
    specialTheme: 'Microbial Symbiosis & Coastal Ecosystem Adaptation',
    coverImage: '/images/journal-cover-vol6.jpg',
  },
  {
    id: 'vol-5-no-4',
    volume: 5,
    issue: 4,
    year: 2025,
    season: 'December 2025',
    specialTheme: 'Single-Cell Resolution in Developmental & Neural Biology',
    coverImage: '/images/journal-cover-vol6.jpg',
  },
  {
    id: 'vol-5-no-2',
    volume: 5,
    issue: 2,
    year: 2025,
    season: 'June 2025',
    specialTheme: 'Bioenergetic Pathways & Stress Physiology',
    coverImage: '/images/journal-cover-vol6.jpg',
  },
  {
    id: 'vol-4-no-4',
    volume: 4,
    issue: 4,
    year: 2024,
    season: 'December 2024',
    specialTheme: 'Precision Genome Editing & Soil Ecology',
    coverImage: '/images/journal-cover-vol6.jpg',
  },
];

export const PAPERS: Paper[] = [
  {
    slug: 'stomal-aquaporin-phosphorylation-drought-memory',
    title: 'Chromatin-Linked Aquaporin Phosphorylation Drives Transgenerational Drought Memory in Temperate Cereals',
    articleType: 'Research Article',
    volume: 6,
    issue: 4,
    year: 2026,
    publishedDate: '2026-12-04',
    displayDate: '4 December 2026',
    firstPage: 215,
    lastPage: 234,
    pages: '215–234',
    doi: '10.58420/aibls.2026.0604.01',
    abstract:
      'Recurrent soil water deficits prime stomatal guard cells for accelerated closure in temperate grass species, yet the molecular bridge connecting transient abscisic acid signaling to heritable transcriptional readiness remains poorly resolved. Using quantitative phosphoproteomics alongside CUT&Tag chromatin profiling in Hordeum vulgare, we demonstrate that C-terminal Ser283 phosphorylation of plasma-membrane intrinsic protein HvPIP2;1 co-occurs with persistent H3K4me3 enrichment at the SnRK2.6 kinase promoter across two unprimed progeny generations. Mutants lacking the kinase docking motif exhibited a 42% slower stomatal conductance recovery under episodic vapor-pressure deficit cycles and failed to maintain hydraulic capacitance. These findings establish a post-translational and epigenetic feedback axis governing water-use efficiency under variable climates.',
    highlights: [
      {
        label: 'Background',
        text: 'Episodic drought priming alters guard-cell responsiveness, though stable inheritance mechanisms across seed generations remain contested.',
      },
      {
        label: 'Methodology',
        text: 'Combined LC-MS/MS phosphoproteomics, CUT&Tag H3K4me3 mapping, and whole-plant gravimetric transpiration assays across F0–F2 cohorts.',
      },
      {
        label: 'Key Findings',
        text: 'HvPIP2;1 Ser283 phosphorylation and H3K4me3 retention at SnRK2.6 loci reduce non-stomatal water loss by 31.4% during secondary stress.',
      },
      {
        label: 'Conclusions',
        text: 'Epigenetic priming of kinase-aquaporin circuits offers a non-transgenic breeding target for semi-arid cereal stability.',
      },
    ],
    keywords: ['Aquaporins', 'Epigenetics', 'Plant Physiology', 'Drought Memory', 'H3K4me3'],
    authors: [
      {
        name: 'Alistair R. Vance',
        citationName: 'Vance, A. R.',
        affiliation: 'School of Biological Sciences, University of Edinburgh, United Kingdom',
        orcid: '0000-0002-8491-334X',
        isCorresponding: true,
      },
      {
        name: 'Mei-Ling Zhou',
        citationName: 'Zhou, M.-L.',
        affiliation: 'Institute of Molecular Plant Sciences, ETH Zürich, Switzerland',
        orcid: '0000-0003-1129-4821',
      },
      {
        name: 'Henrik Lindqvist',
        citationName: 'Lindqvist, H.',
        affiliation: 'Department of Plant Biology, Swedish University of Agricultural Sciences, Uppsala, Sweden',
      },
    ],
    pdfUrl: '/papers/stomal-aquaporin-phosphorylation-drought-memory.pdf',
    abstractViews: 1842,
    pdfDownloads: 734,
    receivedDate: '2026-08-19',
    acceptedDate: '2026-11-11',
    license: 'CC BY 4.0',
    funding: 'Supported by the European Plant Resilience Consortium Grant (EPRC-2025-419).',
  },
  {
    slug: 'multiplex-prime-editing-allopolyploid-brassica',
    title: 'High-Fidelity Multiplex Prime Editing Restores Glucosinolate Transport Specificity in Allopolyploid Brassica napus',
    articleType: 'Research Article',
    volume: 6,
    issue: 4,
    year: 2026,
    publishedDate: '2026-12-02',
    displayDate: '2 December 2026',
    firstPage: 235,
    lastPage: 251,
    pages: '235–251',
    doi: '10.58420/aibls.2026.0604.02',
    abstract:
      'Polyploid crop genomes present persistent homeolog redundancy that complicates targeted allele replacement without inducing unintended chromosomal translocations. Here we optimize an engineered pegRNA ribonucleoprotein architecture paired with transient mismatch-repair inhibition to simultaneously edit four homeologous GTR1/GTR2 transporter loci in Brassica napus protoplasts and regenerated T0 lines. Whole-genome long-read sequencing confirmed an on-target editing efficiency of 61.8% across both A and C subgenomes with zero detectable off-target indels above background somatic variation. Selective disruption of seed-coat import reduced mature seed glucosinolate accumulation by 74% while preserving foliar defensive metabolites against herbivory.',
    highlights: [
      {
        label: 'Background',
        text: 'Separating foliar defense chemistry from antinutritional seed accumulation requires subgenome-precise allele editing in oilseed rape.',
      },
      {
        label: 'Methodology',
        text: 'RNP delivery of epegRNAs with PacBio HiFi whole-genome verification in regenerated T0 and T1 Brassica napus lines.',
      },
      {
        label: 'Key Findings',
        text: 'Quadruple homeolog editing achieved 61.8% efficiency without chromosomal rearrangements and lowered seed glucosinolates by 74%.',
      },
      {
        label: 'Conclusions',
        text: 'DNA-free multiplex prime editing provides a clean regulatory pathway for complex polyploid metabolic engineering.',
      },
    ],
    keywords: ['CRISPR-Cas9', 'Prime Editing', 'Brassica napus', 'Polyploidy', 'Plant Physiology'],
    authors: [
      {
        name: 'Klara Novakova',
        citationName: 'Novakova, K.',
        affiliation: 'Institute of Experimental Botany, Czech Academy of Sciences, Prague, Czechia',
        isCorresponding: true,
      },
      {
        name: 'Tomasz Kowalski',
        citationName: 'Kowalski, T.',
        affiliation: 'Department of Plant Genetics, Wageningen University & Research, Netherlands',
      },
    ],
    pdfUrl: '/papers/multiplex-prime-editing-allopolyploid-brassica.pdf',
    abstractViews: 1419,
    pdfDownloads: 598,
    receivedDate: '2026-07-28',
    acceptedDate: '2026-10-30',
    license: 'CC BY 4.0',
    funding: 'Funded by the Central European Genome Engineering Initiative (CEGEI-2024-88).',
  },
  {
    slug: 'deep-sea-hydrothermal-bacteriophage-metagenomics',
    title: 'Auxiliary Metabolic Genes in Abyssal Hydrothermal Vent Phages Rewire Sulfur-Oxidizing Host Bioenergetics',
    articleType: 'Research Article',
    volume: 6,
    issue: 4,
    year: 2026,
    publishedDate: '2026-11-29',
    displayDate: '29 November 2026',
    firstPage: 252,
    lastPage: 268,
    pages: '252–268',
    doi: '10.58420/aibls.2026.0604.03',
    abstract:
      'Viral infection in chemosynthetic deep-sea ecosystems represents an under-quantified lever in benthic carbon and sulfur cycling. By assembling 312 high-completeness viral genomes from metagenomes collected at 2,840 meters depth along the Central Indian Ridge, we identify 47 previously uncharacterized viral auxiliary metabolic genes (vAMGs) encoding reverse dissimilatory sulfite reductase subunits (rdsrA/C) and ATP-sulfurylase isoforms. Heterologous expression in Gammaproteobacteria model hosts increased intracellular thiosulfate oxidation rates by 2.3-fold during lytic latency. Structural AlphaFold3 modeling confirms conserved active-site geometry stabilized under 28 MPa hydrostatic pressure.',
    highlights: [
      {
        label: 'Background',
        text: 'How abyssal bacteriophages sustain high burst sizes in nutrient-pulsed hydrothermal plumes remains largely unknown.',
      },
      {
        label: 'Methodology',
        text: 'Deep-sea vent metagenomic binning, metatranscriptomic flux analysis, and pressurized host enzymatic assays.',
      },
      {
        label: 'Key Findings',
        text: 'Phage-encoded rdsrA/C auxiliary metabolic genes amplify host sulfur-oxidation ATP yield 2.3-fold prior to lysis.',
      },
      {
        label: 'Conclusions',
        text: 'Viral metabolic reprogramming must be integrated into deep-ocean chemosynthetic primary productivity budgets.',
      },
    ],
    keywords: ['Metagenomics', 'Bacteriophages', 'Hydrothermal Vents', 'Sulfur Cycling', 'Marine Microbiology'],
    authors: [
      {
        name: 'Kenji Takahashi',
        citationName: 'Takahashi, K.',
        affiliation: 'Atmosphere and Ocean Research Institute, University of Tokyo, Japan',
        orcid: '0000-0001-9932-4410',
        isCorresponding: true,
      },
      {
        name: 'Priya Subramanian',
        citationName: 'Subramanian, P.',
        affiliation: 'National Centre for Biological Sciences, Bengaluru, India',
      },
      {
        name: 'Samuel O. Adeyemi',
        citationName: 'Adeyemi, S. O.',
        affiliation: 'Department of Marine Microbial Ecology, University of Bergen, Norway',
      },
    ],
    pdfUrl: '/papers/deep-sea-hydrothermal-bacteriophage-metagenomics.pdf',
    abstractViews: 1295,
    pdfDownloads: 512,
    receivedDate: '2026-08-05',
    acceptedDate: '2026-11-02',
    license: 'CC BY 4.0',
    funding: 'Supported by JAMSTEC Deep-Ocean Microbiome Program Grant JP25H0412.',
  },
  {
    slug: 'mitochondrial-supercomplex-plasticity-review',
    title: 'Mitochondrial Respiratory Supercomplex Plasticity Under Hypoxic and Thermal Stress: A Quantitative Synthesis',
    articleType: 'Review Article',
    volume: 6,
    issue: 4,
    year: 2026,
    publishedDate: '2026-11-24',
    displayDate: '24 November 2026',
    firstPage: 269,
    lastPage: 294,
    pages: '269–294',
    doi: '10.58420/aibls.2026.0604.04',
    abstract:
      'Dynamic assembly of mitochondrial electron transport chain Complexes I, III, and IV into respirasomes provides a rapid structural mechanism to tune oxidative phosphorylation efficiency and limit reactive oxygen species leakage. This comprehensive review synthesizes recent cryo-electron tomography and lipidomics studies across mammalian, teleost, and higher-plant systems exposed to acute hypoxia and supra-optimal temperatures. We evaluate competing models of cardiolipin-mediated supercomplex stabilization, reconcile divergent kinetic flux measurements, and outline standardized respirometric benchmarks for comparative bioenergetics.',
    highlights: [
      {
        label: 'Scope',
        text: 'Synthesizes 118 primary studies (2018–2026) across vertebrate and plant mitochondrial bioenergetics.',
      },
      {
        label: 'Key Synthesis',
        text: 'Cardiolipin acyl-chain remodeling precedes respirasome dissociation by 4–6 hours under thermal stress.',
      },
      {
        label: 'Methodological Standard',
        text: 'Proposes unified cryo-ET and native-PAGE normalization guidelines to eliminate detergent extraction artifacts.',
      },
    ],
    keywords: ['Mitochondrial Bioenergetics', 'Cryo-EM', 'Cardiolipin', 'Respirasome', 'Stress Physiology'],
    authors: [
      {
        name: 'Elena Rostova',
        citationName: 'Rostova, E.',
        affiliation: 'Max Planck Institute of Biophysics, Frankfurt am Main, Germany',
        orcid: '0000-0004-2108-7732',
        isCorresponding: true,
      },
      {
        name: 'Alistair R. Vance',
        citationName: 'Vance, A. R.',
        affiliation: 'School of Biological Sciences, University of Edinburgh, United Kingdom',
        orcid: '0000-0002-8491-334X',
      },
    ],
    pdfUrl: '/papers/mitochondrial-supercomplex-plasticity-review.pdf',
    abstractViews: 2340,
    pdfDownloads: 1084,
    receivedDate: '2026-07-12',
    acceptedDate: '2026-10-25',
    license: 'CC BY 4.0',
    funding: 'No dedicated grant; open-access synthesis supported by Max Planck Society.',
  },
  {
    slug: 'single-cell-transcriptomics-mycorrhizal-symbiosis-review',
    title: 'Single-Cell Transcriptomics of Arbuscular Mycorrhizal Root Colonization: Cellular Trajectories and Nutrient Exchange',
    articleType: 'Review Article',
    volume: 6,
    issue: 4,
    year: 2026,
    publishedDate: '2026-11-18',
    displayDate: '18 November 2026',
    firstPage: 295,
    lastPage: 318,
    pages: '295–318',
    doi: '10.58420/aibls.2026.0604.05',
    abstract:
      'Bulk root RNA-sequencing masks the stark transcriptional heterogeneity between colonized cortical cells housing arbuscules and adjacent uninfected parenchyma. Recent advances in single-nucleus RNA-seq and spatial transcriptomics in Medicago truncatula, Oryza sativa, and Zea mays have uncovered discrete developmental pseudotime states governing strigolactone perception, periarbuscular membrane biogenesis, and bidirectional phosphate–lipid transport. Here we integrate cross-species single-cell atlases to construct a conserved regulatory atlas of symbiotic competence and highlight unresolved spatial bottlenecks in non-model forest trees.',
    highlights: [
      {
        label: 'Scope',
        text: 'Cross-species harmonization of 14 published single-nucleus and spatial root-fungal atlases.',
      },
      {
        label: 'Key Synthesis',
        text: 'Identifies a conserved 28-transcription-factor module governing arbuscule senescence and lipid export.',
      },
      {
        label: 'Future Direction',
        text: 'Highlights dual-host spatial barcoding needs for tracking fungal nuclear heterogeneity in situ.',
      },
    ],
    keywords: ['Single-Cell RNA-seq', 'Mycorrhizal Networks', 'Transcriptomics', 'Plant Physiology', 'Symbiosis'],
    authors: [
      {
        name: 'Camille Laurent',
        citationName: 'Laurent, C.',
        affiliation: 'Laboratory of Plant-Microbe Interactions, INRAE Toulouse, France',
        isCorresponding: true,
      },
      {
        name: 'David Morales-Ruiz',
        citationName: 'Morales-Ruiz, D.',
        affiliation: 'Department of Plant Sciences, University of California, Davis, USA',
      },
    ],
    pdfUrl: '/papers/single-cell-transcriptomics-mycorrhizal-symbiosis-review.pdf',
    abstractViews: 1978,
    pdfDownloads: 865,
    receivedDate: '2026-07-04',
    acceptedDate: '2026-10-19',
    license: 'CC BY 4.0',
    funding: 'Supported by Horizon Europe SymbioCrop Fellowship #10114820.',
  },
  {
    slug: 'coral-holobiont-heat-tolerance-symbiodiniaceae',
    title: 'Transcriptional Plasticity of Symbiodiniaceae Clades Under Recurrent Marine Heatwaves in Great Barrier Reef Acropora',
    articleType: 'Research Article',
    volume: 6,
    issue: 3,
    year: 2026,
    publishedDate: '2026-09-18',
    displayDate: '18 September 2026',
    firstPage: 142,
    lastPage: 161,
    pages: '142–161',
    doi: '10.58420/aibls.2026.0603.01',
    abstract:
      'Coral reef persistence under accelerating ocean warming depends heavily on the thermal stability of photosynthetic dinoflagellate endosymbionts. Tracking tagged colonies of Acropora millepora across two consecutive austral summers, we characterize clade switching between Cladocopium C1 and heat-tolerant Durusdinium trenchii using ITS2 amplicon profiling paired with dual-species RNA-seq. Colonies pre-conditioned to mild thermal anomalies elevated antioxidant peroxiredoxin expression by 3.1-fold and retained 86% symbiont cell density during peak degree-heating weeks.',
    highlights: [
      {
        label: 'Background',
        text: 'Separating host acclimation from symbiont shuffling during consecutive marine heatwaves remains central to reef forecasting.',
      },
      {
        label: 'Key Findings',
        text: 'Pre-conditioned colonies retained 86% photochemical efficiency via coordinated host–symbiont redox buffering.',
      },
    ],
    keywords: ['Coral Symbiosis', 'Transcriptomics', 'Marine Ecology', 'Thermal Stress'],
    authors: [
      {
        name: 'Hannah McAllister',
        citationName: 'McAllister, H.',
        affiliation: 'School of BioSciences, University of Melbourne, Australia',
        isCorresponding: true,
      },
      {
        name: 'Liam O’Connor',
        citationName: 'O’Connor, L.',
        affiliation: 'Australian Institute of Marine Science, Townsville, Australia',
      },
    ],
    pdfUrl: '/papers/coral-holobiont-heat-tolerance-symbiodiniaceae.pdf',
    abstractViews: 1560,
    pdfDownloads: 612,
    receivedDate: '2026-05-12',
    acceptedDate: '2026-08-14',
    license: 'CC BY 4.0',
    funding: 'Australian Research Council Discovery Project DP25010144.',
  },
  {
    slug: 'amphibian-skin-antimicrobial-peptides-resistance',
    title: 'Cationic Amphibian Skin Peptides Disrupt Carbapenem-Resistant Klebsiella Biofilms Without Cytotoxic Membrane Lysis',
    articleType: 'Research Article',
    volume: 6,
    issue: 3,
    year: 2026,
    publishedDate: '2026-09-10',
    displayDate: '10 September 2026',
    firstPage: 162,
    lastPage: 179,
    pages: '162–179',
    doi: '10.58420/aibls.2026.0603.02',
    abstract:
      'Escapin-derived brevinin analogs isolated from temperate ranid skin secretions exhibit potent bactericidal kinetics against multidrug-resistant Gram-negative biofilms. Using solid-state NMR and confocal time-lapse imaging, we resolve an amphipathic helical conformation that selectively intercalates into bacterial phosphatidylglycerol microdomains while sparing mammalian zwitterionic cholesterol-rich membranes.',
    highlights: [
      {
        label: 'Methodology',
        text: 'Solid-state NMR lipid-bilayer spectroscopy and biofilm eradication assays against clinical K. pneumoniae isolates.',
      },
      {
        label: 'Key Findings',
        text: 'Selectivity index > 48 with 99.4% biofilm biomass reduction at 4 µM peptide concentration.',
      },
    ],
    keywords: ['Antimicrobial Peptides', 'Biofilms', 'Membrane Biophysics', 'Microbiology'],
    authors: [
      {
        name: 'Wei-Chen Lin',
        citationName: 'Lin, W.-C.',
        affiliation: 'Department of Biological Sciences, National University of Singapore, Singapore',
        isCorresponding: true,
      },
      {
        name: 'Alistair R. Vance',
        citationName: 'Vance, A. R.',
        affiliation: 'School of Biological Sciences, University of Edinburgh, United Kingdom',
      },
    ],
    pdfUrl: '/papers/amphibian-skin-antimicrobial-peptides-resistance.pdf',
    abstractViews: 1120,
    pdfDownloads: 477,
    receivedDate: '2026-04-29',
    acceptedDate: '2026-08-03',
    license: 'CC BY 4.0',
    funding: 'Singapore Ministry of Education Tier 2 Grant MOE-T2EP30124.',
  },
  {
    slug: 'synaptic-autophagy-hippocampal-memory-consolidation',
    title: 'Astrocyte-Derived Lactate Shuttling Coordinates Autophagic Spine Pruning During Hippocampal Memory Consolidation',
    articleType: 'Research Article',
    volume: 5,
    issue: 4,
    year: 2025,
    publishedDate: '2025-12-12',
    displayDate: '12 December 2025',
    firstPage: 201,
    lastPage: 219,
    pages: '201–219',
    doi: '10.58420/aibls.2025.0504.01',
    abstract:
      'Activity-dependent remodeling of dendritic spines requires precise coupling between metabolic substrate delivery and localized proteostasis. Using two-photon glutamate uncaging and genetically encoded pH-sensitive autophagy reporters in murine CA1 pyramidal neurons, we demonstrate that astrocytic monocarboxylate transporter MCT4 flux gates ULK1-dependent micro-autophagy at potentiated synapses during slow-wave sleep.',
    highlights: [
      {
        label: 'Methodology',
        text: 'Two-photon live imaging with optogenetic MCT4 inhibition during post-learning sleep consolidation.',
      },
      {
        label: 'Key Findings',
        text: 'Blocking astrocytic lactate export impaired selective spine elimination by 53% and attenuated spatial recall.',
      },
    ],
    keywords: ['Synaptic Plasticity', 'Neurobiology', 'Autophagy', 'Metabolism'],
    authors: [
      {
        name: 'Sofia Conti',
        citationName: 'Conti, S.',
        affiliation: 'Department of Neurobiology, University of Milan, Italy',
        isCorresponding: true,
      },
      {
        name: 'Marcus J. Thornton',
        citationName: 'Thornton, M. J.',
        affiliation: 'Centre for Discovery Brain Sciences, University of Edinburgh, United Kingdom',
      },
    ],
    pdfUrl: '/papers/synaptic-autophagy-hippocampal-memory-consolidation.pdf',
    abstractViews: 2680,
    pdfDownloads: 1190,
    receivedDate: '2025-08-14',
    acceptedDate: '2025-11-08',
    license: 'CC BY 4.0',
    funding: 'Wellcome Trust Collaborative Neurobiology Award 224819/Z/24.',
  },
  {
    slug: 'chloroplast-retrograde-signaling-review',
    title: 'Plastid-to-Nucleus Retrograde Signaling Networks: Integrating Redox Poise, Tetrapyrroles, and Photomorphogenesis',
    articleType: 'Review Article',
    volume: 5,
    issue: 2,
    year: 2025,
    publishedDate: '2025-06-20',
    displayDate: '20 June 2025',
    firstPage: 88,
    lastPage: 114,
    pages: '88–114',
    doi: '10.58420/aibls.2025.0502.02',
    abstract:
      'Chloroplasts function as environmental sensors whose metabolic perturbations rapidly remodel nuclear gene expression through biogenic and operational retrograde signaling pathways. This review synthesizes mechanistic advances linking GUN1-mediated tetrapyrrole flux, 3′-phosphoadenosine 5′-phosphate (PAP) accumulation, and singlet oxygen-triggered EXECUTER1 proteolysis to nuclear chromatin accessibility.',
    highlights: [
      {
        label: 'Scope',
        text: 'Evaluates all major biogenic and operational plastid retrograde signals identified in land plants.',
      },
      {
        label: 'Key Synthesis',
        text: 'Proposes a temporal hierarchy separating acute redox bursts from long-term transcriptional reprogramming.',
      },
    ],
    keywords: ['Plant Physiology', 'Chloroplast', 'Retrograde Signaling', 'Epigenetics'],
    authors: [
      {
        name: 'Alistair R. Vance',
        citationName: 'Vance, A. R.',
        affiliation: 'School of Biological Sciences, University of Edinburgh, United Kingdom',
        orcid: '0000-0002-8491-334X',
        isCorresponding: true,
      },
      {
        name: 'Nadia Benali',
        citationName: 'Benali, N.',
        affiliation: 'Centre for Plant Molecular Biology, University of Tübingen, Germany',
      },
    ],
    pdfUrl: '/papers/chloroplast-retrograde-signaling-review.pdf',
    abstractViews: 3104,
    pdfDownloads: 1422,
    receivedDate: '2025-02-11',
    acceptedDate: '2025-05-19',
    license: 'CC BY 4.0',
    funding: 'UKRI BBSRC Responsive Mode Grant BB/X012948/1.',
  },
  {
    slug: 'boreal-forest-ectomicorrhizal-carbon-allocation',
    title: 'Nitrogen-Mediated Shifts in Boreal Ectomycorrhizal Carbon Partitioning Quantified via 13C Pulse-Chase Tomography',
    articleType: 'Research Article',
    volume: 4,
    issue: 4,
    year: 2024,
    publishedDate: '2024-12-08',
    displayDate: '8 December 2024',
    firstPage: 194,
    lastPage: 212,
    pages: '194–212',
    doi: '10.58420/aibls.2024.0404.01',
    abstract:
      'Boreal conifer ecosystems store disproportionate terrestrial soil carbon, modulated by belowground photosynthate transfer to ectomycorrhizal fungal symbionts. Using in situ 13CO2 canopy pulse-labeling coupled with nanoscale secondary ion mass spectrometry (NanoSIMS) across Scots pine stands along a nitrogen deposition gradient, we quantify rapid 38% reductions in fungal hyphal carbon retention under elevated inorganic nitrogen.',
    highlights: [
      {
        label: 'Methodology',
        text: 'Canopy-scale 13C pulse-chase labeling combined with NanoSIMS isotopic imaging of Pinus sylvestris root tips.',
      },
      {
        label: 'Key Findings',
        text: 'Chronic nitrogen addition halves host carbon allocation to extraradical mycorrhizal mycelium within 72 hours.',
      },
    ],
    keywords: ['Mycorrhizal Networks', 'Soil Ecology', 'Carbon Cycling', 'Boreal Forest'],
    authors: [
      {
        name: 'Henrik Lindqvist',
        citationName: 'Lindqvist, H.',
        affiliation: 'Department of Forest Mycology and Plant Pathology, SLU Uppsala, Sweden',
        isCorresponding: true,
      },
      {
        name: 'Eleanor Finch',
        citationName: 'Finch, E.',
        affiliation: 'Centre for Ecology & Hydrology, Bangor, United Kingdom',
      },
    ],
    pdfUrl: '/papers/boreal-forest-ectomicorrhizal-carbon-allocation.pdf',
    abstractViews: 2215,
    pdfDownloads: 940,
    receivedDate: '2024-08-22',
    acceptedDate: '2024-11-15',
    license: 'CC BY 4.0',
    funding: 'Nordic Council Forest Carbon Dynamics Consortium Grant NCF-2023-19.',
  },
];

export const EDITORIAL_BOARD: EditorialMember[] = [
  {
    id: 'member-1',
    name: 'Prof. Alistair R. Vance, Ph.D., FRSB',
    title: 'Chair of Integrative Plant & Cellular Biology',
    role: 'Editor-in-Chief',
    department: 'School of Biological Sciences',
    institution: 'University of Edinburgh',
    country: 'United Kingdom',
    specialty: 'Epigenetic Stress Memory & Plant Vascular Physiology',
    orcid: '0000-0002-8491-334X',
    email: 'editor@profbioresearch.com',
  },
  {
    id: 'member-2',
    name: 'Prof. Mei-Ling Zhou, Ph.D.',
    title: 'Professor of Molecular Plant Proteomics',
    role: 'Senior Associate Editor',
    department: 'Institute of Molecular Plant Sciences',
    institution: 'ETH Zürich',
    country: 'Switzerland',
    specialty: 'Quantitative Phosphoproteomics & Guard-Cell Signaling',
    orcid: '0000-0003-1129-4821',
  },
  {
    id: 'member-3',
    name: 'Prof. Kenji Takahashi, Ph.D.',
    title: 'Director, Marine Viral Ecology Division',
    role: 'Senior Associate Editor',
    department: 'Atmosphere and Ocean Research Institute',
    institution: 'University of Tokyo',
    country: 'Japan',
    specialty: 'Abyssal Metagenomics & Biogeochemical Cycling',
    orcid: '0000-0001-9932-4410',
  },
  {
    id: 'member-4',
    name: 'Dr. Elena Rostova, Ph.D.',
    title: 'Group Leader in Structural Bioenergetics',
    role: 'Editorial Board Member',
    department: 'Department of Molecular Membrane Biology',
    institution: 'Max Planck Institute of Biophysics',
    country: 'Germany',
    specialty: 'Cryo-EM of Mitochondrial Respirasomes & Lipidomics',
    orcid: '0000-0004-2108-7732',
  },
  {
    id: 'member-5',
    name: 'Prof. David Morales-Ruiz, Ph.D.',
    title: 'Professor of Crop Genomics',
    role: 'Editorial Board Member',
    department: 'Department of Plant Sciences',
    institution: 'University of California, Davis',
    country: 'United States',
    specialty: 'Single-Cell Root Transcriptomics & Symbiosis',
  },
  {
    id: 'member-6',
    name: 'Prof. Hannah McAllister, Ph.D.',
    title: 'Chair of Marine Symbiosis & Conservation',
    role: 'Editorial Board Member',
    department: 'School of BioSciences',
    institution: 'University of Melbourne',
    country: 'Australia',
    specialty: 'Coral Holobiont Acclimation & Dinoflagellate Physiology',
  },
  {
    id: 'member-7',
    name: 'Prof. Tomasz Kowalski, Ph.D.',
    title: 'Head of Polyploid Genome Engineering',
    role: 'International Advisory Member',
    department: 'Laboratory of Plant Breeding',
    institution: 'Wageningen University & Research',
    country: 'Netherlands',
    specialty: 'CRISPR Prime Editing & Allopolyploid Genetics',
  },
  {
    id: 'member-8',
    name: 'Prof. Wei-Chen Lin, Ph.D.',
    title: 'Professor of Chemical Microbiology',
    role: 'International Advisory Member',
    department: 'Department of Biological Sciences',
    institution: 'National University of Singapore',
    country: 'Singapore',
    specialty: 'Host-Defense Peptides & Structural Biophysics',
  },
];

export const OJS_JOURNALS: JournalShowcaseItem[] = [
  {
    id: 'ojs-wani-inventum',
    title: 'Wani Inventum — Primary Journal Portal',
    edition: 'Open Journal Systems (OJS)',
    frequency: 'Quarterly Peer-Reviewed Series',
    description:
      'Main online journal hosted on our OJS publishing platform featuring full archival issues, author guidelines, and manuscript access.',
    ojsUrl: 'https://playful-darkgreen-turkey-58.hostingersite.com/index.php/alifbookstore/index',
    coverImage: '/images/journal-cover-vol6.jpg',
  },
  {
    id: 'ojs-current-issue',
    title: 'Current Journal Issue & Published Papers',
    edition: 'Latest Release · Open Access',
    frequency: 'Active OJS Issue Feed',
    description:
      'Read the latest published issue directly on the OJS reader portal with downloadable galleys and bibliographic records.',
    ojsUrl:
      'https://playful-darkgreen-turkey-58.hostingersite.com/index.php/alifbookstore/issue/current',
    coverImage: '/images/hero-botanical-archive.jpg',
  },
  {
    id: 'ojs-issue-archives',
    title: 'Complete Back-Issue Journal Archives',
    edition: 'Volumes & Back Issues',
    frequency: 'Full Historical Catalog',
    description:
      'Browse previously published volumes, special thematic collections, and archived botanical monographs on OJS.',
    ojsUrl:
      'https://playful-darkgreen-turkey-58.hostingersite.com/index.php/alifbookstore/issue/archive',
    coverImage: '/images/hero-microscopy-flora.jpg',
  },
  {
    id: 'ojs-editorial-desk',
    title: 'Journal About, Scope & Submission Desk',
    edition: 'Author & Reviewer Portal',
    frequency: 'Ongoing Open Submissions',
    description:
      'View editorial scope, reviewer policies, and submission instructions directly inside the connected OJS platform.',
    ojsUrl:
      'https://playful-darkgreen-turkey-58.hostingersite.com/index.php/alifbookstore/about/submissions',
    coverImage: '/images/hero-scholar-desk.jpg',
  },
];

export const ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ann-1',
    slug: 'direct-hardcover-orders-rhizobacteria-monograph',
    date: '10 December 2026',
    title: 'Signed Hardcover Copies of Rhizobacteria: Symbiotic Root Signaling Now Available',
    summary:
      'Individual readers, university libraries, and research laboratories may now request signed hardcover or paperback editions directly through the author desk.',
    details: [
      'First-edition hardcover copies (342 pages, ISBN 978-1-915482-14-3) are shipped directly from Edinburgh upon confirmation with Prof. Alistair R. Vance.',
      'Institutional purchase orders, departmental reading-list sets (5+ copies), and international courier shipping quotes are arranged promptly via the contact form or direct editorial email.',
      'Each order includes a printed errata bookmark and complimentary reference index sheet.',
    ],
    actionLabel: 'Contact Author to Order',
    actionHref: '/contact/?book=Rhizobacteria%3A%20Symbiotic%20Root%20Signaling%20%26%20Plant%20Growth',
  },
  {
    id: 'ann-2',
    slug: 'wani-inventum-live-ojs-journal-portal',
    date: '28 November 2026',
    title: 'Wani Inventum Latest Issues Live on Connected OJS Journal Platform',
    summary:
      'All latest journal issues, announcements, and open-access archives can now be accessed directly through the linked OJS journal system.',
    details: [
      'Visitors can navigate straight from the Latest Journals section to read full current issues, back-issue archives, and editorial announcements hosted on Open Journal Systems.',
      'No separate registration is required to read published open-access journal editions online.',
    ],
    actionLabel: 'Open Live OJS Journal',
    actionHref: 'https://playful-darkgreen-turkey-58.hostingersite.com/index.php/alifbookstore/index',
  },
  {
    id: 'ann-3',
    slug: 'ethnomedicinal-flora-field-atlas-second-printing',
    date: '14 November 2026',
    title: 'Second Printing Released for Ethnomedicinal Flora & Phytochemical Bioactivity',
    summary:
      'Following strong interest from botany departments and natural-history collectors, the illustrated field atlas returns to stock in linen hardcover.',
    details: [
      'The 296-page volume features full-plate botanical illustrations, leaf-venation keys, and comparative phytochemical notes prepared over six years of field research.',
      'To reserve a personal or library copy, reach out via the Contact page with your delivery address and preferred binding.',
    ],
    actionLabel: 'Inquire About This Book',
    actionHref: '/contact/?book=Ethnomedicinal%20Flora%20%26%20Phytochemical%20Bioactivity',
  },
  {
    id: 'ann-4',
    slug: 'university-library-bulk-acquisitions-2027',
    date: '02 November 2026',
    title: 'Institutional & Library Acquisition Pricing for 2027 Course Adoption',
    summary:
      'Faculty coordinators and academic librarians can request inspection copies and multi-volume invoice quotations directly from the author.',
    details: [
      'Course instructors evaluating KA WANI monographs for graduate seminars in plant physiology, ecology, or taxonomy qualify for desk review copies.',
      'Write directly to editor@profbioresearch.com or submit an inquiry using the Contact Author form specifying course title and estimated enrollment.',
    ],
    actionLabel: 'Request Library Quote',
    actionHref: '/contact/',
  },
  {
    id: 'ann-5',
    slug: 'wetlands-edited-volume-contributor-acknowledgements',
    date: '19 October 2026',
    title: 'Wetlands: Biodiversity, Monitoring & Adaptive Management — Print Edition Notice',
    summary:
      'Print distribution and chapter availability notice for the 418-page international edited collection covering freshwater and coastal restoration.',
    details: [
      'Edited alongside twenty-two field ecologists, this volume documents practical macrophyte monitoring protocols, wetland carbon accounting, and estuarine conservation cases.',
      'Single copies and institutional library orders can be requested directly through the author contact desk.',
    ],
    actionLabel: 'Order Print Edition',
    actionHref: '/contact/?book=Wetlands%3A%20Biodiversity%2C%20Monitoring%20%26%20Adaptive%20Management',
  },
  {
    id: 'ann-6',
    slug: 'edinburgh-autumn-colloquium-author-lectures',
    date: '04 October 2026',
    title: 'Autumn Lecture Schedule & Visiting Academic Seminars in Edinburgh',
    summary:
      'Dates for upcoming faculty colloquia, book-signing talks, and doctoral workshops hosted at King’s Buildings Campus.',
    details: [
      'Prof. Alistair R. Vance welcomes invitations for university keynote lectures, book discussions, and collaborative ecological research panels across the 2026–2027 academic calendar.',
      'Please contact the office at least four weeks prior to proposed seminar dates.',
    ],
    actionLabel: 'Invite or Contact Author',
    actionHref: '/contact/',
  },
  {
    id: 'ann-7',
    slug: 'cellular-resilience-vol6-compendium-preorders',
    date: '22 September 2026',
    title: 'Archival Hardbound Orders Open for Cellular Resilience & Epigenetic Memory',
    summary:
      'Collected peer-reviewed studies in plant and organelle genomics are now bound in a 318-page linen reference edition.',
    details: [
      'Edited by Prof. Alistair R. Vance and Dr. Elena Rostova, this archival compendium brings together flagship investigations on aquaporin phosphorylation, polyploid editing, and mitochondrial plasticity.',
      'Individual scholars and university libraries may request copies directly via the author contact desk.',
    ],
    actionLabel: 'Request Archival Copy',
    actionHref: '/contact/?book=Cellular%20Resilience%20%26%20Epigenetic%20Memory%20(Vol.%206%20Compendium)',
  },
  {
    id: 'ann-8',
    slug: 'international-courier-dispatch-academic-editions',
    date: '09 September 2026',
    title: 'Worldwide Tracked Courier Dispatch Added for Direct Author Book Orders',
    summary:
      'Readers across Europe, North America, Asia-Pacific, and the Middle East can now request consolidated tracked shipping on all print titles.',
    details: [
      'All hardcover monographs and illustrated atlases are packed in protective archival sleeves and dispatched directly from Edinburgh.',
      'Include your postal destination when writing to the author desk to receive an itemized shipping and invoice confirmation.',
    ],
    actionLabel: 'Arrange Book Dispatch',
    actionHref: '/contact/',
  },
  {
    id: 'ann-9',
    slug: 'author-guidelines-2026-revised-monograph-format',
    date: '26 August 2026',
    title: 'Updated Formatting & Citation Notes for Edited Volume Contributors',
    summary:
      'Chapter contributors and guest co-editors can consult revised reference formatting and figure resolution checklists.',
    details: [
      'Revised guidelines cover botanical nomenclature verification, voucher specimen citations, and high-resolution plate preparation for print editions.',
      'Downloadable checklists and direct editorial support remain accessible year-round.',
    ],
    actionLabel: 'Read Author Guidelines',
    actionHref: '/author-guidelines/',
  },
  {
    id: 'ann-10',
    slug: 'botanical-microscopy-plate-archive-released',
    date: '11 August 2026',
    title: 'Botanical Venation & Microscopy Specimen Plates Included in Current Editions',
    summary:
      'Newly photographed herbarium and optical microscopy reference plates accompany the 2026 monograph series.',
    details: [
      'Each specimen plate documents leaf venation morphology, stomatal density metrics, and vascular staining benchmarks used in graduate plant physiology seminars.',
      'Inquire through the Contact page for classroom reproduction permissions.',
    ],
    actionLabel: 'Contact for Permissions',
    actionHref: '/contact/',
  },
];

export interface PublicationCardItem {
  id: string;
  series: string;
  title: string;
  editorsOrAuthors: string;
  year: string;
  href: string;
  coverImage?: string;
  accentTone: 'navy' | 'teal' | 'emerald';
}

export const PUBLICATIONS_SHOWCASE: PublicationCardItem[] = [
  {
    id: 'pub-1',
    series: 'AIBLS · Vol. 6, No. 4',
    title: 'Cellular Resilience, Epigenetic Memory & Integrative Genomics',
    editorsOrAuthors: 'Ed. Prof. Alistair R. Vance · 5 Open-Access Papers',
    year: 'Dec 2026',
    href: '/#current-issue',
    coverImage: '/images/journal-cover-vol6.jpg',
    accentTone: 'navy',
  },
  {
    id: 'pub-2',
    series: 'Research Monograph',
    title: 'Aquaporin Phosphorylation & Stomatal Hydraulics in Temperate Cereals',
    editorsOrAuthors: 'Vance, A. R., Zhou, M.-L., & Lindqvist, H.',
    year: '2026',
    href: '/papers/stomal-aquaporin-phosphorylation-drought-memory/',
    accentTone: 'emerald',
  },
  {
    id: 'pub-3',
    series: 'AIBLS · Vol. 6, No. 3',
    title: 'Microbial Symbiosis & Coastal Ecosystem Adaptation',
    editorsOrAuthors: 'McAllister, H., O’Connor, L., & Lin, W.-C.',
    year: 'Sep 2026',
    href: '/journals/',
    accentTone: 'teal',
  },
  {
    id: 'pub-4',
    series: 'Edited Symposium',
    title: 'Mitochondrial Respirasomes & Single-Cell Mycorrhizal Atlases',
    editorsOrAuthors: 'Rostova, E., Laurent, C., & Morales-Ruiz, D.',
    year: '2026',
    href: '/papers/mitochondrial-supercomplex-plasticity-review/',
    accentTone: 'navy',
  },
];

export interface BookItem {
  id: string;
  imprint: string;
  category: 'Monograph' | 'Edited Volume' | 'Field Atlas';
  title: string;
  subtitle: string;
  authorsOrEditors: string;
  year: string;
  isbn: string;
  pages: number;
  price: string;
  binding: string;
  availability: string;
  coverImage: string;
  synopsis: string;
  chapters: string[];
  pdfUrl: string;
}

export const BOOKS_CATALOG: BookItem[] = [
  {
    id: 'book-1',
    imprint: 'KA WANI Monographs',
    category: 'Monograph',
    title: 'Rhizobacteria: Symbiotic Root Signaling & Plant Growth',
    subtitle: 'Molecular Mechanisms of Rhizosphere Colonization in Temperate Crops',
    authorsOrEditors: 'Prof. Alistair R. Vance & Dr. Mei-Ling Zhou',
    year: '2026',
    isbn: '978-1-915482-14-3',
    pages: 342,
    price: '£48 / $62',
    binding: 'Hardcover & Paperback',
    availability: 'In Stock · Direct Author Dispatch',
    coverImage: '/images/book-rhizobacteria.jpg',
    synopsis:
      'A mechanistic synthesis examining root exudate chemotaxis, rhizobial nodulation factors, and nitrogen-fixing endophytic consortia under variable soil moisture regimes.',
    chapters: [
      'Ch. 1: Root Architecture & Rhizosphere Chemotaxis',
      'Ch. 2: Nod-Factor Perception & Calcium Spiking',
      'Ch. 3: Auxin–Cytokinin Crosstalk in Lateral Root Primordia',
      'Ch. 4: Field-Scale Inoculant Stability Across Temperate Soils',
    ],
    pdfUrl: '/papers/stomal-aquaporin-phosphorylation-drought-memory.pdf',
  },
  {
    id: 'book-2',
    imprint: 'KA WANI Edited Series',
    category: 'Edited Volume',
    title: 'Wetlands: Biodiversity, Monitoring & Adaptive Management',
    subtitle: 'Trophic Dynamics, Planktonic Indicators & Carbon Sequestration',
    authorsOrEditors: 'Ed. Prof. Hannah McAllister & Prof. Kenji Takahashi',
    year: '2026',
    isbn: '978-1-915482-19-8',
    pages: 418,
    price: '£54 / $69',
    binding: 'Cloth Hardcover',
    availability: 'In Stock · Institutional & Personal Orders',
    coverImage: '/images/book-wetlands.jpg',
    synopsis:
      'Brings together twenty-two international ecologists to document freshwater and estuarine macrophyte restoration, eDNA biomonitoring, and blue-carbon sediment budgets.',
    chapters: [
      'Ch. 1: Macrophyte Zonation & Hydrological Regimes',
      'Ch. 2: Diatom & Planktonic Bioindicators of Eutrophication',
      'Ch. 3: Environmental DNA Metabarcoding in Riparian Buffers',
      'Ch. 4: Peatland Methane Fluxes Under Boreal Warming',
    ],
    pdfUrl: '/papers/deep-sea-hydrothermal-bacteriophage-metagenomics.pdf',
  },
  {
    id: 'book-3',
    imprint: 'KA WANI Natural History',
    category: 'Field Atlas',
    title: 'Ethnomedicinal Flora & Phytochemical Bioactivity',
    subtitle: 'Taxonomic Venation, Secondary Metabolites & Pharmacognosy',
    authorsOrEditors: 'Dr. Priya Subramanian & Prof. Nadia Benali',
    year: '2025',
    isbn: '978-1-915482-08-2',
    pages: 296,
    price: '£42 / $55',
    binding: 'Illustrated Hardcover',
    availability: 'Second Printing Available',
    coverImage: '/images/book-medicinal-flora.jpg',
    synopsis:
      'An illustrated botanical reference pairing herbarium leaf-venation plates with LC-MS metabolite profiles of phenolic glycosides, alkaloids, and terpenoids.',
    chapters: [
      'Ch. 1: Salicylates & Phenolic Pathways in Temperate Herbs',
      'Ch. 2: Leaf Venation Morphometrics for Species Authentication',
      'Ch. 3: Monoterpene Biosynthesis & Antimicrobial Screening',
      'Ch. 4: Ethical Biodiversity Conservation & Nagoya Compliance',
    ],
    pdfUrl: '/papers/amphibian-skin-antimicrobial-peptides-resistance.pdf',
  },
  {
    id: 'book-4',
    imprint: 'KA WANI Annual Compendium',
    category: 'Edited Volume',
    title: 'Cellular Resilience & Epigenetic Memory (Vol. 6 Compendium)',
    subtitle: 'Collected Peer-Reviewed Studies in Plant & Organelle Genomics',
    authorsOrEditors: 'Ed. Prof. Alistair R. Vance & Dr. Elena Rostova',
    year: '2026',
    isbn: '978-1-915482-22-8',
    pages: 318,
    price: '£45 / $58',
    binding: 'Archival Hardbound',
    availability: 'Available on Request',
    coverImage: '/images/journal-cover-vol6.jpg',
    synopsis:
      'Hardbound archival compendium of KA WANI Volume 6 featuring chromatin stress memory, polyploid prime editing, and mitochondrial respirasome cryo-tomography.',
    chapters: [
      'Part I: Chromatin-Linked Aquaporin Drought Memory',
      'Part II: Multiplex Prime Editing in Allopolyploid Brassica',
      'Part III: Mitochondrial Supercomplex Plasticity Under Stress',
      'Part IV: Single-Cell Atlases of Mycorrhizal Root Colonization',
    ],
    pdfUrl: '/papers/mitochondrial-supercomplex-plasticity-review.pdf',
  },
];

export const HERO_SLIDES = [
  {
    id: 'slide-1',
    title: 'Author Scholarship, Botanical Monographs & Academic Books',
    caption:
      'Explore the published works, biological field atlases, and research identity of Prof. Alistair R. Vance — order print editions directly by contacting the author.',
    image: '/images/hero-botanical-archive.jpg',
    primaryHref: '/books/',
    primaryCta: 'Browse Author Books',
    secondaryHref: '/contact/',
    secondaryCta: 'Contact Author to Purchase',
  },
  {
    id: 'slide-2',
    title: 'Connecting Botanical Discovery with Open Journal Publishing',
    caption:
      'Access the latest issues of Wani Inventum on our Open Journal Systems platform alongside peer-reviewed edited volumes and botanical reference works.',
    image: '/images/hero-microscopy-flora.jpg',
    primaryHref: '/journals/',
    primaryCta: 'Explore Latest Journals',
    secondaryHref: '/services/',
    secondaryCta: 'Explore Services',
  },
  {
    id: 'slide-3',
    title: 'Twenty-Four Years of Plant Physiology & Natural History Writing',
    caption:
      'Dedicated editions for university libraries, faculty seminars, and independent researchers across ecology, molecular biology, and plant science.',
    image: '/images/hero-scholar-desk.jpg',
    primaryHref: '/contact/',
    primaryCta: 'Inquire for Copies & Bulk Orders',
    secondaryHref: '/about/',
    secondaryCta: 'Read Full Biography',
  },
];

export const PARTNER_INSTITUTIONS = [
  {
    name: 'University of Edinburgh',
    unit: 'School of Biological Sciences',
    country: 'United Kingdom',
    role: 'Editorial Headquarters & Plant Physiology Unit',
  },
  {
    name: 'ETH Zürich',
    unit: 'Institute of Molecular Plant Sciences',
    country: 'Switzerland',
    role: 'Quantitative Phosphoproteomics Collaboration',
  },
  {
    name: 'University of Tokyo',
    unit: 'Atmosphere & Ocean Research Institute',
    country: 'Japan',
    role: 'Marine Viral Ecology & Metagenomics Division',
  },
  {
    name: 'Max Planck Institute',
    unit: 'Department of Molecular Membrane Biology',
    country: 'Germany',
    role: 'Cryo-EM & Structural Bioenergetics Partner',
  },
];

export const WHAT_WE_OFFER = [
  {
    title: 'Direct Author Book Editions',
    description:
      'Order hardcover monographs, illustrated field atlases, and signed collector copies directly from Prof. Alistair R. Vance with transparent pricing and ISBN details.',
  },
  {
    title: 'University & Library Bulk Supply',
    description:
      'Dedicated institutional invoicing, desk review copies for faculty instructors, and multi-copy course adoption sets for university libraries.',
  },
  {
    title: 'Connected OJS Journal Access',
    description:
      'Seamless direct access to Wani Inventum and archived journal editions hosted on our live Open Journal Systems (OJS) platform.',
  },
  {
    title: 'Edited Volume & Chapter Publishing',
    description:
      'Collaborate on thematic monographs, conference proceedings, and specialist botanical volumes curated with international scholars.',
  },
  {
    title: 'Seminars, Lectures & Advisory',
    description:
      'Book guest keynote lectures, laboratory workshops, and external doctoral thesis consultations with the author.',
  },
  {
    title: 'Editorial Guidance & Author Support',
    description:
      'Clear manuscript guidelines, peer-review transparency, and direct correspondence with our Edinburgh editorial office.',
  },
];

export const IMPORTANT_LINKS = [
  {
    label: 'What Is New',
    href: '/news/',
    description: 'Latest releases, print notices, and seminar announcements.',
  },
  {
    label: 'What We Offer',
    href: '/services/',
    description: 'Publishing services, bulk library orders, and academic advisory.',
  },
  {
    label: 'Books & Editions',
    href: '/books/',
    description: 'Published monographs, field atlases, ISBN records, and purchase inquiries.',
  },
  {
    label: 'Latest Journals',
    href: '/journals/',
    description: 'Open-access journal directory connected directly to OJS.',
  },
  {
    label: 'Journals (OJS Portal)',
    href: 'https://playful-darkgreen-turkey-58.hostingersite.com/index.php/alifbookstore/index',
    description: 'Read Wani Inventum issues live on Open Journal Systems.',
    external: true,
  },
  {
    label: 'Editorial Board',
    href: '/editorial-board/',
    description: 'International associate editors and academic leadership.',
  },
  {
    label: 'Author Guidelines',
    href: '/author-guidelines/',
    description: 'Manuscript preparation, peer review, and publishing standards.',
  },
  {
    label: 'About KA WANI',
    href: '/about/',
    description: 'Academic mission, research history, and disciplinary scope.',
  },
  {
    label: 'Contact Author',
    href: '/contact/',
    description: 'Order print books, arrange library supply, or message the desk.',
  },
];

export function getPaperBySlug(slug: string): Paper | undefined {
  return PAPERS.find((paper) => paper.slug === slug);
}

export function getAnnouncementBySlug(slug: string): Announcement | undefined {
  return ANNOUNCEMENTS.find((item) => item.slug === slug);
}

export function getCurrentIssuePapers(): Paper[] {
  const current = VOLUMES.find((v) => v.isCurrent) || VOLUMES[0];
  return PAPERS.filter((p) => p.volume === current.volume && p.issue === current.issue);
}
