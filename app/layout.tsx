import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const siteUrl = 'https://funavry.com';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Funavry Technologies — AI-First Software Company',
    template: '%s · Funavry Technologies',
  },
  description:
    'Funavry Technologies is an AI-first software company. We design and engineer intelligent products, custom software, and AI systems that move teams faster.',
  keywords: [
    'AI software company',
    'AI development',
    'custom software development',
    'machine learning',
    'generative AI',
    'product engineering',
    'Funavry',
  ],
  authors: [{ name: 'Funavry Technologies' }],
  openGraph: {
    type: 'website',
    url: siteUrl,
    title: 'Funavry Technologies — AI-First Software Company',
    description:
      'We design and engineer intelligent products, custom software, and AI systems that move teams faster.',
    siteName: 'Funavry Technologies',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Funavry Technologies — AI-First Software Company',
    description:
      'We design and engineer intelligent products, custom software, and AI systems that move teams faster.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-brand-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
