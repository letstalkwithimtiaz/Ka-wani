import type { Metadata } from 'next';
import Image from 'next/image';
import { ExternalLink, Globe, Mail, Award } from 'lucide-react';
import { EDITORIAL_BOARD, PROFESSOR_PROFILE, SITE_CONFIG } from '@/src/data/mockData';
import Breadcrumb from '@/src/components/Breadcrumb';

export const metadata: Metadata = {
  title: 'Editorial Board & Leadership',
  description: `Meet Editor-in-Chief ${PROFESSOR_PROFILE.name} and the international Editorial Board of ${SITE_CONFIG.journalName}.`,
  alternates: {
    canonical: '/editorial-board/',
  },
  openGraph: {
    title: `Editorial Board | ${SITE_CONFIG.journalName}`,
    description:
      'Editorial leadership, Senior Associate Editors, and International Advisory Board spanning global life-sciences universities.',
  },
};

export default function EditorialBoardPage() {
  const associateAndBoard = EDITORIAL_BOARD.filter((m) => m.role !== 'Editor-in-Chief');

  return (
    <>
      <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Editorial Board' }]} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-12">

      <header className="pb-6 border-b border-background-200 space-y-2">
        <h1 className="text-3xl sm:text-4xl font-bold text-text-900">
          Editorial Board
        </h1>
        <p className="text-base text-text-800 max-w-3xl leading-relaxed">
          Manuscript evaluation and monograph curation across <strong>{SITE_CONFIG.journalName}</strong> is overseen by practicing laboratory investigators and chair professors.
        </p>
      </header>

      <section aria-labelledby="eic-heading" className="space-y-4">
        <h2 id="eic-heading" className="font-serif text-2xl font-bold text-text-900">
          Editor-in-Chief
        </h2>

        <div className="bg-primary-50 border border-background-300 rounded-lg overflow-hidden shadow-md">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-4 relative min-h-[280px] sm:min-h-[320px] bg-background-50 border-b lg:border-b-0 lg:border-r border-background-200">
              <Image
                src={PROFESSOR_PROFILE.portrait}
                alt={`Portrait of ${PROFESSOR_PROFILE.name} in the University of Edinburgh biological sciences library`}
                fill
                className="object-cover object-top"
              />
            </div>

            <div className="lg:col-span-8 min-w-0 p-5 sm:p-8 space-y-5 flex flex-col justify-between">
              <div className="space-y-3 min-w-0">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                  <span className="font-semibold text-accent-800">{PROFESSOR_PROFILE.role}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-text-700">{PROFESSOR_PROFILE.location}</span>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-text-900">
                    {PROFESSOR_PROFILE.name}
                  </h3>
                  <p className="text-base font-bold text-primary-700 mt-0.5">
                    {PROFESSOR_PROFILE.chair} · {PROFESSOR_PROFILE.department},{' '}
                    {PROFESSOR_PROFILE.institution}
                  </p>
                </div>

                <p className="text-base text-text-950 leading-relaxed">
                  {PROFESSOR_PROFILE.bio}
                </p>

                <div className="pt-1">
                  <p className="text-xs font-semibold text-text-900 mb-2">
                    Primary Research Interests
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-text-900">
                    {PROFESSOR_PROFILE.researchInterests.map((interest) => (
                      <li
                        key={interest}
                        className="px-3 py-2 rounded-md bg-background-50 border border-background-200"
                      >
                        {interest}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-background-200 flex flex-wrap items-center gap-3">
                <a
                  href={PROFESSOR_PROFILE.orcidUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-base bg-accent-700 hover:bg-accent-800 text-background-50"
                >
                  <Award className="w-4 h-4 text-primary-300 shrink-0" aria-hidden="true" />
                  <span>ORCID: {PROFESSOR_PROFILE.orcid}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={PROFESSOR_PROFILE.googleScholarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-base border border-background-300 bg-background-100 hover:bg-secondary-100 text-text-950"
                >
                  <span>Google Scholar Profile</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={`mailto:${PROFESSOR_PROFILE.email}`}
                  className="btn-base border border-background-300 bg-primary-50 hover:bg-primary-100 text-text-950 max-w-full"
                >
                  <Mail className="w-4 h-4 text-accent-800 shrink-0" aria-hidden="true" />
                  <span className="truncate">{PROFESSOR_PROFILE.email}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="board-members-heading" className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <h2 id="board-members-heading" className="font-serif text-2xl font-bold text-text-900">
            Associate Editors &amp; International Advisory Board
          </h2>
          <span className="text-xs font-mono text-text-700 tabular-nums">
            {associateAndBoard.length} International Members
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {associateAndBoard.map((member) => (
            <article
              key={member.id}
              className="bg-primary-50 border border-background-300 rounded-lg p-6 flex flex-col justify-between space-y-4 shadow-sm"
            >
              <div className="space-y-2.5">
                <p className="text-xs font-semibold text-accent-800">{member.role}</p>
                <h3 className="text-xl font-bold text-text-900 leading-snug">
                  {member.name}
                </h3>
                <p className="text-xs font-bold text-primary-700">{member.title}</p>
                <div className="pt-1 text-base text-text-950 space-y-0.5">
                  <p>{member.department}</p>
                  <p className="font-medium">{member.institution}</p>
                </div>
                <p className="text-xs text-text-700 leading-relaxed pt-1">
                  <span className="font-semibold text-text-900">Specialty: </span>
                  {member.specialty}
                </p>
              </div>

              <div className="pt-3 border-t border-background-200 flex items-center justify-between gap-2 text-xs text-text-700">
                <span className="inline-flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-primary-800" aria-hidden="true" />
                  <span>{member.country}</span>
                </span>
                {member.orcid && (
                  <a
                    href={`https://orcid.org/${member.orcid}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-accent-800 hover:underline"
                  >
                    ORCID
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
      </div>
    </>
  );
}
