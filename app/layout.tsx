/**
 * Root Layout
 * HTML, fuentes y metadatos globales. El chrome del sitio público vive en (site)/layout.tsx
 * y el panel administrativo tiene su propio layout en admin/.
 */

import type { Metadata } from 'next';
import { Fraunces, Manrope } from 'next/font/google';
import { DEFAULT_METADATA, generateLocalBusinessSchema } from '@/lib/seo';
import './globals.css';

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-body',
});

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-display',
});

export const metadata: Metadata = DEFAULT_METADATA;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = generateLocalBusinessSchema();

  return (
    <html
      lang="es"
      className={`${manrope.variable} ${fraunces.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
      </head>
      <body className={manrope.className} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
