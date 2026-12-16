import type { Metadata } from 'next';
import Link from 'next/link';
import { Globe, Mail, MapPin, Phone, UserCheck } from 'lucide-react';
import { SITE_CONFIG } from '@/src/data/mockData';
import Breadcrumb from '@/src/components/Breadcrumb';

export const metadata: Metadata = {
  title: 'About — Who We Are | World BIOLOGICA',
  description:
    'World BIOLOGICA is an academic publisher of books and journals across science, technology, engineering, medicine, humanities, law, and social sciences, headquartered in Anantnag (Kashmir), India.',
  alternates: {
    canonical: '/about/',
  },
  openGraph: {
    title: `About — Who We Are | ${SITE_CONFIG.journalName}`,
    description:
      'Academic publisher of books, journals, and pre-submission editing services with offices in India, USA, and Romania.',
  },
};

export default function AboutPage() {
  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'World BIOLOGICA',
    url: 'https://www.worldbiologica.com',
    email: 'editor@worldbiologica.com',
    description:
      'Academic publisher of books and journals across science, technology, engineering, medicine, humanities, religion, law and social science.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Iqbal Colony, Anchidora, Azadpora',
      addressLocality: 'Anantnag',
      addressRegion: 'Kashmir (J&K)',
      addressCountry: 'IN',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />

      <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'About' }]} />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 text-left">
        {/* Open Editorial Intro Matching Services Page Structure (No Boxes) */}
        <header className="space-y-6 pb-8 border-b border-background-300">
          <h1 className="text-3xl sm:text-4xl font-bold text-text-950 leading-tight">
            Who We Are
          </h1>

          <div className="space-y-4 text-base text-text-900 leading-relaxed">
            <p>
              World BIOLOGICA is an academic publisher of books and journals in the fields of science, technology, engineering, medicine, humanities, religion, law and social science. We provide the highest quality information, products and unequalled publishing services using scientific expertise to academia, researchers, authors in about all fields of Science, Technology, Arts and Humanitiies.
            </p>

            <p>
              We are headquartered in Anantnag (Kashmir), India with secondary office located in Puerto Rico, USA and Bucharest, Romania. We are determined to contribute high quality Books, Book Chapters, Research Papers, Review Papers, Short Communications at all levels forever.
            </p>

            <p>
              World BIOLOGICA is also an independent publisher of books, journals and electronic media. Known for commitment to quality and services, we are leading in our chosen scholarly, educational, and professional markets. Our highest priority is to make any contact you have with us as a book author/editor, a journal editor, a contributor to our journals, a customer, or a reader a pleasant and rewarding experience.
            </p>

            <p>
              We are serving large number of students and academia of Research Institutions, Universities and Colleges. We provide the best editing and proofreading services to promote the latest advancements in the field of Agricultural Sciences, Biological Sciences, Forestry, Environmental Sciences, Veterinary Sciences, Medical Science and Engineering.{' '}
              <Link
                href="/services/"
                className="font-bold text-accent-800 hover:text-primary-800 underline underline-offset-4 transition-colors"
              >
                Click here for more details on our services.
              </Link>
            </p>

            <p>
              In addition, we have a robust and professional publishing arm with Springer Nature, Elsevier, Taylor &amp; Francis and IGI Global. Regardless of whether customers are looking for books, journals, or online services, we provide customized and innovative solutions.
            </p>
          </div>
        </header>

        {/* Unboxed Publisher & Chief-Editor Sections */}
        <section aria-label="Publisher and Chief-Editor Details" className="divide-y divide-background-300">
          <article className="pb-10 space-y-5">
            <div className="space-y-1">
              <span className="block font-mono text-sm font-bold text-accent-800">
                Publisher
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-text-950 leading-snug">
                World BIOLOGICA
              </h2>
            </div>

            <div className="space-y-3 text-base text-text-900 leading-relaxed">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-5 h-5 text-accent-800 shrink-0 mt-1" aria-hidden="true" />
                <span>
                  <strong className="text-text-950">USA Office:</strong> P.O. Box 5984. Mayagüez, Puerto Rico 00681-5984, USA
                </span>
              </p>
              <p className="flex items-start gap-2.5">
                <MapPin className="w-5 h-5 text-accent-800 shrink-0 mt-1" aria-hidden="true" />
                <span>
                  <strong className="text-text-950">Romania Office:</strong> Calea 13 Septembrie nr. 13, Sector 5, 050711 Bucharest, Romania
                </span>
              </p>
              <p className="flex items-start gap-2.5">
                <MapPin className="w-5 h-5 text-accent-800 shrink-0 mt-1" aria-hidden="true" />
                <span>
                  <strong className="text-text-950">India Office:</strong> Iqbal Colony, Anchidora, Azadpora, Anantnag, Kashmir (J&amp;K), India
                </span>
              </p>
            </div>

            <div className="pt-2 space-y-2 text-base text-text-900">
              <p className="flex items-center gap-2.5">
                <Globe className="w-5 h-5 text-accent-800 shrink-0" aria-hidden="true" />
                <span>
                  <strong className="text-text-950">Website:</strong>{' '}
                  <a
                    href="https://www.worldbiologica.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-accent-800 hover:text-primary-800 underline underline-offset-4 transition-colors"
                  >
                    www.worldbiologica.com
                  </a>
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-5 h-5 text-accent-800 shrink-0" aria-hidden="true" />
                <span>
                  <strong className="text-text-950">E-mail:</strong>{' '}
                  <a
                    href="mailto:editor@worldbiologica.com"
                    className="font-bold text-accent-800 hover:text-primary-800 underline underline-offset-4 transition-colors"
                  >
                    editor@worldbiologica.com
                  </a>
                </span>
              </p>
            </div>
          </article>

          <article className="pt-10 space-y-5">
            <div className="space-y-1">
              <span className="block font-mono text-sm font-bold text-accent-800">
                Chief-Editor
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-text-950 leading-snug">
                Dr. Junaid Ahmad Malik
              </h2>
            </div>

            <div className="flex items-start gap-2.5 text-base text-text-900 leading-relaxed">
              <UserCheck className="w-5 h-5 text-accent-800 shrink-0 mt-1" aria-hidden="true" />
              <div>
                <p>Department of Zoology,</p>
                <p>Govt. Degree College Kulgam,</p>
                <p>Kulgam, Kashmir (J&amp;K),</p>
                <p>India – 192124</p>
              </div>
            </div>

            <div className="pt-2 space-y-2 text-base text-text-900">
              <p className="flex items-center gap-2.5">
                <Mail className="w-5 h-5 text-accent-800 shrink-0" aria-hidden="true" />
                <span>
                  <strong className="text-text-950">E-mail:</strong>{' '}
                  <a
                    href="mailto:malik@worldbiologica.com"
                    className="font-bold text-accent-800 hover:text-primary-800 underline underline-offset-4 transition-colors"
                  >
                    malik@worldbiologica.com
                  </a>
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-5 h-5 text-accent-800 shrink-0" aria-hidden="true" />
                <span>
                  <strong className="text-text-950">Mobile:</strong>{' '}
                  <a
                    href="tel:+919796330089"
                    className="font-bold text-accent-800 hover:text-primary-800 underline underline-offset-4 transition-colors tabular-nums"
                  >
                    +91-9796330089
                  </a>
                </span>
              </p>
            </div>
          </article>
        </section>
      </div>
    </>
  );
}
