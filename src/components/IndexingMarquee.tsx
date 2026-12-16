import React from 'react';

interface PlatformLogo {
  name: string;
  href: string;
  renderIcon: () => React.ReactNode;
}

const PLATFORMS: PlatformLogo[] = [
  {
    name: 'Google Scholar',
    href: 'https://scholar.google.com',
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9 shrink-0" aria-hidden="true">
        <path fill="#4285F4" d="M24 6 4 19l20 12 20-12L24 6z" />
        <path fill="#356AC3" d="M4 19v8l20 12 20-12v-8L24 31 4 19z" />
        <circle cx="24" cy="31" r="10" fill="#A0C3FF" />
        <circle cx="24" cy="31" r="6" fill="#4285F4" />
        <path fill="#1E4B9E" d="M40 20v14h3V18l-3 2z" />
      </svg>
    ),
  },
  {
    name: 'Crossref DOI',
    href: 'https://www.crossref.org',
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9 shrink-0" aria-hidden="true">
        <path fill="#EF3340" d="M8 14 26 6v10L8 24V14z" />
        <path fill="#3EB1C8" d="M26 6l14 6v10L26 16V6z" />
        <path fill="#FFC72C" d="M8 24l18 8v10L8 34V24z" />
        <path fill="#4F5858" d="M26 32l14-6v10l-14 6V32z" />
      </svg>
    ),
  },
  {
    name: 'WorldCat OCLC',
    href: 'https://www.worldcat.org',
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9 shrink-0" aria-hidden="true">
        <circle cx="24" cy="24" r="18" fill="#0072CE" />
        <ellipse cx="24" cy="24" rx="9" ry="18" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
        <path stroke="#78BE20" strokeWidth="3" fill="none" d="M7 20h34M7 28h34" />
        <circle cx="24" cy="24" r="18" fill="none" stroke="#004C97" strokeWidth="2" />
      </svg>
    ),
  },
  {
    name: 'ResearchGate',
    href: 'https://www.researchgate.net',
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9 shrink-0" aria-hidden="true">
        <rect x="6" y="6" width="36" height="36" rx="6" fill="#00CCBB" />
        <path
          fill="#FFFFFF"
          d="M15 33V16h7.2c3.5 0 5.6 1.8 5.6 4.7 0 2.2-1.2 3.8-3.4 4.4l4.1 7.9h-3.6l-3.6-7.2h-3.1V33H15zm3.2-9.8h3.7c1.8 0 2.8-.9 2.8-2.4s-1-2.3-2.8-2.3h-3.7v4.7z"
        />
        <text
          x="30"
          y="22"
          fill="#FFFFFF"
          fontSize="10"
          fontWeight="bold"
          fontFamily="sans-serif"
        >
          G
        </text>
      </svg>
    ),
  },
  {
    name: 'Index Copernicus',
    href: 'https://journals.indexcopernicus.com',
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9 shrink-0" aria-hidden="true">
        <circle cx="24" cy="24" r="18" fill="#1E3A8A" />
        <circle cx="24" cy="24" r="13" fill="none" stroke="#D97706" strokeWidth="2.5" />
        <path
          fill="#FBBF24"
          d="M17 17h3.2v14H17V17zm13.4 2.5a6.5 6.5 0 1 0 0 9l-2.1-2.1a3.6 3.6 0 1 1 0-4.8l2.1-2.1z"
        />
      </svg>
    ),
  },
  {
    name: 'DOAJ',
    href: 'https://doaj.org',
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9 shrink-0" aria-hidden="true">
        <circle cx="24" cy="24" r="18" fill="#F97316" />
        <path
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="3.2"
          strokeLinecap="round"
          d="M18 22v-4a6 6 0 0 1 12 0"
        />
        <rect x="15" y="22" width="18" height="13" rx="3" fill="#FFFFFF" />
        <circle cx="24" cy="28.5" r="2.5" fill="#F97316" />
      </svg>
    ),
  },
  {
    name: 'Highwire Press · JATS XML',
    href: 'https://www.highwirepress.com',
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9 shrink-0" aria-hidden="true">
        <rect x="6" y="8" width="36" height="32" rx="6" fill="#B91C1C" />
        <path
          fill="none"
          stroke="#FDE68A"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M17 18l-6 6 6 6M31 18l6 6-6 6M26 15l-4 18"
        />
      </svg>
    ),
  },
];

export default function IndexingMarquee() {
  const repeatedPlatforms = [...PLATFORMS, ...PLATFORMS];

  return (
    <section
      aria-label="Indexing, Archiving & Discovery Standards"
      className="bg-primary-50 border-b border-background-300 h-[200px] flex flex-col justify-center overflow-hidden shadow-xs"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mb-3">
        <h2 className="text-sm font-bold text-text-700 text-center">
          Publisher &amp; Indexing Platforms
        </h2>
      </div>

      <div className="marquee-wrapper relative max-w-full overflow-hidden">
        <div className="animate-marquee items-center gap-6 sm:gap-8 px-6">
          {repeatedPlatforms.map((platform, idx) => (
            <a
              key={`${platform.name}-${idx}`}
              href={platform.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3.5 px-5 py-3.5 rounded-lg bg-background-50 border border-background-300 shadow-sm hover:shadow-md hover:-translate-y-0.5 hover:border-primary-500 transition-all duration-200 shrink-0"
            >
              {platform.renderIcon()}
              <span className="text-base font-bold text-text-950 whitespace-nowrap">
                {platform.name}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
