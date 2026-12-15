import type { Metadata, Viewport } from 'next';
import {
  Syne,
  Cormorant_Garamond,
  Manrope,
  IBM_Plex_Mono,
} from 'next/font/google';
import './globals.css';

const syne = Syne({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-syne',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const ibmMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

const appUrl = process.env.APP_URL || 'https://lubbintegrated.com';

export const viewport: Viewport = {
  themeColor: '#101111',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(appUrl.startsWith('http') ? appUrl : `https://${appUrl}`),
  title: 'LUBB Integrated — Digital Innovation, Design & AI Automation Agency',
  description:
    'We design, develop, automate, and accelerate digital ecosystems. Full-service branding, web engineering, SEO, digital infrastructure, and custom AI automation.',
  keywords: [
    'LUBB Integrated',
    'Digital Agency',
    'Web Development',
    'UI/UX Design',
    'Brand Identity',
    'AI Automation',
    'Custom AI Agents',
    'Digital Transformation',
    'Saudi Arabia',
    'Netherlands',
  ],
  openGraph: {
    title: 'LUBB Integrated — Digital Innovation, Design & AI Automation Agency',
    description:
      'From strategy and design to web engineering, marketing, and custom AI automation — one integrated partner for your complete digital ecosystem.',
    type: 'website',
    siteName: 'LUBB Integrated',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LUBB Integrated — We Build What’s Next.',
    description:
      'Digital experiences, intelligent technology, and creative solutions that move your business forward.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'LUBB Integrated',
  description:
    'Full-service digital innovation and transformation agency specializing in brand design, custom web engineering, digital infrastructure, marketing, and custom AI automation.',
  slogan: 'We design. We develop. We automate. We accelerate.',
  areaServed: ['Saudi Arabia', 'Netherlands', 'International'],
  serviceType: [
    'Design & Branding',
    'Web & Application Development',
    'AI & Business Process Automation',
    'Digital Marketing & SEO',
    'Digital Infrastructure',
    'Creative & Content Production',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${cormorant.variable} ${manrope.variable} ${ibmMono.variable} dark scroll-smooth`}
    >
      <body
        suppressHydrationWarning
        className="bg-[#101111] text-[#E6E2DA] font-sans antialiased selection:bg-[#154230] selection:text-[#E6E2DA] overflow-x-hidden"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
