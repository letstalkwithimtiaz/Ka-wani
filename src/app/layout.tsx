import type { Metadata } from 'next';
import { Noto_Sans_Kayah_Li, JetBrains_Mono, Roboto } from 'next/font/google';
import './globals.css';
import SiteHeader from '@/src/components/SiteHeader';
import SiteFooter from '@/src/components/SiteFooter';
import { SITE_CONFIG } from '@/src/data/mockData';

const notoKayahLi = Noto_Sans_Kayah_Li({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-noto-kayah-li',
  display: 'swap',
});

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-roboto',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: `${SITE_CONFIG.journalName} | Prof. Alistair R. Vance Research Portal`,
    template: `%s | ${SITE_CONFIG.shortTitle}`,
  },
  description:
    'KA WANI — Peer-reviewed open-access biological sciences journal and personal academic research portal of Prof. Alistair R. Vance, publishing original research, monographs, and reviews.',
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.journalName,
    title: `${SITE_CONFIG.journalName} | Biological Sciences Research Portal`,
    description:
      'Open-access quarterly life-sciences journal featuring peer-reviewed research articles, academic monographs, and archival datasets.',
    images: [
      {
        url: '/images/hero-cellular-biology.jpg',
        width: 1200,
        height: 675,
        alt: 'Microscopic botanical vascular tissue illustration for KA WANI',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_CONFIG.journalName} | Prof. Alistair R. Vance`,
    description:
      'Peer-reviewed open-access biological sciences scholarship across molecular biology, genomics, and ecology.',
    images: ['/images/hero-cellular-biology.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${notoKayahLi.variable} ${roboto.variable} ${jetbrainsMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen flex flex-col bg-background-50 text-text-950 font-body antialiased"
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:rounded-md focus:bg-primary-900 focus:text-background-50 focus:text-base font-bold"
        >
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
