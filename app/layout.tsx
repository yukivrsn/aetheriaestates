import type { Metadata } from 'next';
import './globals.css';
import { generateRealEstateAgentSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'AETHERIA ESTATES | Ultra-Luxury Real Estate & Sovereign Residences',
  description:
    'Curated modern luxury villas, floating penthouses, and autonomous smart estates engineered with Porsche precision and Apple purity in Beverly Hills, Monaco, Aspen, and Tokyo.',
  keywords: [
    'luxury real estate',
    'beverly hills estates',
    'monaco penthouses',
    'modern luxury villas',
    'off market real estate',
    'architectural homes',
    'trousdale estates',
    'smart autonomous estates',
  ],
  authors: [{ name: 'Aetheria Estates LLC' }],
  creator: 'Aetheria Estates Design Studio',
  publisher: 'Aetheria Estates',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://aetheriaestates.com',
    title: 'AETHERIA ESTATES | Sovereign Architectural Real Estate',
    description:
      'Curated modern luxury villas, floating penthouses, and autonomous smart estates engineered with Porsche precision.',
    siteName: 'Aetheria Estates',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
        width: 1200,
        height: 630,
        alt: 'Aetheria Estates Solstice Pavilion',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AETHERIA ESTATES | Sovereign Architectural Real Estate',
    description:
      'Curated modern luxury villas, floating penthouses, and autonomous smart estates.',
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    ],
    creator: '@aetheriaestates',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const schemaData = generateRealEstateAgentSchema();

  return (
    <html lang="en" className="dark">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
        />
      </head>
      <body className="bg-[#08090b] text-[#f7f6f3] antialiased selection:bg-[#d4af37] selection:text-black">
        {children}
      </body>
    </html>
  );
}
