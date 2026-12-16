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
  category: string;
  readTime: string;
  authorDesk: string;
  title: string;
  summary: string;
  details: string[];
  highlights: { label: string; value: string }[];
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
  journalName: 'Khursheed Wani Journal',
  journalSeries: 'Annals of Integrative Biology & Life Sciences',
  shortTitle: 'Khursheed Wani Journal',
  portalTitle: 'Khursheed Wani Journal · Biological Research & Publishing Portal',
  tagline: 'Peer-Reviewed Open-Access Scholarship in Molecular, Cellular & Ecological Life Sciences',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://profbioresearch.com',
  editorialEmail: 'editor@profbioresearch.com',
  submissionsEmail: 'submissions@profbioresearch.com',
  issnPrint: 'ISSN: 3008-XXXX (Print)',
  issnOnline: 'e-ISSN: 3008-XXXY (Online)',
  issnCompact: 'ISSN: 3008-XXXX',
  publisher: 'Khursheed Wani Academic Press · Biological Research Division',
  officeAddress: 'Institute of Molecular & Integrative Biology, King’s Buildings Campus, Edinburgh EH9 3BF, United Kingdom',
  copyrightNotice: '© 2026 Khursheed Wani Journal. Content licensed under CC BY 4.0.',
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
    category: 'Monograph Release',
    readTime: '4 min read',
    authorDesk: 'Editorial & Book Distribution Desk',
    title: 'Signed Hardcover Copies of Rhizobacteria: Symbiotic Root Signaling Now Available',
    summary:
      'Individual readers, university libraries, and research laboratories may now request signed hardcover or paperback editions directly through the author desk.',
    details: [
      'First-edition hardcover copies (342 pages, ISBN 978-1-915482-14-3) are shipped directly from our Edinburgh publishing desk upon confirmation. Each binding is sewn on archival acid-free paper designed for heavy laboratory and reference library use.',
      'The monograph examines root exudate chemotaxis, rhizobial nodulation factors, auxin–cytokinin signaling pathways, and field-scale inoculant stability across variable temperate soil moisture regimes.',
      'Institutional purchase orders, departmental reading-list sets (5+ copies), and international tracked courier shipping quotes are arranged promptly via the contact form or direct editorial email.',
      'Every direct order during the inaugural winter dispatch includes a printed errata bookmark, full taxonomic index leaflet, and optional personal inscription.',
    ],
    highlights: [
      { label: 'ISBN-13', value: '978-1-915482-14-3' },
      { label: 'Extent & Binding', value: '342 Pages · Hardcover & Paperback' },
      { label: 'Direct Price', value: '£48 / $62 (excl. courier)' },
      { label: 'Fulfillment', value: 'Direct Dispatch from Edinburgh' },
    ],
    actionLabel: 'Contact Author to Order',
    actionHref: '/contact/?book=Rhizobacteria%3A%20Symbiotic%20Root%20Signaling%20%26%20Plant%20Growth',
  },
  {
    id: 'ann-2',
    slug: 'wani-inventum-live-ojs-journal-portal',
    date: '28 November 2026',
    category: 'Journal Portal',
    readTime: '3 min read',
    authorDesk: 'Khursheed Wani Journal · OJS Team',
    title: 'Wani Inventum Latest Issues Live on Connected OJS Journal Platform',
    summary:
      'All latest journal issues, announcements, and open-access archives can now be accessed directly through the linked OJS journal system.',
    details: [
      'Visitors can navigate straight from the Journals directory to read full current issues, back-issue archives, and editorial announcements hosted on Open Journal Systems (OJS).',
      'All published research articles and review syntheses remain immediately open access without subscription paywalls or reader registration walls, supporting transparent scholarly reuse and institutional cataloging.',
      'Authors preparing manuscripts or tracking active submissions can also reach the OJS editorial desk directly from the journal portal links provided across our site.',
      'Metadata records on the connected OJS instance support standardized bibliographic citation export and persistent archival indexing.',
    ],
    highlights: [
      { label: 'Platform', value: 'Open Journal Systems (OJS)' },
      { label: 'Publication Series', value: 'Wani Inventum' },
      { label: 'Access Model', value: 'Open Access (No Reader Paywall)' },
      { label: 'Archives', value: 'Current & Historical Issues Live' },
    ],
    actionLabel: 'Open Live OJS Journal',
    actionHref: 'https://playful-darkgreen-turkey-58.hostingersite.com/index.php/alifbookstore/index',
  },
  {
    id: 'ann-3',
    slug: 'ethnomedicinal-flora-field-atlas-second-printing',
    date: '14 November 2026',
    category: 'Second Printing',
    readTime: '4 min read',
    authorDesk: 'Natural History & Field Atlas Desk',
    title: 'Second Printing Released for Ethnomedicinal Flora & Phytochemical Bioactivity',
    summary:
      'Following strong interest from botany departments and natural-history collectors, the illustrated field atlas returns to stock in linen hardcover.',
    details: [
      'The 296-page volume pairs full-plate herbarium illustrations and leaf-venation morphometric keys with comparative LC-MS secondary metabolite profiles prepared over six years of field research.',
      'This second printing incorporates updated vernacular nomenclature tables, expanded phytochemical cross-references for phenolic glycosides and monoterpenes, and reinforced cloth boards.',
      'Botany instructors, pharmacognosy researchers, and specialist collectors may reserve individual or classroom sets through the Contact page by specifying destination country and preferred shipping speed.',
      'Complimentary high-resolution specimen errata sheets are available on request for holders of the 2025 first printing.',
    ],
    highlights: [
      { label: 'ISBN-13', value: '978-1-915482-08-2' },
      { label: 'Extent & Plates', value: '296 Pages · Full Botanical Plates' },
      { label: 'Binding', value: 'Illustrated Linen Hardcover' },
      { label: 'Direct Price', value: '£42 / $55' },
    ],
    actionLabel: 'Inquire About This Book',
    actionHref: '/contact/?book=Ethnomedicinal%20Flora%20%26%20Phytochemical%20Bioactivity',
  },
  {
    id: 'ann-4',
    slug: 'university-library-bulk-acquisitions-2027',
    date: '02 November 2026',
    category: 'Library & Course Orders',
    readTime: '3 min read',
    authorDesk: 'Institutional Supply Office',
    title: 'Institutional & Library Acquisition Pricing for 2027 Course Adoption',
    summary:
      'Faculty coordinators and academic librarians can request inspection copies and multi-volume invoice quotations directly from the editorial desk.',
    details: [
      'Course instructors evaluating Khursheed Wani Journal monographs for 2027 graduate seminars in plant physiology, soil ecology, or taxonomic botany qualify for complimentary desk inspection copies.',
      'Departmental acquisitions teams ordering five or more copies of any single title receive tiered institutional discounts along with official PDF pro-forma invoices compatible with university procurement systems.',
      'Consolidated pallet and tracked courier shipments can be scheduled prior to semester start dates across the United Kingdom, Europe, North America, and Asia-Pacific.',
      'Write directly to editor@profbioresearch.com or submit a Library Bulk request on the Contact page specifying course name, ISBNs, and estimated student enrollment.',
    ],
    highlights: [
      { label: 'Eligibility', value: 'University Libraries & Faculty Seminars' },
      { label: 'Minimum Bulk Tier', value: '5+ Copies per Title' },
      { label: 'Invoicing', value: 'Official Pro-Forma & PO Accepted' },
      { label: 'Lead Time', value: '2–3 Weeks International Delivery' },
    ],
    actionLabel: 'Request Library Quote',
    actionHref: '/contact/',
  },
  {
    id: 'ann-5',
    slug: 'wetlands-edited-volume-contributor-acknowledgements',
    date: '19 October 2026',
    category: 'Edited Collection',
    readTime: '4 min read',
    authorDesk: 'Ecology & Conservation Editorial Office',
    title: 'Wetlands: Biodiversity, Monitoring & Adaptive Management — Print Edition Notice',
    summary:
      'Print distribution and chapter availability notice for the 418-page international edited collection covering freshwater and coastal restoration.',
    details: [
      'Edited in collaboration with twenty-two field ecologists, this volume documents practical macrophyte zonation protocols, diatom bioindicators, eDNA metabarcoding workflows, and estuarine blue-carbon accounting.',
      'Contributors and participating field stations receive priority print allocation, while institutional reference libraries and environmental agencies can order cloth hardcover editions directly.',
      'Chapters cover both temperate peatland methane flux benchmarks and tropical mangrove sediment stabilization case studies across four continents.',
      'Reach out through the Contact page with your book title and shipping details to confirm current stock availability.',
    ],
    highlights: [
      { label: 'ISBN-13', value: '978-1-915482-19-8' },
      { label: 'Extent', value: '418 Pages · Cloth Hardcover' },
      { label: 'Contributors', value: '22 International Field Ecologists' },
      { label: 'Direct Price', value: '£54 / $69' },
    ],
    actionLabel: 'Order Print Edition',
    actionHref: '/contact/?book=Wetlands%3A%20Biodiversity%2C%20Monitoring%20%26%20Adaptive%20Management',
  },
  {
    id: 'ann-6',
    slug: 'edinburgh-autumn-colloquium-author-lectures',
    date: '04 October 2026',
    category: 'Lectures & Seminars',
    readTime: '3 min read',
    authorDesk: 'Academic Outreach & Events',
    title: 'Autumn Lecture Schedule & Visiting Academic Seminars in Edinburgh',
    summary:
      'Dates for upcoming faculty colloquia, book-signing talks, and doctoral workshops hosted at King’s Buildings Campus.',
    details: [
      'Khursheed Wani Journal editorial leadership welcomes invitations for university keynote lectures, monograph colloquia, and doctoral research methodology workshops across the 2026–2027 academic calendar.',
      'Sessions examine chromatin-linked stress memory in temperate cereals, reproducible plant phenotyping pipelines, and open-access academic publishing standards.',
      'Visiting faculty and postgraduate cohorts attending in Edinburgh may request signed copies of current monographs in advance of seminar dates.',
      'Please contact the editorial office at least four weeks prior to proposed speaking or workshop dates.',
    ],
    highlights: [
      { label: 'Primary Venue', value: 'King’s Buildings Campus, Edinburgh' },
      { label: 'Calendar Window', value: '2026–2027 Academic Sessions' },
      { label: 'Formats', value: 'Keynotes, Seminars & Doctoral Workshops' },
      { label: 'Advance Notice', value: 'Minimum 4 Weeks Requested' },
    ],
    actionLabel: 'Invite or Contact Author',
    actionHref: '/contact/',
  },
  {
    id: 'ann-7',
    slug: 'cellular-resilience-vol6-compendium-preorders',
    date: '22 September 2026',
    category: 'Archival Compendium',
    readTime: '3 min read',
    authorDesk: 'Khursheed Wani Academic Press',
    title: 'Archival Hardbound Orders Open for Cellular Resilience & Epigenetic Memory',
    summary:
      'Collected peer-reviewed studies in plant and organelle genomics are now bound in a 318-page linen reference edition.',
    details: [
      'This archival hardbound compendium brings together flagship studies on aquaporin phosphorylation, multiplex prime editing in polyploid crops, mitochondrial respirasome cryo-tomography, and single-cell mycorrhizal atlases.',
      'Designed as a permanent departmental reference work, the Volume 6 compendium preserves complete high-resolution microscopy plates and structured summary tables in print.',
      'Individual researchers and institutional serials librarians can place direct acquisition requests via the Contact page.',
      'Digital open-access versions of individual chapters remain freely discoverable through our connected journal archive.',
    ],
    highlights: [
      { label: 'ISBN-13', value: '978-1-915482-22-8' },
      { label: 'Extent', value: '318 Pages · Archival Hardbound' },
      { label: 'Series', value: 'Volume 6 Annual Compendium' },
      { label: 'Direct Price', value: '£45 / $58' },
    ],
    actionLabel: 'Request Archival Copy',
    actionHref: '/contact/?book=Cellular%20Resilience%20%26%20Epigenetic%20Memory%20(Vol.%206%20Compendium)',
  },
  {
    id: 'ann-8',
    slug: 'international-courier-dispatch-academic-editions',
    date: '09 September 2026',
    category: 'Distribution Update',
    readTime: '3 min read',
    authorDesk: 'Fulfillment & Logistics Desk',
    title: 'Worldwide Tracked Courier Dispatch Added for Direct Author Book Orders',
    summary:
      'Readers across Europe, North America, Asia-Pacific, and the Middle East can now request consolidated tracked shipping on all print titles.',
    details: [
      'All hardcover monographs and illustrated botanical atlases are individually wrapped in moisture-resistant archival sleeves and corner-protected boxes before leaving Edinburgh.',
      'Tracked courier options now cover standard air-parcel and express academic institutional delivery with customs-ready bibliographic invoice documentation included inside every parcel.',
      'Multi-book orders placed in a single inquiry qualify for combined single-parcel freight calculation to reduce per-volume shipping costs.',
      'Include your full postal address and telephone number in your order inquiry to receive an accurate courier quotation.',
    ],
    highlights: [
      { label: 'Dispatch Origin', value: 'Edinburgh, United Kingdom' },
      { label: 'Coverage', value: 'UK, EU, North America, APAC & MENA' },
      { label: 'Tracking', value: 'End-to-End Insured Courier Waybill' },
      { label: 'Packaging', value: 'Archival Moisture-Sealed Board' },
    ],
    actionLabel: 'Arrange Book Dispatch',
    actionHref: '/contact/',
  },
  {
    id: 'ann-9',
    slug: 'author-guidelines-2026-revised-monograph-format',
    date: '26 August 2026',
    category: 'Editorial Policy',
    readTime: '4 min read',
    authorDesk: 'Editorial Standards Committee',
    title: 'Updated Formatting & Citation Notes for Edited Volume Contributors',
    summary:
      'Chapter contributors and guest co-editors can consult revised reference formatting and figure resolution checklists.',
    details: [
      'Updated contributor guidelines standardize binomial botanical nomenclature checks, voucher herbarium specimen identifiers, and 600-dpi figure plate specifications for print monographs.',
      'All submitted manuscripts undergo rigorous double-blind evaluation alongside transparent COPE publication ethics and FAIR data availability statements.',
      'Authors preparing chapters or journal submissions can inspect step-by-step formatting tabs and download specimen IMRaD templates directly on our Author Guidelines page.',
      'Questions regarding custom multi-plate taxonomy figures or dataset repositories may be directed to submissions@profbioresearch.com.',
    ],
    highlights: [
      { label: 'Edition Standard', value: '2026 Monograph & Journal Guide' },
      { label: 'Review Model', value: 'Double-Blind Peer Review' },
      { label: 'Figure Spec', value: 'Minimum 300–600 DPI Archival' },
      { label: 'Ethics Framework', value: 'COPE & FAIR Compliant' },
    ],
    actionLabel: 'Read Author Guidelines',
    actionHref: '/author-guidelines/',
  },
  {
    id: 'ann-10',
    slug: 'botanical-microscopy-plate-archive-released',
    date: '11 August 2026',
    category: 'Reference Plates',
    readTime: '3 min read',
    authorDesk: 'Microscopy & Herbarium Archive',
    title: 'Botanical Venation & Microscopy Specimen Plates Included in Current Editions',
    summary:
      'Newly photographed herbarium and optical microscopy reference plates accompany the 2026 monograph series.',
    details: [
      'Each specimen plate documents leaf venation morphology, stomatal density benchmarks, and vascular staining contrasts curated for graduate plant physiology and comparative anatomy seminars.',
      'Printed plates utilize high-density satin archival ink formulations calibrated for accurate botanical color fidelity under laboratory illumination.',
      'Departmental educators wishing to reproduce select microscopy plates in printed course packs may request non-commercial academic permission directly through our Contact desk.',
      'Original voucher citations and magnification scales appear beneath every published figure.',
    ],
    highlights: [
      { label: 'Collection', value: '2026 Botanical & Microscopy Series' },
      { label: 'Print Quality', value: 'Calibrated Archival Color Plates' },
      { label: 'Teaching Use', value: 'Academic Permissions Available' },
      { label: 'Licensing', value: 'CC BY 4.0 (Journal Figures)' },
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
  slug: string;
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
    slug: 'rhizobacteria-symbiotic-root-signaling-plant-growth',
    imprint: 'Khursheed Wani Monographs',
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
    slug: 'wetlands-biodiversity-monitoring-adaptive-management',
    imprint: 'Khursheed Wani Edited Series',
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
    slug: 'ethnomedicinal-flora-phytochemical-bioactivity',
    imprint: 'Khursheed Wani Natural History',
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
    slug: 'cellular-resilience-epigenetic-memory-vol-6-compendium',
    imprint: 'Khursheed Wani Annual Compendium',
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
      'Hardbound archival compendium of Khursheed Wani Journal Volume 6 featuring chromatin stress memory, polyploid prime editing, and mitochondrial respirasome cryo-tomography.',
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
    primaryHref: OJS_EXTERNAL_URL,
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

export interface ServiceDetailItem {
  slug: string;
  number: string;
  title: string;
  description: string;
  paragraphs?: string[];
  bullets?: string[];
}

export const SERVICES_INTRO_CONTENT = {
  headline: 'Good editing leads to a great manuscript',
  reachOutPrompt:
    'Do you need help preparing or improving your manuscript for submission to a journal or a book?',
  reachOutLinkText: 'Click here to reach us.',
  leadParagraphs: [
    'World Biologica offers a full range of pre-submission manuscript preparation services to help you maximize the impact of your research and improve the quality of your manuscript. Our list of services includes English language editing, translation with editing, manuscript formatting, plagiarism check and removal, as well as technical review.',
    'A research paper editing, particularly PhD thesis editing will be better off when done by experts of the field who have a command over the language. World Biologica does just that for scientific paper editing, we employ experts in the field, who are either native English speakers or have studied in mainland Europe or the US. Any academic paper editing process must go through multiple revisions while maintaining the crux of the content within.',
    'Our publishing/editing consultancy can lend a hand, share our ideas and add our expertise to yours. Whatever you need to help you through your ever-growing to-do list, identify the next great thing, or forge a new frontier.',
    'World Biologica is a full-service publishing consultancy offering a broad range of solutions in scholarly publishing. Our goal from the start has been to develop the expertise needed to serve most if not all of our clients’ needs in one shop; to ensure that every deliverable is custom, targeted, and actionable and our recommendations are authoritative and evidence-based; and absolutely to provide you with highly personalized and professional attention every step along the way.',
  ],
  packageBanner: 'Editing, Proofreading and Formatting – All included in a single fee!',
  closingPrompt:
    'Do you need assistance in writing a manuscript for publication in a journal or book? Fill the form below and one of our experts will get in touch with you soon.',
};

export const WHAT_WE_OFFER: ServiceDetailItem[] = [
  {
    slug: 'proofreading-and-editing',
    number: '01.',
    title: 'Proofreading along with editing for a flawless document',
    description:
      'Your document is professionally edited and proofread by language specialists who are native speakers of English. Our editors have knowledge of a variety of professional and academic fields, and are qualified to expertly refine your particular type of document. We will ensure your work is free from all English language errors (in grammar, punctuation, spelling, and typography) and has an improved style, clarity, sentence structure, and coherence.',
    paragraphs: [
      'Your document is professionally edited and proofread by language specialists who are native speakers of English. Our editors have knowledge of a variety of professional and academic fields, and are qualified to expertly refine your particular type of document. We will ensure your work is free from all English language errors (in grammar, punctuation, spelling, and typography) and has an improved style, clarity, sentence structure, and coherence.',
    ],
  },
  {
    slug: 'how-it-works',
    number: '02.',
    title: 'How it Works',
    description:
      'Experts and professionals selected according to your field of study, with native-speaker editing, 365-day free re-editing support, customized cover letters, and reference formatting.',
    bullets: [
      'Experts and professionals selected according to your field of study.',
      'Free re-edit or money back in case of rejection based on language.',
      'Editing by native speakers',
      'High-speed turnaround',
      'Free re-editing support for 365 days',
      'Focus on logic, structure and the flow of content',
      'Manuscript formatting as per journal/book requirements',
      'References are edited',
      'Reference check for consistency, completeness and structure',
      'Cover Letter customized for journal submission',
      'Detailed language check: spelling, grammar, sentence structures and terminology',
      'Make your manuscript sound more professional',
    ],
  },
  {
    slug: 'figure-services',
    number: '03.',
    title: 'Figure Services',
    description:
      'Our Figure Formatting service generates publication-ready figures that conform to your chosen journal’s/publisher’s specifications based on your images, graphs, and diagrams. This includes changes to file type, resolution, color space, font, scale, line weights, and layout (to improve readability and professional appearance). After your figures have been formatted, you can ask an unlimited number of questions about the work we have completed. Our team also ensures to deliver you the copyright-free and original illustrations.',
    paragraphs: [
      'Our Figure Formatting service generates publication-ready figures that conform to your chosen journal’s/publisher’s specifications based on your images, graphs, and diagrams. This includes changes to file type, resolution, color space, font, scale, line weights, and layout (to improve readability and professional appearance). After your figures have been formatted, you can ask an unlimited number of questions about the work we have completed. Our team also ensures to deliver you the copyright-free and original illustrations.',
    ],
  },
  {
    slug: 'table-services',
    number: '04.',
    title: 'Table Services',
    description:
      'Our Tables service helps you present your data clearly with properly formatted tables that adhere to your target journal’s/publisher’s guidelines. Let our team of scientifically-trained illustrators adjust the layout, font, spacing, borders, and shading of your tables to accurately and efficiently communicate your results.',
    paragraphs: [
      'Our Tables service helps you present your data clearly with properly formatted tables that adhere to your target journal’s/publisher’s guidelines. Let our team of scientifically-trained illustrators adjust the layout, font, spacing, borders, and shading of your tables to accurately and efficiently communicate your results.',
    ],
  },
  {
    slug: 'similarity-review-report',
    number: '05.',
    title: 'Similarity Review Report',
    description:
      'We use Turnitin software to help you identify passages in your manuscript that could be flagged by journals for accidental plagiarism and strive to remove the entire similarity index with 0% plagiarism (T&C applied).',
    paragraphs: [
      'Have you properly acknowledged and cited other authors’ work in your manuscript? It can be hard to keep track, but failure to do so is viewed by journals as unethical and often leads to rejection. Using our Plagiarism Check Services is a great way to avoid accidental plagiarism.',
      'We use Turnitin software to help you identify passages in your manuscript that could be flagged by journals for accidental plagiarism. You will receive a Turnitin assessment and a report that will guide you in making it clear in your manuscript where you are building on the work of others. Moreover, our team strives to remove the entire similarity index and deliver you the original content with 0% plagiarism (T&C applied).',
    ],
  },
];

export const IMPORTANT_LINKS = [
  {
    label: 'Journal',
    href: 'https://playful-darkgreen-turkey-58.hostingersite.com/index.php/alifbookstore/index',
    description: 'Read Wani Inventum issues live on Open Journal Systems.',
    external: true,
  },
  {
    label: 'Services',
    href: '/services/',
    description: 'Detailed guide to book orders, library supply, and publishing services.',
  },
  {
    label: 'Books',
    href: '/books/',
    description: 'Browse published monographs, edited volumes, and field atlases.',
  },
  {
    label: 'What Is New',
    href: '/news/',
    description: 'Latest publishing notices, book releases, and announcements.',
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
    label: 'About',
    href: '/about/',
    description: 'Academic mission, research history, and disciplinary scope.',
  },
  {
    label: 'Contact',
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

export function getBookBySlug(slug: string): BookItem | undefined {
  return BOOKS_CATALOG.find((book) => book.slug === slug);
}

export function getCurrentIssuePapers(): Paper[] {
  const current = VOLUMES.find((v) => v.isCurrent) || VOLUMES[0];
  return PAPERS.filter((p) => p.volume === current.volume && p.issue === current.issue);
}
