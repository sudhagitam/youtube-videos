/**
 * Root Layout
 * Global layout component with metadata, fonts, and styling
 */

import type { Metadata } from 'next';
import '@/styles/globals.css';

const appName = process.env.NEXT_PUBLIC_APP_NAME || 'Sermon Videos';
const organizationName =
  process.env.NEXT_PUBLIC_ORGANIZATION_NAME || 'Your Church';

export const metadata: Metadata = {
  title: `${appName} | ${organizationName}`,
  description: `Watch and explore sermons and teachings from ${organizationName}. Modern video streaming with search and filtering.`,
  keywords: [
    'sermons',
    'videos',
    'church',
    'teachings',
    'faith',
    'youtube',
    'streaming',
  ],
  authors: [{ name: organizationName }],
  creator: organizationName,
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://example.com',
    siteName: appName,
    title: appName,
    description: `Watch sermons and teachings from ${organizationName}`,
    images: [
      {
        url: 'https://og-image.vercel.app/sermon-videos.png?theme=light&md=1&fontSize=100px&images=https%3A%2F%2Fassets.vercel.com%2Fimage%2Fupload%2Ffront%2Fassets%2Fdesign%2Fnextjs-black-logo.svg',
        width: 1200,
        height: 630,
        alt: appName,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: appName,
    description: `Watch sermons from ${organizationName}`,
  },
  icons: {
    icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y="75" font-size="75" fill="%237c3aed">▶</text></svg>',
  },
  manifest: '/manifest.json',
  other: {
    'apple-mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-status-bar-style': 'black-translucent',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Preconnect to YouTube for faster loading */}
        <link rel="preconnect" href="https://www.youtube.com" />
        <link rel="preconnect" href="https://i.ytimg.com" />

        {/* DNS prefetch for external resources */}
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://api.anthropic.com" />

        {/* Viewport optimization */}
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=5"
        />

        {/* Theme color for mobile browsers */}
        <meta name="theme-color" content="#7c3aed" />

        {/* Security headers */}
        <meta httpEquiv="X-UA-Compatible" content="ie=edge" />
      </head>

      <body className="antialiased">
        {/* Skip to content link for accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-0 focus:left-0 focus:z-50 focus:bg-primary-600 focus:text-white focus:p-4"
        >
          Skip to main content
        </a>

        {/* Main content with ID for skip link */}
        <div id="main-content">{children}</div>

        {/* JSON-LD for SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'VideoCollection',
              name: appName,
              description: `Watch sermons and teachings from ${organizationName}`,
              url: 'https://example.com',
              potentialAction: {
                '@type': 'SearchAction',
                target: {
                  '@type': 'EntryPoint',
                  urlTemplate:
                    'https://example.com/?search={search_term_string}',
                },
                'query-input': 'required name=search_term_string',
              },
            }),
          }}
        />
      </body>
    </html>
  );
}
