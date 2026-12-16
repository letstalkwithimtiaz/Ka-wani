'use client';

import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import { Search, SlidersHorizontal, RotateCcw, BookOpen } from 'lucide-react';
import { ArticleType, Paper, PAPERS, VOLUMES } from '@/src/data/mockData';
import PaperCard from '@/src/components/PaperCard';
import CitationModal from '@/src/components/CitationModal';

type TypeFilter = 'All' | ArticleType;
type SortOrder = 'newest' | 'views' | 'downloads';

export default function JournalsExplorerClient() {
  const searchParams = useSearchParams();
  const urlQuery = searchParams.get('q') || '';
  const [prevUrlQuery, setPrevUrlQuery] = useState(urlQuery);
  const [query, setQuery] = useState(urlQuery);
  const [selectedVolumeId, setSelectedVolumeId] = useState<string>('all');
  const [articleType, setArticleType] = useState<TypeFilter>('All');
  const [sortBy, setSortBy] = useState<SortOrder>('newest');
  const [citationPaper, setCitationPaper] = useState<Paper | null>(null);

  if (urlQuery !== prevUrlQuery) {
    setPrevUrlQuery(urlQuery);
    setQuery(urlQuery);
  }

  const filteredPapers = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    const matches = PAPERS.filter((paper) => {
      if (selectedVolumeId !== 'all') {
        const volObj = VOLUMES.find((v) => v.id === selectedVolumeId);
        if (volObj && (paper.volume !== volObj.volume || paper.issue !== volObj.issue)) {
          return false;
        }
      }

      if (articleType !== 'All' && paper.articleType !== articleType) {
        return false;
      }

      if (!normalized) return true;

      const haystack = [
        paper.title,
        paper.abstract,
        paper.doi,
        ...paper.keywords,
        ...paper.authors.map((a) => `${a.name} ${a.affiliation}`),
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(normalized);
    });

    return [...matches].sort((a, b) => {
      if (sortBy === 'views') return b.abstractViews - a.abstractViews;
      if (sortBy === 'downloads') return b.pdfDownloads - a.pdfDownloads;
      return b.publishedDate.localeCompare(a.publishedDate);
    });
  }, [query, selectedVolumeId, articleType, sortBy]);

  const activeVolume = VOLUMES.find((v) => v.id === selectedVolumeId);

  const resetFilters = () => {
    setQuery('');
    setSelectedVolumeId('all');
    setArticleType('All');
    setSortBy('newest');
  };

  return (
    <div className="space-y-8">
      {/* Volume Shelf Selector */}
      <section aria-labelledby="volumes-heading" className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 id="volumes-heading" className="font-serif text-lg font-bold text-text-900">
            Browse Volumes &amp; Issues
          </h2>
          {selectedVolumeId !== 'all' && (
            <button
              type="button"
              onClick={() => setSelectedVolumeId('all')}
              className="text-xs font-medium text-accent-800 hover:text-primary-900 cursor-pointer"
            >
              Show All Issues
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {VOLUMES.map((vol) => {
            const count = PAPERS.filter(
              (p) => p.volume === vol.volume && p.issue === vol.issue
            ).length;
            const selected = selectedVolumeId === vol.id;

            return (
              <button
                key={vol.id}
                type="button"
                onClick={() =>
                  setSelectedVolumeId((prev) => (prev === vol.id ? 'all' : vol.id))
                }
                className={`text-left p-4 rounded-lg border transition-colors cursor-pointer ${
                  selected
                    ? 'bg-primary-900 border-primary-900 text-primary-50'
                    : 'bg-primary-50 border-background-200 hover:border-primary-600/60 text-text-950'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs mb-1">
                  <span
                    className={`font-mono font-semibold tabular-nums ${
                      selected ? 'text-accent-300' : 'text-accent-800'
                    }`}
                  >
                    Vol. {vol.volume}, No. {vol.issue}
                  </span>
                  <span className={`tabular-nums ${selected ? 'text-primary-100' : 'text-text-700'}`}>
                    {vol.year}
                  </span>
                </div>
                <p
                  className={`text-base font-bold leading-snug ${
                    selected ? 'text-primary-50' : 'text-text-900'
                  }`}
                >
                  {vol.season}
                </p>
                <p
                  className={`text-xs mt-1.5 tabular-nums ${
                    selected ? 'text-primary-100' : 'text-text-700'
                  }`}
                >
                  {count} Published {count === 1 ? 'Paper' : 'Papers'}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Search & Filter Toolbar */}
      <section
        aria-label="Search and filter articles"
        className="bg-primary-50 border border-background-200 rounded-lg p-4 sm:p-5 space-y-4"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-5 relative min-w-0">
            <Search
              className="w-4 h-4 text-text-700 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by title, author, keyword, or DOI..."
              aria-label="Search published articles"
              className="w-full h-11 pl-10 pr-4 rounded-md bg-background-50 border border-background-300 text-base text-text-950 placeholder:text-text-700/60"
            />
          </div>

          <div className="lg:col-span-4 min-w-0 flex flex-wrap sm:flex-nowrap items-center gap-1 p-1 bg-background-50 border border-background-200 rounded-md">
            {(['All', 'Research Article', 'Review Article'] as TypeFilter[]).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setArticleType(type)}
                className={`flex-1 px-2.5 py-1.5 text-xs font-bold rounded transition-colors whitespace-nowrap cursor-pointer ${
                  articleType === type
                    ? 'bg-primary-500 text-text-950'
                    : 'text-text-800 hover:text-text-950'
                }`}
              >
                {type === 'All' ? 'All Types' : type === 'Research Article' ? 'Research' : 'Reviews'}
              </button>
            ))}
          </div>

          <div className="lg:col-span-3 min-w-0 flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-text-700 shrink-0" aria-hidden="true" />
            <label htmlFor="sort-papers" className="sr-only">
              Sort papers
            </label>
            <select
              id="sort-papers"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOrder)}
              className="w-full min-w-0 h-11 px-3 rounded-md bg-background-50 border border-background-300 text-base text-text-950"
            >
              <option value="newest">Sort: Newest Published</option>
              <option value="views">Sort: Most Viewed</option>
              <option value="downloads">Sort: Most Downloaded</option>
            </select>
          </div>
        </div>

        {activeVolume && (
          <div className="pt-3 border-t border-background-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-13 rounded overflow-hidden border border-background-200 shrink-0">
                <Image
                  src={activeVolume.coverImage}
                  alt={`Volume ${activeVolume.volume} Cover`}
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <p className="text-base font-bold text-text-900">
                  Volume {activeVolume.volume}, Issue {activeVolume.issue} ({activeVolume.season})
                </p>
                <p className="text-xs text-text-700">{activeVolume.specialTheme}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSelectedVolumeId('all')}
              className="text-xs font-medium text-accent-800 hover:text-primary-900 whitespace-nowrap cursor-pointer"
            >
              Clear Issue Filter
            </button>
          </div>
        )}
      </section>

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs text-text-700">
        <p className="tabular-nums">
          Showing <span className="font-semibold text-text-900">{filteredPapers.length}</span> of{' '}
          {PAPERS.length} peer-reviewed publications
        </p>
        {(query || selectedVolumeId !== 'all' || articleType !== 'All') && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-accent-800 hover:text-primary-900 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset Filters</span>
          </button>
        )}
      </div>

      {/* Results List */}
      {filteredPapers.length > 0 ? (
        <div className="space-y-4">
          {filteredPapers.map((paper) => (
            <PaperCard key={paper.slug} paper={paper} onCite={setCitationPaper} />
          ))}
        </div>
      ) : (
        <div className="bg-primary-50 border border-background-200 rounded-lg p-12 text-center space-y-3">
          <BookOpen className="w-8 h-8 text-primary-700 mx-auto" aria-hidden="true" />
          <h3 className="font-serif text-lg font-bold text-text-900">
            No Matching Manuscripts Found
          </h3>
          <p className="text-base text-text-700 max-w-md mx-auto">
            No published articles matched your search criteria across Volumes 4–6. Try broadening your keyword or clearing active issue filters.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="btn-base bg-accent-700 hover:bg-accent-800 text-background-50"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Show All Publications</span>
          </button>
        </div>
      )}

      <CitationModal paper={citationPaper} onClose={() => setCitationPaper(null)} />
    </div>
  );
}
