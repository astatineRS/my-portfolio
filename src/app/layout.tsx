import type { Metadata, Viewport } from 'next';
import { Hanken_Grotesk, Overpass, Spline_Sans_Mono } from 'next/font/google';
import './globals.css';
import { contact, syinq } from '@/content';
import Nav from '@/components/Nav';
import Contact from '@/components/Contact';

const display = Overpass({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const body = Hanken_Grotesk({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

const mono = Spline_Sans_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

const title = 'Raunak Shukla | UI/UX designer, product design and AI automation';
const description =
  'Founder of SYINQ. Product design, UI/UX, websites and AI automation for startups and brands. Book a 45-minute intro call.';

export const metadata: Metadata = {
  metadataBase: new URL('https://raunakshukla.netlify.app'),
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: {
    title,
    description,
    url: 'https://raunakshukla.netlify.app',
    siteName: 'Raunak Shukla',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
  robots: { index: true, follow: true },
  icons: { icon: '/favicon.ico' },
};

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Raunak Shukla',
  url: 'https://raunakshukla.netlify.app',
  image: 'https://raunakshukla.netlify.app/raunak.jpg',
  jobTitle: 'Co-Founder and CEO, SYINQ',
  email: `mailto:${contact.email}`,
  worksFor: { '@type': 'Organization', name: 'SYINQ', url: syinq.site },
  knowsAbout: ['UI/UX design', 'Product design', 'Website development', 'AI automation', 'Social media management'],
  sameAs: [contact.linkedin, contact.github, contact.behance],
};

export const viewport: Viewport = {
  themeColor: '#0b0f0e',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable} scroll-smooth`}>
      <body className="overflow-x-hidden">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-lanyard focus:px-4 focus:py-2 focus:text-ink">
          Skip to content
        </a>
        <Nav />
        <main id="main" tabIndex={-1} className="overflow-x-clip outline-none">
          {children}
          <Contact />
        </main>
      </body>
    </html>
  );
}
