import { Paper, SITE_CONFIG } from '@/src/data/mockData';

export function formatApaCitation(paper: Paper): string {
  const authors = paper.authors.map((a) => a.citationName);
  let authorString = '';
  if (authors.length === 1) {
    authorString = authors[0];
  } else if (authors.length === 2) {
    authorString = `${authors[0]}, & ${authors[1]}`;
  } else {
    authorString = `${authors.slice(0, -1).join(', ')}, & ${authors[authors.length - 1]}`;
  }

  return `${authorString} (${paper.year}). ${paper.title}. ${SITE_CONFIG.journalName}, ${paper.volume}(${paper.issue}), ${paper.pages}. https://doi.org/${paper.doi}`;
}

export function formatBibtexCitation(paper: Paper): string {
  const firstAuthorLast = paper.authors[0]?.citationName.split(',')[0]?.toLowerCase().replace(/[^a-z0-9]/g, '') || 'author';
  const firstWord = paper.slug.split('-')[0] || 'article';
  const citeKey = `${firstAuthorLast}${paper.year}${firstWord}`;
  const authorBib = paper.authors.map((a) => a.citationName.replace(',', '')).join(' and ');

  return `@article{${citeKey},
  title = {${paper.title}},
  author = {${authorBib}},
  journal = {${SITE_CONFIG.journalName}},
  year = {${paper.year}},
  volume = {${paper.volume}},
  number = {${paper.issue}},
  pages = {${paper.firstPage}--${paper.lastPage}},
  doi = {${paper.doi}},
  url = {${SITE_CONFIG.siteUrl}/papers/${paper.slug}/},
  publisher = {Vance Academic Press}
}`;
}
